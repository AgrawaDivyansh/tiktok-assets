# TikTok autopilot runbook (@divs_ag)

Daily: 1 peerco-free tips post at 10:00 AM PT + 1 peerco post at 4:00 PM PT, scheduled the night before in TikTok Studio.

## Pipeline (all in Divyansh's Chrome via Claude in Chrome)
1. Open a tab at https://www.tiktok.com/robots.txt (no CSP, same origin as TikTok Studio).
2. In it, run: `eval(await (await fetch('https://raw.githubusercontent.com/AgrawaDivyansh/tiktok-assets/main/tools/render.js')).text())` -> defines window.PC.
3. Campus photos: query commons.wikimedia.org API from that tab (`origin=*`, `iiurlwidth=1600`), CC/PD only, credit "Photo: author, license" on slide.
4. His photos: raw.githubusercontent.com/AgrawaDivyansh/tiktok-assets/<sha>/me/ (me-suit, me-glasses, me-mirror, me-blackmirror, peerco-app). Use a commit-SHA URL after pushing (raw CDN caches main ~5 min).
5. `await PC.render('<id>', slides)` -> JPEGs saved to IndexedDB 'pc'/'slides'. Preview by drawing PC.last as <img>s and screenshotting.
6. Studio tab: https://www.tiktok.com/tiktokstudio/upload?tab=photo -> run tools/inject.js with POST_ID -> files land in the uploader.
7. Type title (<=90) + caption + hashtags (type "#tag " one at a time), Add sound (search), Show more -> for peerco posts: Disclose post content + Your brand. Schedule date/time, click Schedule. Verify in Posts list.

## Content rules
See project memory tiktok-content.md + marketing.md. Tips: 5 tips from ONE credible source, surprising + actionable, peerco-free, his photo first + last, varied backgrounds, safe zone. peerco posts: hard-sell but truthful, no percentages, say "I built this" when listed among tools.
