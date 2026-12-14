// The projects from _data/projects.js, in their order, each a cell: its name, what it is, what it
// was built with, then its links, each only when it is set: Site (with a globe) and Code (with
// the GitHub logo), both external, so they open in a new tab, as links in posts do, and Read the
// post. Each link's accessible name adds the project's name, so a screen reader's list of links
// tells them apart.
import Link from "next/link";
import { FaGithub, FaGlobe } from "react-icons/fa6";

import { projects } from "@/app/_data/projects";

import styles from "@/app/_styling/project_list.module.css";

export default function ProjectList() {
  if (projects.length === 0) return <p>No projects yet.</p>;

  return (
    <ul className={styles.list}>
      {projects.map((project) => (
        <li key={project.name}>
          <article>
            <div className={styles.about}>
              <h2>{project.name}</h2>
              <p>{project.description}</p>
              <p>Built with {project.builtWith}</p>
            </div>
            <div className={styles.links}>
              {project.siteUrl && (
                <a
                  className={styles.link}
                  href={project.siteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} site`}
                >
                  <FaGlobe aria-hidden="true" />
                  Site
                </a>
              )}
              {project.codeUrl && (
                <a
                  className={styles.link}
                  href={project.codeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} code`}
                >
                  <FaGithub aria-hidden="true" />
                  Code
                </a>
              )}
              {project.postSlug && (
                <Link
                  className={styles.link}
                  href={`/blog/${project.postSlug}`}
                  aria-label={`Read the post: ${project.name}`}
                >
                  Read the post
                </Link>
              )}
            </div>
          </article>
        </li>
      ))}
    </ul>
  );
}
