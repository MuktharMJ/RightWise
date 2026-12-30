export function isPublic(path: string) {
  return ["/", "/login", "/signup", "/emergency", "/resources"].includes(path);
}
export function loginRoute(path: string) {
  return path === "/dashboard"
    ? "/login"
    : "/login?next=" + encodeURIComponent(path);
}
export function destination(query: string) {
  const next = new URLSearchParams(query).get("next");
  return next && /^\/[a-z]+(?:\/[a-z0-9-]+)*$/.test(next) && !isPublic(next)
    ? next
    : "/dashboard";
}
