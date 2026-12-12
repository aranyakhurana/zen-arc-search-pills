// ==UserScript==
// @name           Arc Search Pills
// @description    Arc-style "keyword + Tab" site search in Zen, with brand-coloured pills
// ==/UserScript==
//
// Customise: edit the SHORTCUTS list below, then restart Zen. See README.md.

(() => {
  // key: what you type before Tab. engine: name shown in the pill (must be unique).
  // color: pill colour. url: search address, %s = your query.
  // Missing engines are added automatically on startup, with no Zen keyword,
  // so typing e.g. "a blue pen" + Space stays a normal search.
  const SHORTCUTS = [
    // Everyday
    { key: "a",     engine: "Amazon.ca",         color: "#8B4513", url: "https://www.amazon.ca/s?k=%s" },
    { key: "m",     engine: "Google Maps",       color: "#34A853", url: "https://www.google.com/maps/search/%s" },
    { key: "r",     engine: "Reddit",            color: "#FF4500", url: "https://www.reddit.com/search/?q=%s" },
    { key: "yt",    engine: "YouTube",           color: "#FF0000", url: "https://www.youtube.com/results?search_query=%s" },
    { key: "sub",   engine: "Substack",          color: "#FF6719", url: "https://substack.com/search/%s" },
    { key: "wiki",  engine: "Wikipedia",         color: "#636466", url: "https://en.wikipedia.org/w/index.php?search=%s" },
    { key: "bsky",  engine: "Bluesky",           color: "#1185FE", url: "https://bsky.app/search?q=%s" },
    // Work tools
    { key: "db",    engine: "Dropbox",           color: "#0061FF", url: "https://www.dropbox.com/search/personal?query=%s" },
    { key: "fig",   engine: "Figma",             color: "#A259FF", url: "https://www.figma.com/files/search?q=%s" },
    { key: "git",   engine: "GitHub",            color: "#24292E", url: "https://github.com/search?q=%s" },
    { key: "gm",    engine: "Gmail",             color: "#EA4335", url: "https://mail.google.com/mail/u/0/#search/%s" },
    { key: "cal",   engine: "Google Calendar",   color: "#1A73E8", url: "https://calendar.google.com/calendar/r/search?q=%s" },
    { key: "doc",   engine: "Google Docs",       color: "#4285F4", url: "https://docs.google.com/document/?q=%s" },
    { key: "drv",   engine: "Google Drive",      color: "#1FA463", url: "https://drive.google.com/drive/search?q=%s" },
    { key: "gs",    engine: "Google Scholar",    color: "#4285F4", url: "https://scholar.google.com/scholar?q=%s" },
    // Design
    { key: "arena", engine: "Are.na",            color: "#222222", url: "https://www.are.na/search/%s" },
    { key: "be",    engine: "Behance",           color: "#1769FF", url: "https://www.behance.net/search/projects?search=%s" },
    { key: "dri",   engine: "Dribbble",          color: "#EA4C89", url: "https://dribbble.com/search/%s" },
    { key: "pin",   engine: "Pinterest",         color: "#E60023", url: "https://www.pinterest.com/search/pins/?q=%s" },
    { key: "gf",    engine: "Google Fonts",      color: "#1A73E8", url: "https://fonts.google.com/?query=%s" },
    { key: "noun",  engine: "Noun Project",      color: "#000000", url: "https://thenounproject.com/search/icons/?q=%s" },
    { key: "un",    engine: "Unsplash",          color: "#111111", url: "https://unsplash.com/s/photos/%s" },
    // XM and creative tech
    { key: "can",   engine: "CreativeApplications", color: "#E6007E", url: "https://www.creativeapplications.net/?s=%s" },
    { key: "dez",   engine: "Dezeen",            color: "#000000", url: "https://www.dezeen.com/?s=%s" },
    { key: "boom",  engine: "designboom",        color: "#E30613", url: "https://www.designboom.com/?s=%s" },
    { key: "em",    engine: "Event Marketer",    color: "#D32F2F", url: "https://www.eventmarketer.com/?s=%s" },
    // Building things
    { key: "mdn",   engine: "MDN",               color: "#000000", url: "https://developer.mozilla.org/en-US/search?q=%s" },
    { key: "npm",   engine: "npm",               color: "#CB3837", url: "https://www.npmjs.com/search?q=%s" },
    { key: "td",    engine: "TouchDesigner Docs", color: "#2E3192", url: "https://docs.derivative.ca/index.php?search=%s" },
    { key: "ada",   engine: "Adafruit Learn",    color: "#000000", url: "https://learn.adafruit.com/search?q=%s" },
    { key: "so",    engine: "Stack Overflow",    color: "#F48024", url: "https://stackoverflow.com/search?q=%s" },
    // Buying and selling
    { key: "fbm",   engine: "FB Marketplace",    color: "#0866FF", url: "https://www.facebook.com/marketplace/search/?query=%s" },
    { key: "eb",    engine: "eBay.ca",           color: "#E53238", url: "https://www.ebay.ca/sch/i.html?_nkw=%s" },
    { key: "kj",    engine: "Kijiji",            color: "#373373", url: "https://www.kijiji.ca/b-canada/%s/k0l0" },
    // Music and gear
    { key: "rev",   engine: "Reverb",            color: "#F26722", url: "https://reverb.com/marketplace?query=%s" },
    { key: "tho",   engine: "Thomann",           color: "#2B64B4", url: "https://www.thomann.de/intl/search_dir.html?sw=%s" },
    { key: "lm",    engine: "Long & McQuade",    color: "#C8102E", url: "https://www.long-mcquade.com/?page=search&SearchGuardContext=header_submit&SearchJs=1&SearchElapsedMs=1500&SearchTxt=%s" },
    { key: "sw",    engine: "Sweetwater",        color: "#00539B", url: "https://www.sweetwater.com/store/search.php?s=%s" },
    { key: "bc",    engine: "Bandcamp",          color: "#1DA0C3", url: "https://bandcamp.com/search?q=%s" },
    { key: "dis",   engine: "Discogs",           color: "#333333", url: "https://www.discogs.com/search/?q=%s" },
  ];

  const find = (typed) => SHORTCUTS.find((s) => s.key === typed) ?? null;
  const colorFor = (engine) => SHORTCUTS.find((s) => s.engine === engine)?.color;
  const log = (...a) => console.log("[Arc Search Pills]", ...a);

  // Firefox 162+ (Zen 1.26) removed Services.search; the service is now a module export
  const searchService = () => {
    try {
      const m = ChromeUtils.importESModule("moz-src:///toolkit/components/search/SearchService.sys.mjs");
      if (m.SearchService) return m.SearchService;
    } catch {}
    return Services.search?.wrappedJSObject ?? Services.search;
  };

  // Add any engines that don't exist yet (once per session, not per window)
  async function ensureEngines() {
    if (Services.__arcSearchPillsAdding) return;
    Services.__arcSearchPillsAdding = true;
    try {
      const svc = searchService();
      await svc.init();
      if (typeof svc.addUserEngine !== "function") {
        log("Can't add engines automatically here. Add them in Settings › Search.");
        return;
      }
      const usesFormInfo = svc.addUserEngine.length <= 1; // newer Firefox: addUserEngine({ name, url })
      for (const s of SHORTCUTS) {
        if (svc.getEngineByName(s.engine)) continue;
        const url = s.url.replace("%s", "{searchTerms}");
        try {
          if (usesFormInfo) await svc.addUserEngine({ name: s.engine, url });
          else await svc.addUserEngine(s.engine, url, "");
          log(svc.getEngineByName(s.engine) ? `Added ${s.engine}` : `Couldn't add ${s.engine}`);
        } catch (err) {
          log(`Couldn't add ${s.engine}:`, err.message);
        }
      }
    } catch (err) {
      log("Engine setup failed:", err);
    }
  }

  function init() {
    const urlbar = window.gURLBar;
    if (!urlbar?.inputField) return;
    const box = urlbar.textbox ?? urlbar; // the #urlbar element
    ensureEngines();

    // Arc-style placeholder while one of our pills is showing. Zen fills in its own
    // ("Enter search terms") asynchronously, so re-apply ours whenever it changes.
    const PLACEHOLDER = "Search…";
    const fixPlaceholder = () => {
      if (box.hasAttribute("arc-engine") && urlbar.inputField.placeholder !== PLACEHOLDER) {
        urlbar.inputField.placeholder = PLACEHOLDER;
      }
    };
    new MutationObserver(fixPlaceholder).observe(urlbar.inputField, {
      attributes: true,
      attributeFilter: ["placeholder"],
    });

    // Colour the pill for whichever engine is active
    const tag = () => {
      const name = urlbar.searchMode?.engineName;
      const color = name && colorFor(name);
      if (color) {
        box.setAttribute("arc-engine", name);
        box.style.setProperty("--arc-pill", color);
        fixPlaceholder();
      } else {
        box.removeAttribute("arc-engine");
        box.style.removeProperty("--arc-pill");
      }
    };

    // keyword + Tab → search mode
    urlbar.inputField.addEventListener("keydown", (e) => {
      if (e.key !== "Tab" || e.shiftKey || e.altKey || e.metaKey || e.ctrlKey) return;
      if (urlbar.searchMode) return;
      // Only what was typed, not Zen's autofill (e.g. "yt" → "youtube.com/")
      const input = urlbar.inputField;
      const typed = input.value.slice(0, input.selectionStart ?? input.value.length);
      const hit = find(typed.trim().toLowerCase());
      if (!hit) return; // anything else: Tab behaves normally
      try {
        if (!searchService()?.getEngineByName(hit.engine)) {
          log(`No search engine named "${hit.engine}". Add it in Settings › Search.`);
          return;
        }
        e.preventDefault();
        e.stopImmediatePropagation();
        urlbar.value = "";
        urlbar.searchMode = { engineName: hit.engine, entry: "typed" };
        tag();
      } catch (err) {
        console.error("[Arc Search Pills]", err);
      }
    }, true);

    new MutationObserver(tag).observe(box, { attributes: true, attributeFilter: ["searchmode"] });
    urlbar.inputField.addEventListener("input", tag);
    urlbar.inputField.addEventListener("blur", tag);
    tag();
  }

  // Sine may load this before or after the window has finished starting up
  if (window.gBrowserInit?.delayedStartupFinished) init();
  else {
    const onReady = (subject) => {
      if (subject !== window) return;
      Services.obs.removeObserver(onReady, "browser-delayed-startup-finished");
      init();
    };
    Services.obs.addObserver(onReady, "browser-delayed-startup-finished");
  }
})();
