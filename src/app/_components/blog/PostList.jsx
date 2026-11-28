// The published posts, newest first as the CMS returns them, each as its heading and a link to
// its own page. The link is separate from the heading, since header is optional. Used by the
// blog page; the home page has its own shorter list (LatestPosts).
import Link from "next/link";

import PostHeading from "./PostHeading";
import { getPosts } from "@/app/_lib/getPosts";

export default async function PostList() {
  const posts = await getPosts();

  if (posts.length === 0) return <p>No posts yet.</p>;

  return (
    <ul>
      {posts.map((post) => (
        <li key={post.id}>
          <article>
            <PostHeading post={post} as="h2" />
            <Link href={`/blog/${post.slug}`}>Read post</Link>
          </article>
        </li>
      ))}
    </ul>
  );
}
