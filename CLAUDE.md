# Stille

Obsidian community plugin (id `obsidian-stille`) that dims everything except the line being edited. Works on desktop and mobile.

## Commands

- `npm i`: install dependencies
- `npm run dev`: esbuild in watch mode, with inline sourcemaps
- `npm run build`: type-check with `tsc`, then produce a production bundle
- `npm version <patch|minor|major>`: bump the version; `version-bump.mjs` syncs and stages `manifest.json` and `versions.json`

There are no tests and no lint script. Check changes with `npm run build`, then by hand in Obsidian: copy `main.js`, `manifest.json` and `styles.css` into a vault's `.obsidian/plugins/` folder.

`main.js` is build output. Edit `main.ts` instead.

## Architecture

All TypeScript is in `main.ts`; all dimming rules are in `styles.css`. There is no CodeMirror extension: the plugin only toggles classes and a CSS variable, and the CSS relies on CodeMirror's and Obsidian's own class names.

- `body.StilleStyle`: present while Stille is on; scopes the dimming rules
- `body.StilleUnfocusTitle`: also dims the note title (the "Dim title" setting)
- `--unfocusedLevel`: opacity for dimmed elements, set by a `<style id="stilleStyles">` tag that `addStyleToView()` injects into `document.head`

To dim another element, add a selector under `body.StilleStyle` in `styles.css`.

`StillePlugin.toggleStille()` is the single on/off switch, used by the ribbon icon and the command. `StilleSettingTab` holds the settings UI.

## Behavior to know about

- Stille always starts off. `onload` sets `stilleStatus = true` and then calls `toggleStille()`, which flips it. The on/off state is not persisted.
- When the editor loses focus, all of its lines dim, including the active one.
- `statusBarLabelText` is in the settings object, but it is derived from the on/off state and is not a user preference.
- Hiding the status bar label removes the element; showing it again creates a new one.

## Conventions

- Tabs for indentation, LF line endings (`.editorconfig`); Prettier 2.7.1 with default options
- When raising `minAppVersion`, change it in `manifest.json` before running `npm version`, so `versions.json` picks it up
