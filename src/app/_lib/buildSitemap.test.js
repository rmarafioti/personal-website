// Tests for buildSitemap: the site's pages alone, and each post at its own page, in order, dated
// by its updatedAt.
import { describe, expect, it } from "vitest";

import { buildSitemap } from "./buildSitemap";

const SITE = { siteUrl: "https://www.example.com", postPath: "/blog" };

const PAGES = [
  { url: "https://www.example.com/" },
  { url: "https://www.example.com/blog" },
  { url: "https://www.example.com/projects" },
  { url: "https://www.example.com/contact" },
];

// A PublicPost as docs/cms/posts.md shapes it.
function makePost(overrides = {}) {
  return {
    id: "post-1",
    slug: "first-post",
    header: "First post",
    subHeader: null,
    postDate: "2026-11-20",
    createdAt: "2026-11-19T15:30:00.000Z",
    updatedAt: "2026-11-19T15:30:00.000Z",
    body: [],
    ...overrides,
  };
}

describe("buildSitemap", () => {
  it("lists only the site's pages when there are no posts", () => {
    const entries = buildSitemap({ ...SITE, posts: [] });

    expect(entries).toEqual(PAGES);
  });

  it("lists each post at its own page after the pages, in order, dated by its updatedAt", () => {
    const posts = [
      makePost({
        id: "post-2",
        slug: "second-post",
        updatedAt: "2026-12-01T09:00:00.000Z",
      }),
      makePost(),
    ];

    const entries = buildSitemap({ ...SITE, posts });

    expect(entries).toEqual([
      ...PAGES,
      {
        url: "https://www.example.com/blog/second-post",
        lastModified: "2026-12-01T09:00:00.000Z",
      },
      {
        url: "https://www.example.com/blog/first-post",
        lastModified: "2026-11-19T15:30:00.000Z",
      },
    ]);
  });
});
