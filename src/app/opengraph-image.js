// The share card of every page that isn't a post (_lib/shareCardImage.js): the site's name and
// description. A post's own card (blog/[slug]/opengraph-image.js) replaces it on the post's page.
import {
  SHARE_CARD_CONTENT_TYPE,
  shareCardImage,
} from "@/app/_lib/shareCardImage";
import {
  SHARE_CARD_SIZE,
  SITE_DESCRIPTION,
  SITE_NAME,
} from "@/app/_lib/siteMetadata";

export const alt = SITE_NAME;
export const size = SHARE_CARD_SIZE;
export const contentType = SHARE_CARD_CONTENT_TYPE;

export default function Image() {
  return shareCardImage({ title: SITE_NAME, subtitle: SITE_DESCRIPTION });
}
