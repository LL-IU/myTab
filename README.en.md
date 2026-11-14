# MyTab

> A personal browser start page — web page + Edge / Chrome new-tab extension.
> Published on the Microsoft Edge Add-ons store as **OwnTab** (to avoid a name conflict):
> <https://microsoftedge.microsoft.com/addons/detail/nhadmjoefpjpafabbghgfmlekfmbapce>

Zero-dependency, build-free static page: search + 26-key quick links + custom backgrounds and icons. All data stays in your browser (localStorage).

## Features

- **Search**: Baidu / Bing / Google / Sogou, custom engines ({q} placeholder), Baidu suggestions; auto-focus on load
- **26-key quick links** laid out like a keyboard: press a letter to jump; right-click to edit name / URL / icon / color; auto-completes `https://`; type `clear` to empty a slot
- **Icons**: image URL, plain text (auto color, custom color, auto-shrink for longer text), or local image; auto favicon fallback with graceful「无」placeholder
- **Appearance**: local background image (auto-compressed), black/white text colors, hide-links toggle
- **Data**: export / import JSON backup (all 26 slots + settings + text-icon colors); manual WebDAV sync with test-connection and restore (no automatic sync)
- **Privacy**: nothing is collected or uploaded; localStorage only, on this device. Search keywords go only to the search engine you chose.

## Quick start

**Web**: open `index.html` directly in a browser (or host it on any static server).

**Extension (Edge / Chrome)**:
1. Open `edge://extensions` (or `chrome://extensions`) and enable Developer mode
2. Choose "Load unpacked" and select this folder
3. Open a new tab

## Keyboard

- Letter keys (search box unfocused): open the configured site
- `Esc`: focus / unfocus the search box; `Enter`: search
- In the edit menu: `↑` / `↓` switch fields, `Enter` saves, `Esc` closes

## Structure

```
my-tab/
├── index.html            # page (double-click to use)
├── style.css
├── manifest.json         # MV3 manifest (newtab override)
├── icons/                # 16 / 48 / 128 icons
├── js/                   # classic scripts + window.MyTab namespace (load order = dependency order)
└── tools/                # local test scaffolding (not shipped)
```

> ES Modules are intentionally not used: browsers block `<script type="module">` over `file://`, and "double-click to use" is a core goal. Classic scripts + a namespace keep that working; the layout upgrades cleanly to real ES Modules when served over HTTP.

## Tests

```bash
node tools/smoke-test.js      # smoke test: 100 checks
node tools/two-load-test.js   # cold-start reload regression: 9 checks
```

## License

Mulan PSL v2 — see [LICENSE](LICENSE).
