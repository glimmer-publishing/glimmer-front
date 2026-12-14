/** @type {import('next-sitemap').IConfig} */

import { createClient } from "next-sanity";

export const client = createClient({
  projectId: "us9jz0mn",
  // Mirrors src/shared/api/sanity/client.ts — see the note below on why this file
  // cannot import from it.
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
  apiVersion: "2025-08-07",
  useCdn: true,
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL;

// Duplicated from src/shared/config/env.ts on purpose: this file is plain ESM run by
// Node in the postbuild step, so it cannot import a .ts module without relying
// on Node's type stripping (Node 23+ only). Keep the two in sync.
const isProduction = process.env.VERCEL_ENV === "production";

// Unlike sanityFetch in src/shared/api/sanity/client.ts, this does not inject $today,
// so product queries using the discount-window fragments from
// the GROQ in src/entities/*/api/queries.ts cannot run here. It only needs slugs.
export const fetchSanityDataServer = async (query, params = {}) => {
  try {
    return await client.fetch(query, params);
  } catch (error) {
    console.warn("Sanity fetch failed:", error);
  }
};

export const GET_DYNAMIC_PAGES_SLUGS = `{
  "categories": *[_type == "category"] {
    "slug": slug.current,
    },
  "products": *[_type == "product"] {
    "slug": slug.current,
    "categorySlug": category->slug.current,
     },
  // Feature name mirrors SERIES_FEATURE in src/entities/product/lib/getSeriesInfo.ts.
  "series": *[_type == "product"] {
    "names": features[feature->name == "Серія"].value,
     }
}`;

async function getDynamicPages() {
  const res = await fetchSanityDataServer(GET_DYNAMIC_PAGES_SLUGS);

  const articles = res?.posts || [];
  const articlesPages = articles.map((article) => `/blog/${article.slug}`);

  const categories = res?.categories || [];
  const categoriesPages = categories.map(
    (categorie) => `/catalog/${categorie.slug}`
  );

  const products = res?.products || [];
  // Same URL shape as productHref in src/entities/product/lib/productHref.ts.
  const productsPages = products.map(
    (product) => `/catalog/${product.categorySlug}/${product.slug}`
  );

  // Same URL shape as getSeriesHref in src/entities/product/lib/getSeriesInfo.ts. Names are
  // not trimmed, because the series page matches the stored value exactly.
  const seriesNames = new Set(
    (res?.series || [])
      .flatMap((product) => product.names || [])
      .filter((name) => typeof name === "string" && name.trim())
  );
  const seriesPages = [...seriesNames].map(
    (name) => `/series/${encodeURIComponent(name)}`
  );

  return [
    ...articlesPages,
    ...categoriesPages,
    "/catalog/promo",
    ...productsPages,
    ...seriesPages,
  ];
}

const sitemapConfig = {
  siteUrl: SITE_URL,
  changefreq: "monthly",
  sitemapSize: 5000,
  priority: 0.7,
  generateIndexSitemap: false,
  /**
   * Sign-in and account screens are noindex and personal: never listed.
   * Keep in sync with ROUTES (src/shared/config/routes.ts).
   */
  exclude: [
    "/api/*",
    "/login",
    "/register",
    "/forgot-password",
    "/reset-password",
    "/verify-email",
    "/verify-email/*",
    "/account",
    "/account/*",
  ],
  generateRobotsTxt: true,
  robotsTxtOptions: {
    // preview must never compete with it in search results.
    policies: isProduction
      ? [
          { userAgent: "*", allow: "/" },
          { userAgent: "*", disallow: "/api/*" },
        ]
      : [{ userAgent: "*", disallow: "/" }],
  },
  additionalPaths: async (config) => {
    const staticPages = [
      {
        loc: "/",
        changefreq: "weekly",
        priority: 1.0,
      },
      {
        loc: "/about",
        changefreq: "monthly",
        priority: 0.9,
      },
      {
        loc: "/delivery",
        changefreq: "monthly",
        priority: 0.9,
      },
      {
        loc: "/contacts",
        changefreq: "monthly",
        priority: 0.7,
      },
      {
        loc: "/favorites",
        changefreq: "monthly",
        priority: 0.7,
      },
      {
        loc: "/checkout",
        changefreq: "monthly",
        priority: 0.6,
      },
      {
        loc: "/confirmation",
        changefreq: "monthly",
        priority: 0.6,
      },
      {
        loc: "/public-contract",
        changefreq: "monthly",
        priority: 0.6,
      },
      // The legal pages: keep in sync with ROUTES (src/shared/config/routes.ts).
      {
        loc: "/return-policy",
        changefreq: "monthly",
        priority: 0.6,
      },
      {
        loc: "/privacy-policy",
        changefreq: "monthly",
        priority: 0.5,
      },
      {
        loc: "/terms",
        changefreq: "monthly",
        priority: 0.5,
      },
      {
        loc: "/data-deletion",
        changefreq: "monthly",
        priority: 0.5,
      },
    ];

    const staticPaths = await Promise.all(
      staticPages.map(async (page) => {
        const transformed = await config.transform(config, page.loc);
        return {
          ...transformed,
          changefreq: page.changefreq,
          priority: page.priority,
        };
      })
    );

    const dynamicPages = await getDynamicPages(config);
    const dynamicPaths = await Promise.all(
      dynamicPages.map((page) => config.transform(config, page))
    );

    return [...staticPaths, ...dynamicPaths];
  },
};

// Експортуємо конфігурацію
export default sitemapConfig;
