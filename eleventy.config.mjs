const ORIGIN = "https://armcade.dev";

export default function (config) {
  config.addPassthroughCopy({ public: "/" });
  // A page's address is its file's without .html, as Cloudflare serves it: /cli, /blog/<slug>.
  config.addUrlTransform(({ url }) => (url.endsWith(".html") ? url.slice(0, -".html".length) : undefined));
  config.addFilter("absolute", (path) => new URL(path, ORIGIN).href);
  config.addFilter("isoDate", (date) => date.toISOString().slice(0, 10));
  config.addFilter("rest", (list) => list.slice(1));
  return {
    dir: { input: "src", output: "_site" },
    markdownTemplateEngine: "njk",
  };
}
