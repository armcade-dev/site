const ORIGIN = "https://armcade.dev";

export default function (config) {
  config.addPassthroughCopy({ public: "/" });
  // A page's address is its file's without .html, as Cloudflare serves it: /cli, /blog/<slug>.
  config.addUrlTransform(({ url }) => (url.endsWith(".html") ? url.slice(0, -".html".length) : undefined));
  config.addFilter("absolute", (path) => new URL(path, ORIGIN).href);
  config.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));
  // readableDate writes a date as the site does, 31 Dec 2026, whether it is a Date or a "2026-12-31".
  config.addFilter("readableDate", (date) =>
    new Date(date).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" }),
  );
  config.addFilter("rest", (list) => list.slice(1));
  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
  };
}
