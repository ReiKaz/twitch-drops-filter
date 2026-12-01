# Twitch Drops Filter

<img src="logo.png" width="96" align="right" alt="Twitch Drops Filter icon">

A small browser extension (Opera / Chromium) that filters **Open Drop Campaigns** on
[twitch.tv/drops/campaigns](https://www.twitch.tv/drops/campaigns) by reward type and requirement,
so you can quickly find the drops you actually want.

> **Unofficial.** Not affiliated with, endorsed by, or sponsored by Twitch Interactive, Inc.
> "Twitch" is a trademark of Twitch Interactive, Inc.

## Screenshot

<img src="screenshot.png" width="450" alt="Twitch Drops Filter panel on the Drops campaigns page">

## Features

- **Filter by reward:** Badge, Emote, In-Game Item
- **Filter by requirement:** Subscribe, Watch, Other
- **Twitch items only:** one click hides all in-game rewards and keeps badges and emotes
- **Hide on page:** hide games with no matching reward, and optionally the *Closed Drop Campaigns* section
- **Scan all campaigns:** opens each campaign, reads its rewards and lists the matches in a panel
  (with **Stop** and **Pause / Resume**)
- **Scan order:** newest first or ending soonest first
- Each result shows what Twitch calls the reward (`BADGE`, `EMOTE`, `IN-GAME ITEM`) plus the watch
  time (`30 MIN`, `2 HRS`)
- Click a game in the results to jump to it on the page
- The toolbar button opens the Drops campaigns page for you
- Settings are remembered between visits

The panel only appears on the Drops campaigns page. It opens at a fixed size and the result list
scrolls inside it, so it never jumps around while a scan is running.

## Install

### From a release (quickest)
1. Download `twitch-drops-filter-1.2.0.zip` from
   [Releases](https://github.com/ReiKaz/twitch-drops-filter/releases) and unzip it.
2. Open `opera://extensions` (or `chrome://extensions`) and enable **Developer mode**.
3. Click **Load unpacked** and choose the unzipped folder (the one containing `manifest.json`).

### From source
1. Download this repository (**Code → Download ZIP**) and unzip it.
2. Open `opera://extensions` (or `chrome://extensions`) and enable **Developer mode**.
3. Click **Load unpacked** and choose the `extension` folder.

Then open [twitch.tv/drops/campaigns](https://www.twitch.tv/drops/campaigns) and click **Filter drops**
in the bottom-right corner.

> The extension uses Manifest V2, which works in Opera. Recent Chrome versions no longer load MV2
> extensions.

## How to use it

1. Click **Filter drops** to open the panel.
2. Pick the reward types and requirements you care about.
3. Click **Scan all campaigns**. The extension opens each campaign, reads it and lists the matches.
   You can **Pause**, **Resume** or **Stop** at any time; the filter toggles are locked while a scan runs
   so it cannot miss rewards.
4. Optionally tick **Twitch items only** to drop in-game rewards, or **Non-matching games** to hide
   everything that did not match on the page itself.
5. Click a game name in the results to scroll to that campaign.

## How it works

Twitch is a single-page app, so the content script loads on twitch.tv and switches itself on or off
depending on the current path. It reads the campaign accordions on the page, classifies each reward by
its text, matches rewards to their requirement through the "How to Earn the Drop" lines, and shows or
hides elements accordingly. Nothing leaves your browser.

If Twitch changes its wording or layout, edit the rules at the top of `extension/content.js`
(`REWARD_TYPES`, `REQ_TYPES`, section headings).

If a scan finds nothing, load the page fully and scan again. For a detailed dump of what the extension
sees, **Shift+click the Pause button** and check the browser console (F12).

## Privacy

No tracking, no analytics, no external requests. See [PRIVACY.md](PRIVACY.md).

## Built with AI

This extension was created with AI tools. The idea, testing, and direction were human-driven, while the
code was generated through AI prompting and iteration.

## License

[MIT](LICENSE)
