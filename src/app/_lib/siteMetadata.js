// The site's name, production URL, description and Rich's details, shared by the root layout, the
// pages' metadata, the home page's Person microdata, the footer, the RSS feed and the sitemap, so
// they are written once. pageMetadata() builds the metadata of every page but a post.

export const SITE_NAME = "Rich Marafioti";
// The exact URL stored in the CMS (docs/site.md), which the site is served on with no redirect.
export const SITE_URL = "https://www.richmarafioti.com";
// Without the name: it is the subtitle under the name on the site's share card, and the home
// page's title already has the name.
export const SITE_DESCRIPTION =
  "Projects, posts and what I'm working on in data.";
// Rich's role, in the home page's title and its Person microdata.
export const JOB_TITLE = "Analytics Engineer";
// The home page's title: the name and the role, for searches by either.
export const SITE_TITLE = `${SITE_NAME} | ${JOB_TITLE}`;
// Rich's profiles elsewhere, linked under About on the home page.
export const LINKEDIN_URL = "https://www.linkedin.com/in/richmarafioti";
export const GITHUB_URL = "https://github.com/rmarafioti";
// The Person microdata's sameAs, so search engines connect the profiles to the site.
export const SAME_AS = [LINKEDIN_URL, GITHUB_URL];

// metadata.alternates.types for every page: <link rel="alternate" type="application/rss+xml">,
// so readers and newsletter vendors find the feed. A page that sets its own alternates (its
// canonical URL) replaces the layout's whole, so it adds this again.
export const FEED_ALTERNATE_TYPES = {
  "application/rss+xml": [{ url: "/feed.xml", title: SITE_NAME }],
};

// The metadata of a page that isn't a post: its title and description, its canonical URL, and
// its own Open Graph and Twitter title and URL, so a shared link names the page. A page's own
// alternates, openGraph and twitter replace the layout's whole, so the feed link, the site name
// and the card type are given again here, and so is the site's share card: a page's own openGraph
// drops the one it would inherit from src/app/opengraph-image.js, so it is named by its route
// (and twitter-image.js by its own). title is the page's title, which the layout's template
// follows with the name, or { absolute } for a title shown as it is (the home page's).
// The share cards' size (_lib/shareCardImage.js), here so page metadata can name it too.
export const SHARE_CARD_SIZE = { width: 1200, height: 630 };
// The site's share card, as opengraph-image.js and twitter-image.js describe it.
const SHARE_CARD = { ...SHARE_CARD_SIZE, alt: SITE_NAME };

export function pageMetadata({ title, description, path }) {
  const fullTitle =
    typeof title === "string" ? `${title} | ${SITE_NAME}` : title.absolute;

  return {
    title,
    description,
    alternates: { canonical: path, types: FEED_ALTERNATE_TYPES },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: fullTitle,
      description,
      url: path,
      images: { url: "/opengraph-image", ...SHARE_CARD },
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: { url: "/twitter-image", ...SHARE_CARD },
    },
  };
}
