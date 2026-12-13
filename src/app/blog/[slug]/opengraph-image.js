// The share card of one post (_lib/shareCardImage.js): its header and subHeader. A post that
// isn't published has no card, only the 404. Every post gets the card, even one with images, so
// the posts look alike in a feed.
import { notFound } from "next/navigation";

import { getPost } from "@/app/_lib/getPost";
import { getPosts } from "@/app/_lib/getPosts";
import {
  SHARE_CARD_CONTENT_TYPE,
  SHARE_CARD_SIZE,
  shareCardImage,
} from "@/app/_lib/shareCardImage";
import { SITE_NAME } from "@/app/_lib/siteMetadata";

export const alt = `A post on ${SITE_NAME}'s blog`;
export const size = SHARE_CARD_SIZE;
export const contentType = SHARE_CARD_CONTENT_TYPE;

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function Image({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  return shareCardImage({
    title: post.header || "Blog post",
    subtitle: post.subHeader,
    byline: SITE_NAME,
  });
}
