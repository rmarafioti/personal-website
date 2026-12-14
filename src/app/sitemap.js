// The sitemap at /sitemap.xml, built from the CMS posts list (buildSitemap). Static like the
// pages: its CMS fetch carries the "cms" tag, so /api/revalidate refreshes it whenever a post
// changes, and it lists only the pages while the CMS isn't wired up.
import { buildSitemap } from "@/app/_lib/buildSitemap";
import { getPosts } from "@/app/_lib/getPosts";
import { SITE_URL } from "@/app/_lib/siteMetadata";

// The path of each post's own page (docs/site.md → Pages), as in /feed.xml.
const POST_PATH = "/blog";

export default async function sitemap() {
  const posts = await getPosts();
  return buildSitemap({ posts, siteUrl: SITE_URL, postPath: POST_PATH });
}
