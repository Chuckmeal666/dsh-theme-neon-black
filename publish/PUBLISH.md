# Publishing checklist

This directory is not part of the npm package (`files` does not list `publish/`).

## 1. Publish to npm

```sh
cd dsh-theme-neon-black
pnpm login            # or: npm login  (needs a registry account)
pnpm publish --access public
```

The name `dsh-theme-neon-black` was free on the public registry when this package was prepared
(`https://registry.npmjs.org/dsh-theme-neon-black` answered 404). If it has been taken since, rename
`package.json` `name`, `cordis.patch.yml` `name`, `client.js` `id` and `SOURCE`, and
`publish/index.json` together.

After publishing, confirm the tarball contents and that its files are reachable from a CDN:

```sh
npm view dsh-theme-neon-black dist.tarball
curl -sI https://cdn.jsdelivr.net/npm/dsh-theme-neon-black@1.0.0/icon.svg
```

Then set the real `publishTimestamp` (Unix seconds) and version in `publish/index.json`.

## 2. Get it into the community market

The market (`dshmarket`, already installed in this profile) does not read npm search. Its catalog comes
from the curated registry **[awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)**
— the plugin list is generated from that repository, so the listing step is a pull request there, not a
submission to the market app. Follow that repository's own README for the exact entry shape; the fields
that matter are the npm package name (`dsh-theme-neon-black`), a one-line bilingual description, a
`theme` category, and the repository link. It usually appears in the market within a day.

GitHub was not reachable from this machine while preparing the package, so the PR itself has to be
opened from a network that can reach GitHub.

## 3. Optional: host the index and use the host's Discover tab

`publish/index.json` is a valid format-1 index (validated with `parseMarketIndex` from
`@deepseek-ai/dsh-plugin-market-index`). Host it anywhere HTTPS — for example commit it to the same
repository and read it through jsDelivr:

```
https://cdn.jsdelivr.net/gh/<user>/<repo>@main/publish/index.json
```

Then in DSH open **Plugins → Discover → Index sources** and add that URL. Discover needs its optional
bundle (`@deepseek-ai/dsh-experimental-plugin-market-bundle`) installed; with it, the entry installs
through the host's own confirmation dialog.

## 4. Smoke test before announcing

Install the published package into a scratch profile and confirm the theme still applies:

```sh
dsh plugin --profile web add dsh-theme-neon-black
```

Check the wash, the neon composer frame, the green bubble, and that switching Appearance to Light gives
the stock light palette with no tint.
