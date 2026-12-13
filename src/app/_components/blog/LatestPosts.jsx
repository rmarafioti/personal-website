// The home page's list of the newest posts: each post's postDate (when set) and its header as a
// link to its own page, in two cells side by side (one above the other on phones), then a reader
// icon. The whole row is the link, so the date and the name keep their shared baseline and the
// row inverts on hover as one button. The date cell is kept even when empty, so the line between
// the cells never breaks. The subHeader is left for the post page and the blog. A post without a
// header is linked as "Untitled post", since a link needs text (docs/cms/posts.md → Rendering
// posts: never an empty heading).
import Link from "next/link";
import { FaBookOpenReader } from "react-icons/fa6";

import { formatPostDate } from "@/app/_lib/formatPostDate";
import { getPosts } from "@/app/_lib/getPosts";

import styles from "@/app/_styling/post_list.module.css";

const UNTITLED_POST = "Untitled post";

export default async function LatestPosts({ limit }) {
  const posts = await getPosts();
  const latestPosts = posts.slice(0, limit);

  if (latestPosts.length === 0) return <p>No posts yet.</p>;

  return (
    <ul className={styles.list}>
      {latestPosts.map((post) => (
        <li key={post.id}>
          <article>
            <Link className={styles.rowLink} href={`/blog/${post.slug}`}>
              <div className={styles.split}>
                <div className={styles.dateCell}>
                  {post.postDate && (
                    <time dateTime={post.postDate}>
                      {formatPostDate(post.postDate)}
                    </time>
                  )}
                </div>
                <div className={styles.nameCell}>
                  <h3>{post.header || UNTITLED_POST}</h3>
                </div>
              </div>
              <span className={styles.iconCell}>
                <FaBookOpenReader aria-hidden="true" />
              </span>
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}
