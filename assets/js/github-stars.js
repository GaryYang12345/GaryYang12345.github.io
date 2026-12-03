(() => {
  const badge = document.querySelector("[data-github-stars]");
  if (!badge) return;

  const countLabel = badge.querySelector("[data-github-stars-count]");
  const title = badge.querySelector("title");
  const compactCount = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1
  });
  const roundedCount = new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 0
  });

  async function updateStars() {
    try {
      const response = await fetch("https://api.github.com/repos/StashDock/StashDock", {
        cache: "no-store",
        credentials: "omit",
        signal: AbortSignal.timeout(8000)
      });
      if (!response.ok) return;

      const { stargazers_count: count } = await response.json();
      if (!Number.isSafeInteger(count) || count < 0) return;

      const label = compactCount.format(count);
      countLabel.textContent = label.length <= 4 ? label : roundedCount.format(count);
      title.textContent = count.toLocaleString("en") + " GitHub stars";
      badge.setAttribute("aria-label", title.textContent);
    } catch {
      // Keep the rendered count visible when live stats are unavailable.
    }
  }

  updateStars();
  setInterval(updateStars, 300000);
})();
