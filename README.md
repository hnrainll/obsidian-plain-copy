# Plain Copy

`Plain Copy` is an Obsidian plugin that forces copy operations in the Markdown editor to write plain text to the clipboard.

## Behavior

- Only handles copy events from the Markdown editor
- Writes `text/plain` to the clipboard
- Supports multi-cursor and multi-selection copy
- Does not affect reading view or other Obsidian UI
- Can be enabled or disabled in the plugin settings
- Includes a command to toggle plain text copy quickly

## Development

```bash
make deps
make dev
```

`make deps` runs `npm install`.
`make dev` runs `npm run dev`.

## Build

```bash
make build
```

## Install to local vault

Use `make install` with your local plugins directory:

```bash
make install OBSIDIAN_PLUGINS_DIR="/path/to/your/vault/.obsidian/plugins"
```

If you use the same vault often, create `Makefile.local` from the example and set `OBSIDIAN_PLUGINS_DIR` there:

```bash
cp Makefile.local.example Makefile.local
make install
```

## Release checklist

1. Update `manifest.json` version.
2. Update `versions.json` with the same plugin version and minimum Obsidian version.
3. Run `npm run lint` and `npm run build`.
4. Publish a GitHub release tagged exactly as the plugin version.
5. Attach `manifest.json` and `main.js` to the release.

## Manual testing

1. Build the plugin.
2. Copy `main.js` and `manifest.json` to `<Vault>/.obsidian/plugins/obsidian-plain-copy/`.
3. Reload Obsidian.
4. Enable **Plain Copy** in **Settings → Community plugins**.
5. Open the plugin settings and confirm **Enable plain text copy** is turned on.
6. Select text in the Markdown editor and copy it.
7. Paste into a plain text target or a rich text target and verify only plain text is present.
8. Optionally test the command palette action **Toggle plain text copy**.

## Manual test checklist

- Single selection: Copy a normal text range in the Markdown editor and verify paste result is plain text only.
- Multi-selection: Use multiple cursors or multiple selections, copy, and verify all selected ranges are included in paste output in order.
- Rich target: Paste into an app that normally preserves formatting and verify no Markdown editor formatting metadata is preserved.
- Toggle command: Run **Toggle plain text copy** from the command palette and verify the notice reflects the new state.
- Disabled behavior: Turn the feature off and verify Markdown editor copy falls back to Obsidian's default behavior.
- Scope boundary: Copy text from reading view or other Obsidian UI and verify the plugin does not interfere.
