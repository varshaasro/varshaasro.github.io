# varshaasro.github.io

Shared static assets for apps published under this developer account — kept in one small public
repo (no app source code) so the same files can serve every app via GitHub's special
`<username>.github.io` "user site," which is hosted at the domain's root rather than under a
`/reponame/` path.

- **`app-ads.txt`** — [authorized digital sellers](https://iabtechlab.com/ads-txt/) declaration for
  ad networks (AdMob). One shared file covers every app registered under the same AdMob account;
  add a line for each additional ad network/account as needed. Must stay at the repo root.
- **`backgammon/index.html`** — The marketing/landing page for BackGammon: hero, feature
  highlights, and App Store/Google Play download links. Use
  `https://varshaasro.github.io/backgammon/` as the "Marketing URL" / "Promo Text" link in App
  Store Connect and the "App website" in Play Console's Store listing.
- **`backgammon/privacy-policy.html`** — Privacy policy for the BackGammon app
  ([varshaasro/PopularGames](https://github.com/varshaasro/PopularGames)). Each future app gets its
  own subfolder the same way.
- **`backgammon/support.html`** — Support/FAQ page for BackGammon.
- **`backgammon/delete-account.html`** — Account deletion instructions for BackGammon, linked from
  Google Play Console's Data Safety section (and from the support FAQ) so a user can request
  deletion without the app installed.

- **`index.html`** — The company home page (Vyoma Studios, a working name). It has two separate
  sections, Games and Space & Education, each linking to its own division page. It is what the
  "Developer Website" address shows. Shared styles and scripts are in `assets/`, and `404.html`
  is the not-found page.
- **`populargames/`** — Popular Games, the games division page: BackGammon and Ludo Glow, with
  links to each game's own pages. The list of games is in `populargames/assets/games.js`.
- **`space/`** — Orbit Academy, the space & education division page: Space Dimension. The list of
  apps is in `space/assets/apps.js`.
- **`ludo-glow/`** — Ludo Glow ([varshaasro/PG-Ludo-Android](https://github.com/varshaasro/PG-Ludo-Android),
  [varshaasro/PG-Ludo](https://github.com/varshaasro/PG-Ludo)): `index.html` (landing page, the "App website" /
  "Marketing URL"), `privacy-policy.html`, `support.html` (the App Store "Support URL"), `terms.html` and
  `delete-account.html` (Play Console's account deletion URL). The apps link to the privacy policy and terms from
  their account sheet.
- **`space-dimension/`** — Space Dimension ([varshaasro/SpaceD](https://github.com/varshaasro/SpaceD)): `index.html`
  (landing page, the "Marketing URL"), `privacy-policy.html` (the App Store "Privacy Policy URL"), `support.html` (the
  "Support URL") and `terms.html`. There's no account in the app, so there's no account deletion page.

- **`PdfEditor/`** — FreePDF, a free in-browser PDF editor and installable web app, served at
  `https://varshaasro.github.io/PdfEditor/`. Build output only: the source is in the private
  [varshaasro/PdfEditor](https://github.com/varshaasro/PdfEditor) repo, whose workflow replaces this
  folder on every push to its `main`. Don't edit files here by hand.

Each app's "Developer Website" field (App Store Connect / Play Console) should point at
`https://varshaasro.github.io` so ad-network crawlers find `app-ads.txt` here.
