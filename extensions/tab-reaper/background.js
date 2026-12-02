// Tab Reaper V1 — close pop-up tabs whose main frame fails to load within WINDOW_MS of opening.
const WINDOW_MS = 15000;               // only tabs this young are reaped
const IGNORE = new Set(["net::ERR_ABORTED"]); // user stop / download — not a dead ad link

const key = (id) => `t${id}`;

chrome.tabs.onCreated.addListener((tab) => {
  if (tab.openerTabId === undefined) return;   // typed/bookmarked tabs are never reaped
  chrome.storage.session.set({ [key(tab.id)]: { opener: tab.openerTabId, born: Date.now() } });
});

chrome.tabs.onRemoved.addListener((id) => chrome.storage.session.remove(key(id)));

chrome.webNavigation.onErrorOccurred.addListener(async (d) => {
  if (d.frameId !== 0 || IGNORE.has(d.error)) return;
  const rec = (await chrome.storage.session.get(key(d.tabId)))[key(d.tabId)];
  if (!rec || Date.now() - rec.born > WINDOW_MS) return;
  console.log(`reap tab ${d.tabId}: ${d.error} ${d.url}`);
  await chrome.tabs.remove(d.tabId).catch(() => {});
  await chrome.tabs.update(rec.opener, { active: true }).catch(() => {});
  const { count = 0 } = await chrome.storage.local.get("count");
  await chrome.storage.local.set({ count: count + 1 });
  chrome.action.setBadgeText({ text: String(count + 1) });
});

chrome.runtime.onStartup.addListener(async () => {
  const { count = 0 } = await chrome.storage.local.get("count");
  if (count) chrome.action.setBadgeText({ text: String(count) });
});
