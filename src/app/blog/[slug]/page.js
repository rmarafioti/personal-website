// One post's page, at /blog/<slug>: its heading, its body, and the metadata that gives it a
// preview when it is shared (LinkedIn reads Open Graph), with its share card as the image. Every
// published post is built at build time; one published later renders on its first visit and is
// cached. A post that isn't published shows the site's 404. The post is marked up as a schema.org
// BlogPosting in microdata. After the post, a link to the contact page, then one back to every post.
import Link from "next/link";
import { notFound } from "next/navigation";

import PostBody from "@/app/_components/blog/PostBody";
import PostHeading from "@/app/_components/blog/PostHeading";
import { getPost } from "@/app/_lib/getPost";
import { getPosts } from "@/app/_lib/getPosts";
import {
  FEED_ALTERNATE_TYPES,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/app/_lib/siteMetadata";

import styles from "@/app/_styling/post.module.css";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};

  const title = post.header || "Blog post";
  const description = post.subHeader || SITE_DESCRIPTION;

  return {
    title,
    description,
    alternates: { canonical: `/blog/${slug}`, types: FEED_ALTERNATE_TYPES },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/blog/${slug}`,
      publishedTime: post.postDate ?? post.createdAt,
    },
    // The image is the post's share card, from opengraph-image.js and twitter-image.js beside
    // this file, which Next.js adds to this metadata.
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const url = `${SITE_URL}/blog/${slug}`;

  return (
    <main>
      {/* A schema.org BlogPosting in microdata, so search engines know the post's headline,
          dates and author. Its details are invisible <meta>/<link> tags, so the post's own
          components stay as they are. The headline only when the post has a header. */}
      <article
        className={styles.post}
        itemScope
        itemType="https://schema.org/BlogPosting"
      >
        {post.header && <meta itemProp="headline" content={post.header} />}
        <meta
          itemProp="datePublished"
          content={post.postDate ?? post.createdAt}
        />
        <meta itemProp="dateModified" content={post.updatedAt} />
        <link itemProp="url" href={url} />
        <link itemProp="mainEntityOfPage" href={url} />
        <link itemProp="image" href={`${url}/opengraph-image`} />
        <div itemProp="author" itemScope itemType="https://schema.org/Person">
          <meta itemProp="name" content={SITE_NAME} />
          <link itemProp="url" href={SITE_URL} />
        </div>
        <PostHeading post={post} as="h1" />
        <PostBody body={post.body} />
      </article>
      <p className={styles.message}>
        Comments or thoughts about this post?{" "}
        <Link href="/contact">Message me</Link>
      </p>
      <p className={styles.back}>
        <Link href="/blog">
          <span aria-hidden="true">← </span>All posts
        </Link>
      </p>
    </main>
  );
}
