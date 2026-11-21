# WXT + thallus foundation

## What changed

The extension build and shared foundations now use the `thallus` framework from
`vendor/thallus-0.3.3.tgz` (`file:` dependency) on top of WXT.

- `wxt.config.ts` is built with `createExtensionConfig`, which supplies the stable
  manifest key, persistent dev profile, auto-pin in the dev browser, and WXT watch
  defaults.
- Entrypoints live in `entrypoints/`:
  - `background.ts` activates the existing service-worker module through
    `bootstrapBackground` / `defineModule`.
  - `content.ts` activates the existing platform content listeners through
    `bootstrapContentScript`.
  - `control/` is the persistent control window (named `control.html`, so the toolbar
    action keeps opening a window instead of a manifest popup).
  - `options/` is the options page (`open_in_tab: true`).
- Manifest metadata (name, description, version, permissions, icons, action,
  options UI) lives in `extension/manifest.base.json`; WXT generates the runtime
  manifest.
- Extension settings use thallus `createSettings` with `createExtensionContext`
  storage (`extension/src/shared/extension-settings.ts`).
- Control and options surfaces are React components imported from the template's
  published UI subpaths (`thallus/ui/components/*`) with the neutral shadcn/Base UI
  theme (`thallus/ui/styles/theme.css`). The template package now builds `ui/` into
  `dist/ui` before packing, and its exports include `./ui`, `./ui/components/*`,
  `./ui/layouts`, `./ui/utils`, and `./ui/styles/*`. Bootstrap and its stylesheet/assets
  were removed; the imperative popup/options logic still drives the same element IDs
  from the React shell. Tailwind scans the installed `thallus/dist/ui` sources via
  `@source` in `entrypoints/styles.css`.
- `pnpm dev` runs WXT, `pnpm build` outputs `.output/chrome-mv3`, and
  `pnpm package` zips that output into `release/`.
- The obsolete esbuild entry scripts and duplicate root HTML/CSS files were removed.

## Behaviour

User-facing behaviour is unchanged: the same control window, options page, content
scripts, permissions, platform scope, task files, cover handling, and submit flow are
used. Saved 视频号 batch settings start from the previous defaults because the storage
shape moved to the thallus settings controller.

## Verification

- `pnpm typecheck`
- `pnpm test` (125 suites, 287 tests)
- `pnpm package` (Chrome/Edge zips in `release/`)
