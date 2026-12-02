/**
 * Plain stylesheets imported only for their side effect (globals.css,
 * Swiper's and the image gallery's CSS). Next bundles them; TypeScript 6
 * checks side-effect imports by default (noUncheckedSideEffectImports), so
 * it has to be told these modules exist.
 */
declare module "*.css";

/* Swiper's stylesheets, exported without a .css extension. */
declare module "swiper/css";
declare module "swiper/css/*";
