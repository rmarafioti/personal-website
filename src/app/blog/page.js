// The blog: every published post from the CMS, newest first. Static, regenerated when the CMS
// calls /api/revalidate.
import PostList from "@/app/_components/blog/PostList";
import { pageMetadata } from "@/app/_lib/siteMetadata";

export const metadata = pageMetadata({
  title: "Blog",
  description: "Reflections on data from Rich Marafioti, newest first.",
  path: "/blog",
});

export default function Blog() {
  return (
    <main>
      <h1>Blog</h1>
      <p>
        Reflections on my work in data, at my job and in my own projects, and
        now and then what I&apos;m into outside of it.
      </p>
      <PostList />
    </main>
  );
}
