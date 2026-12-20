// The clips: without this script each one is a poster with controls. Here they play, muted, while on screen, with
// a button to pause them, unless the visitor asked for reduced motion.
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  const onScreen = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting && !target.dataset.paused) target.play().catch(() => (target.controls = true));
      else target.pause();
    }
  }, { threshold: 0.35 });
  for (const clip of document.querySelectorAll("video.clip")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "clip-toggle";
    button.textContent = "Pause";
    button.addEventListener("click", () => {
      if (clip.paused) {
        delete clip.dataset.paused;
        clip.play();
      } else {
        clip.dataset.paused = "1";
        clip.pause();
      }
    });
    clip.addEventListener("play", () => { button.textContent = "Pause"; button.classList.remove("paused"); });
    clip.addEventListener("pause", () => { button.textContent = "Play"; button.classList.toggle("paused", Boolean(clip.dataset.paused)); });
    clip.controls = false;
    clip.after(button);
    onScreen.observe(clip);
  }
}
