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

Each app's "Developer Website" field (App Store Connect / Play Console) should point at
`https://varshaasro.github.io` so ad-network crawlers find `app-ads.txt` here.
