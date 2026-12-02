/**
 * The KeyCRM product name format: createOrder writes it, the order mirror
 * reads it back. Keep the two functions in step.
 */

/* A book as a KeyCRM product name: 'Title' - Author. */
export const formatKeyCrmProductName = (
  title: string,
  author: string | null | undefined
) => `'${title}' - ${author ?? ""}`;

/**
 * A KeyCRM product name's title and author: the storefront's own format, or
 * a plain title for orders entered another way.
 */
export const parseKeyCrmProductName = (name: string | null | undefined) => {
  const value = (name ?? "").trim();
  const match = value.match(/^'(.*)'\s*-\s*(.*)$/);
  if (!match) return { title: value || "Книга", author: null };
  return { title: match[1].trim(), author: match[2].trim() || null };
};
