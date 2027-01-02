// What every page shares: its layout and its file, `<name>.html`, which Cloudflare serves at `/<name>`.
module.exports = {
  layout: "base.njk",
  permalink: "{{ page.filePathStem }}.html",
  // The card a shared link shows, 1200x630; a post brings its own.
  image: "/media/card.jpg",
  imageAlt: "Mario Kart 8 Deluxe's title screen, on a handheld.",
};
