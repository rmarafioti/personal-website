// The home page: who Rich is, in a line, and his newest posts from the CMS, with a link to all
// of them on the blog.
import Link from "next/link";

import LatestPosts from "@/app/_components/blog/LatestPosts";
import { SITE_DESCRIPTION, SITE_NAME } from "@/app/_lib/siteMetadata";

import styles from "@/app/_styling/landing_page.module.css";

// How many of the newest posts the home page shows.
const LATEST_POST_COUNT = 3;

export const metadata = {
  title: { absolute: SITE_NAME },
  description: SITE_DESCRIPTION,
};

export default function Home() {
  return (
    <main>
      <header className={styles.intro}>
        <h1>{SITE_NAME}</h1>
        <p>
          Analytics engineer. I write here about analytics engineering, data
          modeling and the tools I build.
        </p>
      </header>
      <section aria-labelledby="latest-posts" className={styles.latest}>
        <h2 id="latest-posts">Latest posts</h2>
        <LatestPosts limit={LATEST_POST_COUNT} />
        <Link className={styles.seeAll} href="/blog">
          See all posts
        </Link>
      </section>
    </main>
  );
}
