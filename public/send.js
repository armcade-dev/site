// The installer is a file for the handheld: downloaded on a phone it can do nothing. There, the download button
// sends this page instead, through the phone's share sheet or by copying its address, so it gets opened on the
// handheld. Without this script the download stays.
const onPhone = navigator.userAgentData?.mobile ?? /Android|iPhone|iPad|iPod/.test(navigator.userAgent);
if (onPhone) {
  const page = "https://armcade.dev/#install";
  for (const link of document.querySelectorAll("a[data-send]")) {
    const note = document.getElementById("send-note");
    link.querySelector("span").textContent = "Send to my handheld";
    link.querySelector("svg").remove();
    link.removeAttribute("download");
    link.href = page;
    note.hidden = false;
    link.addEventListener("click", async (event) => {
      event.preventDefault();
      try {
        if (navigator.share) {
          await navigator.share({ title: "Armcade", text: "Open this on the handheld, in desktop mode", url: page });
        } else {
          await navigator.clipboard.writeText(page);
          note.textContent = "Link copied. Open it on the handheld, in desktop mode.";
        }
      } catch (error) {
        if (error.name !== "AbortError") note.textContent = "Open armcade.dev on the handheld, in desktop mode.";
      }
    });
  }
}
