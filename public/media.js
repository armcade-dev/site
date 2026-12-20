// Without this script every video is a poster with controls, and the covers drift with no way to stop them. Here,
// unless the visitor asked for reduced motion, what moves plays while it is on screen, each with a button to pause it:
// the launch clip in a loop, and the covers.
const moving = !matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window;

// playing(box, play, pause): adds the button to box and calls play and pause as box comes on screen and leaves, or as
// the button says.
function playing(box, play, pause) {
  let stopped = false;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "toggle";
  button.textContent = "Pause";
  button.addEventListener("click", () => {
    stopped = !stopped;
    button.textContent = stopped ? "Play" : "Pause";
    if (stopped) pause();
    else play();
  });
  box.append(button);
  new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting && !stopped) play();
    else pause();
  }, { threshold: 0.25 }).observe(box);
}

// start(video): plays it, and gives its controls back where the browser refuses to.
const start = (video) => video.play().catch(() => (video.controls = true));

if (moving) {
  for (const clip of document.querySelectorAll("video.clip")) {
    clip.controls = false;
    playing(clip.parentElement, () => start(clip), () => clip.pause());
  }
  for (const covers of document.querySelectorAll(".covers")) {
    covers.classList.add("paused");
    playing(covers.parentElement, () => covers.classList.remove("paused"), () => covers.classList.add("paused"));
  }
}
