// The sitemap's entries (src/app/sitemap.js), so search engines find every page and every post:
// the site's own pages, then each published post at its own page, in the CMS's order (newest
// first), dated by its updatedAt. The pages have no honest date, so they carry none. Kept apart
// from sitemap.js so it can be tested without Next.js.

// The site's own pages (docs/site.md → Pages), the home page first.
const PAGE_PATHS = ["/", "/blog", "/projects", "/contact"];

export function buildSitemap({ posts, siteUrl, postPath }) {
  const pages = PAGE_PATHS.map((path) => ({ url: `${siteUrl}${path}` }));
  const postEntries = posts.map((post) => ({
    url: `${siteUrl}${postPath}/${post.slug}`,
    lastModified: post.updatedAt,
  }));
  return [...pages, ...postEntries];
}
