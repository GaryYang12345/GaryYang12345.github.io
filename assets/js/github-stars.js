(() => {
  const badge = document.querySelector("[data-github-stars]");
  if (!badge) return;

  const countLabel = badge.querySelector("[data-github-stars-count]");
  const title = badge.querySelector("title");
  async function updateStars() {
    try {
      const response = await fetch("https://img.shields.io/github/stars/StashDock/StashDock.json?cacheSeconds=300", {
        cache: "no-store",
        credentials: "omit",
        signal: AbortSignal.timeout(8000)
      });
      if (!response.ok) return;

      const { message, isError } = await response.json();
      if (isError || typeof message !== "string" || !/^\d+(?:\.\d+)?[kMGTPE]?$/i.test(message)) return;

      countLabel.textContent = message.length <= 4 ? message : message.replace(/\.\d+/, "");
      title.textContent = message + " GitHub stars";
      badge.setAttribute("aria-label", title.textContent);
    } catch {
      // Keep the rendered count visible when live stats are unavailable.
    }
  }

  updateStars();
  setInterval(updateStars, 300000);
})();
