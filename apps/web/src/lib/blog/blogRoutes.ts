export function getBlogSlugFromPath(pathname: string): string | null {
  if (!pathname.startsWith('/blog/')) return null;
  const rest = pathname.slice('/blog/'.length);
  if (!rest || rest.includes('/')) return null;
  try {
    return decodeURIComponent(rest).trim().toLowerCase() || null;
  } catch {
    return rest.trim().toLowerCase() || null;
  }
}

export function buildBlogPostPath(slug: string): string {
  return `/blog/${encodeURIComponent(slug.trim().toLowerCase())}`;
}

export function formatBlogDate(isoDate: string): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  const months = [
    'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
    'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
  ];
  return `${months[m - 1] ?? ''} ${d}, ${y}`;
}
