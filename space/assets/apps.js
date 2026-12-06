// ✏️ Edit this list to add / update your space & education apps.
// status: "live" | "soon"
// icon: path to an image (e.g. "assets/app-icon.png"), or leave "" to show the emoji.
// links: put real store URLs here; leave empty to hide the button.
const APPS = [
  {
    title: "Space Dimension",
    emoji: "🪐",
    icon: "assets/space-dimension-icon.png",
    description: "Satellites, launches, aurora and the night sky, live. See every tracked satellite and piece of debris on a 3D globe, follow launches, catch the ISS and aurora, check tonight's sky, read the day's space news, and play space games.",
    page: "/space-dimension/",
    category: "Education",
    features: ["Live 3D globe", "Launches", "ISS & aurora", "Tonight's sky", "Space news", "Space games"],
    platforms: ["iPhone", "iPad", "Mac"],
    status: "live",
    links: { appStore: "https://apps.apple.com/us/app/space-dimension/id6834117408", playStore: "", web: "" },
  },
];

(function () {
  const root = document.getElementById("apps");
  if (!root) return;

  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function card(a) {
    const buttons = [
      a.page && `<a class="btn btn-primary" href="${esc(a.page)}">Discover ${esc(a.title)}</a>`,
      a.links.appStore && `<a class="store-badge" href="${esc(a.links.appStore)}" target="_blank" rel="noopener" aria-label="Download on the App Store"><img src="/assets/apple.svg" alt="" /><span><small>Download on the</small>App Store</span></a>`,
      a.links.playStore && `<a class="store-badge" href="${esc(a.links.playStore)}" target="_blank" rel="noopener" aria-label="Get it on Google Play"><img src="/assets/google-play.svg" alt="" /><span><small>GET IT ON</small>Google Play</span></a>`,
      a.links.web && `<a class="btn btn-ghost" href="${esc(a.links.web)}" target="_blank" rel="noopener">🌐 Open on web</a>`,
    ].filter(Boolean).join("");
    const icon = a.icon ? `<img src="${esc(a.icon)}" alt="${esc(a.title)} icon" />` : a.emoji;
    return `
      <article class="app-feature reveal visible">
        <div class="app-icon" aria-hidden="${a.icon ? "false" : "true"}">${icon}</div>
        <div>
          <div class="chips">
            <span class="chip status-${a.status}">${a.status === "live" ? "Available now" : "Coming soon"}</span>
            <span class="chip">${esc(a.category)}</span>
            ${a.platforms.map((p) => `<span class="chip">${esc(p)}</span>`).join("")}
          </div>
          <h3>${esc(a.title)}</h3>
          <p>${esc(a.description)}</p>
          ${a.features ? `<div class="chips features">${a.features.map((f) => `<span class="chip">${esc(f)}</span>`).join("")}</div>` : ""}
          ${buttons ? `<div class="actions">${buttons}</div>` : ""}
        </div>
      </article>`;
  }

  // Live apps first
  const sorted = [...APPS].sort((a, b) => (a.status === "live" ? -1 : 1) - (b.status === "live" ? -1 : 1));
  root.innerHTML = sorted.map(card).join("");
})();
