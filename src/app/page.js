// The home page: who Rich is, in a line, his newest posts from the CMS with a link to all of them
// on the blog, then About: his photo, his story and links to his GitHub and LinkedIn. The page is
// marked up as a schema.org Person in microdata (itemScope/itemProp), so search engines know who
// the site is about; the details not shown on the page (his role, his school) are invisible
// <meta>/<link> tags, and so are his profiles, as its sameAs.
import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa6";

import LatestPosts from "@/app/_components/blog/LatestPosts";
import { portrait } from "@/app/_data/photos";
import {
  GITHUB_URL,
  JOB_TITLE,
  LINKEDIN_URL,
  SAME_AS,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  pageMetadata,
} from "@/app/_lib/siteMetadata";

import styles from "@/app/_styling/landing_page.module.css";

// How many of the newest posts the home page shows.
const LATEST_POST_COUNT = 3;
// Rich's school, the Person's alumniOf.
const SCHOOL = "Rhode Island School of Design";

export const metadata = pageMetadata({
  title: { absolute: SITE_TITLE },
  description: SITE_DESCRIPTION,
  path: "/",
});

export default function Home() {
  return (
    <main itemScope itemType="https://schema.org/Person">
      <meta itemProp="jobTitle" content={JOB_TITLE} />
      <link itemProp="url" href={SITE_URL} />
      <link itemProp="image" href={`${SITE_URL}${portrait.src}`} />
      {SAME_AS.map((profile) => (
        <link key={profile} itemProp="sameAs" href={profile} />
      ))}
      <div
        itemProp="alumniOf"
        itemScope
        itemType="https://schema.org/CollegeOrUniversity"
      >
        <meta itemProp="name" content={SCHOOL} />
      </div>
      <header className={styles.intro}>
        <h1 itemProp="name">{SITE_NAME}</h1>
        <p>
          I work across the data lifecycle, from the questions we ask to the
          models we build and the dashboards people read. Here&apos;s what
          I&apos;m building, learning and writing about.
        </p>
      </header>
      <section aria-labelledby="latest-posts" className={styles.latest}>
        <h2 id="latest-posts">Latest posts</h2>
        <LatestPosts limit={LATEST_POST_COUNT} />
        <Link className={styles.seeAll} href="/blog">
          See all posts
        </Link>
      </section>
      <section aria-labelledby="about" className={styles.about}>
        <h2 id="about">About</h2>
        {/* Half the column (at most 340px) beside the text; the whole screen's width on
            phones, where the photo is on top. */}
        <Image
          className={styles.portrait}
          src={portrait.src}
          width={portrait.width}
          height={portrait.height}
          alt={portrait.alt}
          sizes="(max-width: 667px) 100vw, 340px"
        />
        {/* External profiles, so they open in a new tab, as the projects' links do. Right after
            the photo, so on phones the text can wrap around them; on wider screens the CSS
            grid places them at the bottom of About. On phones only the icons show; the label
            is still each link's accessible name. */}
        <div className={styles.aboutLinks}>
          <a
            className={styles.aboutLink}
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub aria-hidden="true" />
            <span className={styles.aboutLinkLabel}>GitHub</span>
          </a>
          <a
            className={styles.aboutLink}
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaLinkedin aria-hidden="true" />
            <span className={styles.aboutLinkLabel}>LinkedIn</span>
          </a>
        </div>
        <div className={styles.aboutText}>
          <p>
            I studied at the Rhode Island School of Design, where I received a
            BFA in Illustration, then spent twenty years as a tattoo artist in
            Chicago, the last ten running my own shop. Owning a business taught
            me how much good decisions depend on reliable numbers, and my
            background in the arts taught me to care about making complex
            information clear. In 2024 I moved my career into tech.
          </p>
        </div>
        <div className={styles.aboutMore}>
          <p>
            Today I&apos;m an analytics engineer in K-12 education, working with
            school districts and education organizations from raw data to the
            dashboards their teams use. Day to day that means modeling data in
            dbt and BigQuery, writing the tests that catch problems before they
            reach a report, and turning what a district wants to know into
            metrics it can trust.
          </p>
          <p>
            I&apos;m most interested in how reliable data helps schools see
            what&apos;s working for their students and staff. Outside of work
            you&apos;ll find me at one of Chicago&apos;s incredible art museums,
            using my AMC A-List to catch the latest film, or digging through the
            dusty bins of Midwest record shops for rare &apos;60s and &apos;70s
            soul 45s.
          </p>
        </div>
      </section>
    </main>
  );
}
