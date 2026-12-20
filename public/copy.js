// The copy buttons: shown only where this script runs, since without it they could do nothing. What happened is also
// written next to the button, in its role="status", for a screen reader.
for (const button of document.querySelectorAll("button[data-copy]")) {
  const status = button.parentElement.querySelector("[role=status]");
  const say = (text, heard) => {
    button.textContent = text;
    if (status) status.textContent = heard;
  };
  button.hidden = false;
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      say("Copied", "Copied");
    } catch {
      say("Select and copy", "Could not copy: select the command and copy it");
    }
    setTimeout(() => say("Copy", ""), 2000);
  });
}
