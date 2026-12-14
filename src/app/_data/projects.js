// Rich's projects, for the Projects page (ProjectList.jsx), in the order they show. The site's own
// data, not CMS content. Each project: its name, a line on what it is, what it was built with,
// the live site and the code (each optional), and the slug of the post about it, or null until
// there is one.

export const projects = [
  {
    name: "Curb Mishaps",
    description:
      "Every financial mishap Larry David suffers across 12 seasons of Curb Your Enthusiasm, priced and set against his real net worth.",
    builtWith: "BigQuery, dbt and the dbt semantic layer (MetricFlow)",
    siteUrl: "https://curbmishaps.com/",
    codeUrl: "https://github.com/rmarafioti/curb-mishaps",
    postSlug: null,
  },
];
