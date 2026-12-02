# tab-reaper — LOG

## V1 — 2026-12-02
- MV3 extension for Brave. Pop-up tab (has openerTabId) whose main frame errors within 15s → closed, focus back to opener.
- Fits the WG/AdGuard DNS block: blocked ad link = "This site can't be reached" tab → auto-killed.
- Ignores net::ERR_ABORTED. Typed/bookmarked tabs never touched. Badge = total reaped.
- Install: brave://extensions → Developer mode → Load unpacked → this folder.
