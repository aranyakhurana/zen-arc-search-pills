# Arc Search Pills for Zen

Arc-style site search for [Zen Browser](https://zen-browser.app). Type a short keyword in the address bar, press **Tab**, and a colour-coded pill appears. Whatever you type next searches that site.

```
yt  → Tab  →  [ YouTube ]  lofi beats   → YouTube results
r   → Tab  →  [ Reddit ]   best synth   → Reddit results
```

- Pressing **Space** after a word still does a normal search, so typing "a blue pen" never jumps to Amazon.
- Any search engines you're missing get added automatically the first time Zen starts.
- Each pill uses the site's brand colour and is fully rounded, like Arc's.

## Install

You need **Zen** and **Sine**, a mod manager for Zen. If you already have Sine, skip to step 3.

### 1. Install Sine

1. Download the latest Sine installer for your computer from [Sine's releases page](https://github.com/CosmoCreeper/Sine/releases/latest). On an Apple Silicon Mac that's `sine-osx-arm64`, and on an Intel Mac it's `sine-osx-x64`.
2. **Quit Zen.**
3. **On a Mac**, the installer has to change the Zen app, which macOS blocks by default:
   - Open **System Settings → Privacy & Security → App Management** and switch on **Terminal**. Quit and reopen Terminal afterwards.
   - In Terminal, go to the folder you downloaded Sine to and run:
     ```sh
     xattr -d com.apple.quarantine sine-osx-arm64   # "No such xattr" is fine
     chmod +x sine-osx-arm64
     ./sine-osx-arm64
     ```
4. In the installer, confirm Zen's location, pick your Zen profile (usually the one ending in `Default (release)`), and click through to **Finish**.

### 2. Allow Sine to run mods from GitHub

1. Open Zen and go to **Settings → Sine Mods**.
2. Click **Open settings** (the gear icon).
3. Turn on **"Enable installing JS from unofficial sources"**. This mod is a script, and Sine only runs scripts from its own store unless this is on.

### 3. Install Arc Search Pills

1. In **Settings → Sine Mods**, find the box that says *"add your own locally from a GitHub repo"*.
2. Paste this link and click **Install**:
   ```
   https://github.com/aranyakhurana/zen-arc-search-pills
   ```
3. **Restart Zen.**

### 4. Try it

Click the address bar, type `yt`, and press **Tab**. You should see a red **YouTube** pill.

## Shortcuts

| Key | Site | | Key | Site |
|---|---|---|---|---|
| `a` | Amazon.ca | | `mdn` | MDN |
| `m` | Google Maps | | `npm` | npm |
| `r` | Reddit | | `td` | TouchDesigner Docs |
| `yt` | YouTube | | `ada` | Adafruit Learn |
| `sub` | Substack | | `so` | Stack Overflow |
| `wiki` | Wikipedia | | `fbm` | Facebook Marketplace |
| `bsky` | Bluesky | | `eb` | eBay.ca |
| `db` | Dropbox | | `kj` | Kijiji |
| `fig` | Figma | | `rev` | Reverb |
| `git` | GitHub | | `tho` | Thomann |
| `gm` | Gmail | | `lm` | Long & McQuade |
| `cal` | Google Calendar | | `sw` | Sweetwater |
| `doc` | Google Docs | | `bc` | Bandcamp |
| `drv` | Google Drive | | `dis` | Discogs |
| `gs` | Google Scholar | | `can` | CreativeApplications |
| `arena` | Are.na | | `dez` | Dezeen |
| `be` | Behance | | `boom` | designboom |
| `dri` | Dribbble | | `em` | Event Marketer |
| `pin` | Pinterest | | `noun` | Noun Project |
| `gf` | Google Fonts | | `un` | Unsplash |

## Make it yours

All the shortcuts live in one list at the top of `arc-search-pills.uc.js`:

```js
{ key: "yt", engine: "YouTube", color: "#FF0000", url: "https://www.youtube.com/results?search_query=%s" },
```

| Field | What it does |
|---|---|
| `key` | What you type before pressing Tab. Keep it short and lowercase. |
| `engine` | The name shown in the pill. It has to be unique, and it's also the search engine's name in Zen's settings. |
| `color` | The pill's colour, as any CSS colour. |
| `url` | The site's search address. `%s` is replaced with what you type. |

**To find a site's search URL:** search for something distinctive on the site, like `zzzqqq`, copy the address of the results page, and replace `zzzqqq` with `%s`.

### Option A: keep your own copy on GitHub (recommended)

Your changes survive updates this way.

1. Click **Fork** at the top of this page to make your own copy.
2. In your fork, open `arc-search-pills.uc.js`, click the pencil icon, edit the `SHORTCUTS` list, and commit.
3. In Zen, remove this mod in **Settings → Sine Mods** and install your fork's link instead.
4. Restart Zen.

### Option B: edit the installed file directly

Quicker, but you have to turn off auto-update or your edits get overwritten.

1. In **Settings → Sine Mods**, turn off **Auto-Update** for Arc Search Pills.
2. Open your Zen profile folder: go to `about:support` and next to **Profile Folder** click **Show in Finder**.
3. Edit `chrome/sine-mods/zen-arc-search-pills/arc-search-pills.uc.js`.
4. Restart Zen.

### Changing a site's search URL

Zen remembers search engines once they're added, so changing a `url` in the list isn't enough on its own:

1. Change the `url` in the list.
2. Go to **Zen Settings → Search** and remove that engine.
3. Restart Zen. The mod adds the engine back with the new URL.

## Troubleshooting

**Space jumps to a site (e.g. `yt` + Space opens YouTube).** That engine has a Zen *keyword* set, which is separate from this mod. Go to **Settings → Search → Search Shortcuts**, double-click its **Keyword** cell, delete the text and press Return. Don't click **Remove**, because that deletes the engine and its pill stops working until you restart Zen.

**A pill stopped working after removing an engine.** Restart Zen and the mod re-adds it.

**Nothing works after a Zen update.** Zen updates replace the app, which removes Sine's loader. Quit Zen, run the Sine installer again, keep **Reinstall bootloader** ticked, and finish.

**Still stuck?** Open **Tools → Browser Tools → Browser Console**, type `Arc Search Pills` in the filter box, and look for error messages.

## Uninstall

1. Remove **Arc Search Pills** in **Settings → Sine Mods** and restart Zen.
2. The search engines it added stay in **Settings → Search**. Remove any you don't want.

---

Tested on Zen 1.26b (Firefox 162) with Sine 2.3.4.
