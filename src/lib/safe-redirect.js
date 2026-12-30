// Only same-site paths. "//evil.com" and "/\evil.com" look relative but leave the site.
export function safeRedirect(value) {
  return typeof value === "string" && /^\/(?![/\\])/.test(value) ? value : "/";
}
