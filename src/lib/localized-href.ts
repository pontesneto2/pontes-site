/** Home, its anchors and the privacy page exist in both languages: keep English readers on /en. */
export function localizedHref(href: string, isEn: boolean) {
  if (!isEn) return href;
  if (href === "/") return "/en";
  if (href.startsWith("/#") || href === "/privacidade") return `/en${href}`;
  return href;
}
