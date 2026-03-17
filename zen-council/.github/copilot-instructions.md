# 🧠 PROJECT: Zen Council (Firefox/Zen Browser Extension)

## 🎯 Goal

Build a Firefox-compatible browser extension (works in Zen Browser) that creates a “Council” feature.

When the user clicks the extension icon or presses a shortcut:

* A new browser window opens
* It contains multiple tabs (1–3)
* Each tab loads a different AI assistant:

  * ChatGPT → https://chat.openai.com
  * Claude → https://claude.ai
  * Gemini → https://gemini.google.com

---

## 🧩 Core Features

### 1. Toolbar Button

* Add a browser action (toolbar icon)
* On click → open Council window

---

### 2. Open Multiple Tabs in One Window

* Use `browser.windows.create`
* Pass an array of URLs
* Default = 3 tabs:

  * ChatGPT
  * Claude
  * Gemini

---

### 3. Keyboard Shortcut

* Add command:

  * Ctrl+Shift+Y → Open Council

---

### 4. Modes (Dynamic Tab Count)

Support:

* 1 tab
* 2 tabs
* 3 tabs

Implementation:

* Store mode in variable (later: storage)
* Slice URL array accordingly

---

## 📁 File Structure

zen-council/

* manifest.json
* background.js
* constants.js (optional)
* icons/

---

## 📄 manifest.json requirements

* manifest_version: 2
* permissions:

  * tabs
  * windows
* browser_action:

  * default_title: "Open Council"
* background:

  * scripts: ["background.js"]
* commands:

  * open-council with Ctrl+Shift+Y

---

## ⚙️ background.js requirements

* Add click listener:
  browser.browserAction.onClicked

* Add command listener:
  browser.commands.onCommand

* Create function:
  openCouncil(mode = 3)

* URLs:
  const AI_URLS = [
  "https://chat.openai.com",
  "https://claude.ai",
  "https://gemini.google.com"
  ];

* Logic:

  * Slice URLs based on mode
  * Open new window with those tabs

---

## 🧠 Implementation Details

* Use modern JavaScript (ES6+)
* Keep code modular and clean
* Avoid duplication:

  * reuse openCouncil() for both click and shortcut

---

## 🚫 Constraints

* DO NOT use iframes (AI sites block embedding via X-Frame-Options)
* MUST open real tabs
* MUST work in Firefox-compatible browsers (Zen)

---

## ✨ Nice-to-Have (Optional Enhancements)

* Save preferred mode using browser.storage
* Add tab grouping if available
* Add console logs for debugging
* Add basic error handling

---

## 🧪 Expected Behavior

When triggered:

* A new window opens
* Contains 1–3 tabs
* Each tab loads a different AI assistant
* No UI crashes or permission errors

---

## 🧑‍💻 Deliverables

Generate:

1. Complete manifest.json
2. Complete background.js
3. Clean, readable, production-ready code

---

## 🧠 Notes for Copilot

* Use Firefox WebExtension APIs (browser.* not chrome.*)
* Ensure compatibility with Zen Browser
* Keep code minimal but extensible
* Prefer clarity over cleverness

---
