// A post's heading: postDate first, then header and subHeader, each only when the site owner
// filled it in (docs/cms/posts.md → Rendering posts). The caller passes the heading level that
// fits its page (h1 on the post's own page).
import { formatPostDate } from "@/app/_lib/formatPostDate";

import styles from "@/app/_styling/post.module.css";

export default function PostHeading({ post, as: Heading }) {
  const { header, subHeader, postDate } = post;
  if (!header && !subHeader && !postDate) return null;

  return (
    <header>
      {postDate && <time dateTime={postDate}>{formatPostDate(postDate)}</time>}
      {header && subHeader && (
        <hgroup>
          <Heading>{header}</Heading>
          <p className={styles.subHeader}>{subHeader}</p>
        </hgroup>
      )}
      {header && !subHeader && <Heading>{header}</Heading>}
      {!header && subHeader && <p className={styles.subHeader}>{subHeader}</p>}
    </header>
  );
}
