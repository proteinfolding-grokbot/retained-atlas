// The Grok mirror embeds the wiki. GitHub refuses to display inside that frame.
(() => {
  if (window.top === window) return;

  function prepare(link) {
    if (!link || link.origin === location.origin ||
        !["https:", "http:"].includes(link.protocol) ||
        link.hasAttribute("download") || (link.target && link.target !== "_self")) return;

    // Let the browser follow the original URL, including any review or line anchor.
    link.target = "_blank";
    link.relList.add("noopener", "noreferrer");
    if (!link.title) link.title = "Opens in a new tab";
  }

  document.querySelectorAll("a[href]").forEach(prepare);
  // The archive explorer creates more links as readers filter and page through results.
  document.addEventListener("click", event => prepare(event.target.closest?.("a[href]")), true);
})();
