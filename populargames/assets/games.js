// ✏️ Edit this list to add / update your games.
// status: "live" | "soon"
// page: the game's own landing page on this site.
// links: store URLs; leave empty to hide the button.
// help: the game's support / policy pages (shown in the Help section).
const GAMES = [
  {
    title: "BackGammon",
    image: "assets/backgammon-board.svg",
    art: "radial-gradient(110% 90% at 20% 0%, rgba(214,163,92,.40), transparent 60%), #2a1c10",
    description: "The classic game, built for today. Play online against real opponents or invite a friend by QR code, pass the phone to a friend, or warm up against the computer. No account needed to start.",
    features: ["Online play", "Pass & play", "Practice & tutorial", "Tournaments", "Make it yours", "Daily streaks"],
    platforms: ["iOS", "Android"],
    status: "live",
    page: "/backgammon/",
    links: {
      appStore: "https://apps.apple.com/app/id6829244421",
      playStore: "https://play.google.com/store/apps/details?id=com.asro.pgbackgammon",
    },
    help: [
      ["Support & FAQ", "/backgammon/support.html"],
      ["Privacy policy", "/backgammon/privacy-policy.html"],
      ["Delete your account", "/backgammon/delete-account.html"],
    ],
  },
  {
    title: "Ludo Glow",
    image: "assets/ludo-glow-board.svg",
    art: "radial-gradient(120% 90% at 20% 10%, rgba(66,133,244,.35), transparent 60%), #14182a",
    description: "The classic dice race for 2 or 4 players. Play people at your level online, or offline as much as you like, with move previews, free coins every few hours, and tables for every level.",
    features: ["2 or 4 players", "Online & offline", "Levels & tables", "Board themes"],
    platforms: ["iOS", "Android"],
    status: "soon",
    page: "/ludo-glow/",
    links: { appStore: "", playStore: "" },
    help: [
      ["Support & FAQ", "/ludo-glow/support.html"],
      ["Privacy policy", "/ludo-glow/privacy-policy.html"],
      ["Terms of use", "/ludo-glow/terms.html"],
      ["Delete your account", "/ludo-glow/delete-account.html"],
    ],
  },
];

(function () {
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function card(g) {
    const store = [
      `<a class="primary" href="${esc(g.page)}">Discover ${esc(g.title)}</a>`,
      g.links.appStore && `<a class="store-badge" href="${esc(g.links.appStore)}" target="_blank" rel="noopener" aria-label="Download on the App Store"><img src="/assets/apple.svg" alt="" /><span><small>Download on the</small>App Store</span></a>`,
      g.links.playStore && `<a class="store-badge" href="${esc(g.links.playStore)}" target="_blank" rel="noopener" aria-label="Get it on Google Play"><img src="/assets/google-play.svg" alt="" /><span><small>GET IT ON</small>Google Play</span></a>`,
      g.status === "soon" && `<span class="soon-note">Coming soon to the App Store and Google Play</span>`,
    ].filter(Boolean).join("");
    return `
      <article class="card game-card reveal visible">
        <a class="game-art" href="${esc(g.page)}" style="--art:${esc(g.art)}" aria-label="${esc(g.title)}">
          <img src="${esc(g.image)}" alt="" />
        </a>
        <div class="game-body">
          <div class="game-meta">
            <span class="chip status-${g.status}">${g.status === "live" ? "Available now" : "Coming soon"}</span>
            ${g.platforms.map((p) => `<span class="chip">${esc(p)}</span>`).join("")}
          </div>
          <h3>${esc(g.title)}</h3>
          <p>${esc(g.description)}</p>
          <div class="game-meta">${g.features.map((f) => `<span class="chip">${esc(f)}</span>`).join("")}</div>
          <div class="store-links">${store}</div>
        </div>
      </article>`;
  }

  function helpCard(g) {
    return `
      <div class="card help-card reveal visible">
        <h3>${esc(g.title)}</h3>
        <ul>${g.help.map(([label, href]) => `<li><a href="${esc(href)}">${esc(label)}</a></li>`).join("")}</ul>
      </div>`;
  }

  const grid = document.getElementById("games-grid");
  const help = document.getElementById("help-grid");
  if (grid) grid.innerHTML = GAMES.map(card).join("");
  if (help) help.innerHTML = GAMES.map(helpCard).join("");
})();
