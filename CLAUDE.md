# Stille

Obsidian community plugin (id `obsidian-stille`) that dims everything except the line being edited. Works on desktop and mobile.

## Commands

- `npm i`: install dependencies
- `npm run dev`: esbuild in watch mode, with inline sourcemaps
- `npm run build`: type-check with `tsc`, then produce a production bundle
- `npm run lint`: ESLint with Obsidian's official plugin rules
- `npm version <patch|minor|major>`: bump the version; `version-bump.mjs` syncs and stages `manifest.json` and `versions.json`

There are no tests. Check changes with `npm run build` and `npm run lint`, then by hand in Obsidian: copy `main.js`, `manifest.json` and `styles.css` into a vault's `.obsidian/plugins/` folder.

`main.js` is build output. Edit the files in `src/` instead.

Releases: pushing a version tag (no `v` prefix) runs `.github/workflows/release.yml`, which builds and creates a draft GitHub release. `lint.yml` builds and lints every push. The tooling follows [obsidian-sample-plugin](https://github.com/obsidianmd/obsidian-sample-plugin).

## Architecture

`src/main.ts` is the plugin lifecycle and dimming state, `src/settings.ts` the settings and settings tab, and `styles.css` all dimming rules. There is no CodeMirror extension: the plugin only toggles classes and a CSS variable, and the CSS relies on CodeMirror's and Obsidian's own class names.

- `body.StilleStyle`: present while Stille is on; scopes the dimming rules
- `body.StilleUnfocusTitle`: also dims the note title (the "Dim title" setting)
- `--unfocusedLevel`: opacity for dimmed elements, set inline on `<body>` while Stille is on

To dim another element, add a selector under `body.StilleStyle` in `styles.css`.

`StillePlugin.toggleStille()` is the single on/off switch, used by the ribbon icon and the command. `refresh()` makes the classes, variable and status bar match the current status and settings; call it after changing either.

`StilleSettingTab` defines the settings twice: `getSettingDefinitions()` for Obsidian 1.13.0 and later, and `display()` as the fallback for older versions. Change both together.

## Behavior to know about

- Stille starts off unless the "Start with Stille on" setting (`startOn`) is enabled. Toggling Stille does not change that setting, and the last on/off state is not persisted.
- When the editor loses focus, all of its lines dim, including the active one.
- Hiding the status bar label removes the element; showing it again creates a new one.

## Conventions

- Tabs for indentation, LF line endings (`.editorconfig`); Prettier 2.7.1 with default options
- When raising `minAppVersion`, change it in `manifest.json` before running `npm version`, so `versions.json` picks it up
