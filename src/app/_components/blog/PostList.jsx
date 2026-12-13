// The published posts, newest first as the CMS returns them, each as a row of three cells (stacked
// on phones): its postDate (the year on its own line), its header with its subHeader under it,
// and Read post, a cell that is itself the link to the post's own page, with a reader icon. Its
// accessible name adds the post's header, so a screen reader's list of links tells the posts apart. Each field renders only when the site owner filled it in, and the link is separate
// from the header, since header is optional (docs/cms/posts.md → Rendering posts). The date cell
// is kept even when empty, so the line after it never breaks. Used by the blog page; the home page
// has its own shorter list (LatestPosts).
import Link from "next/link";
import { FaBookOpenReader } from "react-icons/fa6";

import { formatPostDate } from "@/app/_lib/formatPostDate";
import { getPosts } from "@/app/_lib/getPosts";

import postStyles from "@/app/_styling/post.module.css";
import styles from "@/app/_styling/post_list.module.css";

// A postDate as "November 23," and "2026", so the year can take its own line.
function PostDate({ postDate }) {
  const formatted = formatPostDate(postDate);
  const yearStart = formatted.lastIndexOf(" ");
  return (
    <time dateTime={postDate}>
      {formatted.slice(0, yearStart)}{" "}
      <span className={styles.year}>{formatted.slice(yearStart + 1)}</span>
    </time>
  );
}

export default async function PostList() {
  const posts = await getPosts();

  if (posts.length === 0) return <p>No posts yet.</p>;

  return (
    <ul className={`${styles.list} ${styles.all}`}>
      {posts.map((post) => (
        <li key={post.id}>
          <article className={styles.split}>
            <div className={styles.dateCell}>
              {post.postDate && <PostDate postDate={post.postDate} />}
            </div>
            <div className={styles.nameCell}>
              {post.header && <h2>{post.header}</h2>}
              {post.subHeader && (
                <p className={postStyles.subHeader}>{post.subHeader}</p>
              )}
            </div>
            <Link
              className={styles.readCell}
              href={`/blog/${post.slug}`}
              aria-label={
                post.header ? `Read post: ${post.header}` : "Read post"
              }
            >
              <span className={styles.readIcon}>
                <FaBookOpenReader aria-hidden="true" />
              </span>
              <span className={styles.readLabel}>Read post</span>
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}
