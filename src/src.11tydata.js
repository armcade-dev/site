// What every page shares: its layout and its file, `<name>.html`, which Cloudflare serves at `/<name>`.
module.exports = {
  layout: "base.njk",
  permalink: "{{ page.filePathStem }}.html",
};
