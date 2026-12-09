# chrome-keys

A Chromium extension that adds keyboard shortcuts for moving up and down a vertical tab list.

| Keys | Action |
|---|---|
| `Shift+Alt+Up` | Previous tab |
| `Shift+Alt+Down` | Next tab |

Both shortcuts wrap around at the ends of the list.

## Install

The extension isn't on the Chrome Web Store, so you load it unpacked:

1. Download the latest release's **Source code (zip)** from [Releases](../../releases) and unzip it. You can also clone the repo instead.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the unzipped folder.

To change the keys, go to `chrome://extensions/shortcuts`. If a shortcut does nothing, Chromium or your desktop environment may already use that key combination.

## License

MIT
