// The home page's list of the newest posts: each post's postDate (when set) and its header as a
// link to its own page. The subHeader is left for the post page and the blog. A post without a
// header is linked as "Untitled post", since a link needs text (docs/cms/posts.md → Rendering
// posts: never an empty heading).
import Link from "next/link";

import { formatPostDate } from "@/app/_lib/formatPostDate";
import { getPosts } from "@/app/_lib/getPosts";

const UNTITLED_POST = "Untitled post";

export default async function LatestPosts({ limit }) {
  const posts = await getPosts();
  const latestPosts = posts.slice(0, limit);

  if (latestPosts.length === 0) return <p>No posts yet.</p>;

  return (
    <ul>
      {latestPosts.map((post) => (
        <li key={post.id}>
          <article>
            {post.postDate && (
              <time dateTime={post.postDate}>
                {formatPostDate(post.postDate)}
              </time>
            )}
            <h3>
              <Link href={`/blog/${post.slug}`}>
                {post.header || UNTITLED_POST}
              </Link>
            </h3>
          </article>
        </li>
      ))}
    </ul>
  );
}
