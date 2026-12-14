// The projects page: Rich's projects, from the site's own data (_data/projects.js), not the CMS.
// Static.
import ProjectList from "@/app/_components/projects/ProjectList";
import { pageMetadata } from "@/app/_lib/siteMetadata";

export const metadata = pageMetadata({
  title: "Projects",
  description:
    "Projects by Rich Marafioti: what they do and how they were built.",
  path: "/projects",
});

export default function Projects() {
  return (
    <main>
      <h1>Projects</h1>
      <p>Here are some things I&apos;ve built.</p>
      <ProjectList />
    </main>
  );
}
