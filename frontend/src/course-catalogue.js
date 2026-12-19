// Fixed published catalogue, in display order. Keep in sync with the backend.
export const COURSE_SLUGS = Object.freeze([
  "html-tutorial",
  "css-tutorial",
  "javascript-tutorial",
  "dataanalyst",
  "python",
  "sql",
  "fullstack",
  "ai",
  "dsa",
  "react",
  "datascience",
  "java",
  "cloud",
  "cpp",
  "html",
  "css",
  "javascript",
  "node",
  "express",
  "django"
]);

export function publishedCourses(courses) {
  const bySlug = new Map(courses.filter(c => !c.archived).map(c => [c.slug, c]));
  return COURSE_SLUGS.map(slug => bySlug.get(slug)).filter(Boolean);
}
