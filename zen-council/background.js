const AI_URLS = [
  "https://chat.openai.com",
  "https://claude.ai",
  "https://gemini.google.com"
];

let currentMode = 3;
let councilWindowId = null;

function clampMode(mode) {
  return Math.max(1, Math.min(3, Number(mode) || 3));
}

async function closePreviousCouncilWindow() {
  if (typeof councilWindowId !== "number") return;

  try {
    await browser.windows.remove(councilWindowId);
  } catch {
    // Window may already be closed.
  }

  councilWindowId = null;
}

async function openCouncil(mode = 3) {
  const safeMode = clampMode(mode);
  const urls = AI_URLS.slice(0, safeMode);

  try {
    await closePreviousCouncilWindow();

    const createdWindow = await browser.windows.create({
      url: "about:blank",
      type: "normal",
      focused: true
    });

    if (typeof createdWindow.id !== "number") {
      throw new Error("Could not create council window.");
    }

    councilWindowId = createdWindow.id;

    const existingTabs = await browser.tabs.query({ windowId: councilWindowId });

    if (!existingTabs.length || typeof existingTabs[0].id !== "number") {
      throw new Error("Could not access council window tabs.");
    }

    const keeperTabId = existingTabs[0].id;
    const tabsToRemove = existingTabs
      .slice(1)
      .map((tab) => tab.id)
      .filter((id) => typeof id === "number");

    if (tabsToRemove.length) {
      await browser.tabs.remove(tabsToRemove);
    }

    await browser.tabs.update(keeperTabId, {
      url: urls[0],
      active: true
    });

    for (let i = 1; i < urls.length; i += 1) {
      await browser.tabs.create({
        windowId: councilWindowId,
        url: urls[i],
        active: false
      });
    }
  } catch (error) {
    console.error("Failed to open Council window:", error);
  }
}

browser.browserAction.onClicked.addListener(() => {
  openCouncil(currentMode);
});

browser.commands.onCommand.addListener((command) => {
  if (command === "open-council") openCouncil(currentMode);
  if (command === "open-council-1") openCouncil(1);
  if (command === "open-council-2") openCouncil(2);
  if (command === "open-council-3") openCouncil(3);
});