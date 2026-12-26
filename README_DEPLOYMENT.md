# ALSKwela A&E 2027 – Elementary LS1 Filipino

Bank 1.0.3 updates LS1F-ELEM-039. New attempts use the approved curriculum alignment. Saved attempts retain their original questions and scoring. Original authoring statistics describe the source draft. See bank/manifest.json for the current version and checksum.

Bank 1.1.0 adds approved Set D (LS1F-ELEM-091 through LS1F-ELEM-120). Its 30 items cover all 17 competencies with 8 illustrations. Sets A–C and saved trials are preserved. The offline installer checks Set D before activation.

## Illustrated reviewer v4.2.0

Existing users can reopen the installed reviewer online or refresh its home screen once. Look for **Reviewer sa Filipino v4.2.0** and the offline confirmation. Keep the same browser and site data to preserve saved practice. If an older screen persists, open [the update checker](./verify-update-v3.html) online, select **Check and activate**, then open the reviewer.

This release checks for app updates on launch and reconnect. Use **Tingnan ang mga update** on the home screen to check manually. If **Buksan muli ang reviewer** appears, select it to open the installed update. During a quiz, finish or use **I-save at lumabas** first. The separate question-bank button checks for additional sets.

For future app releases, use a fresh cache name in sw.js and keep VERSION, the index.html appVersion and display labels, the version header in bank/stimulus-figures.js, report-v3-check.json and verify-update-v3.html in sync. The worker checks both the page and illustration versions before replacing the offline copy. Test an upgrade with saved progress and reopen offline before rollout.

## Release files
- `bank/` including the Set D file, `verify-update-v3.html`, `report-v3-check.json`
- `index.html`: 120-question mobile-first reviewer (no external libraries)
- `sw.js`: offline-first service worker with dedicated Elementary LS1 Filipino cache
- `manifest.webmanifest`: installed name = **Elementary ALS A&E Reviewer LS 1 - Filipino**
- `icon-192.png`, `icon-512.png`, `.nojekyll`

## Publish using GitHub Pages
1. Create a NEW GitHub repository, suggested: `alskwela-ls1-filipino-reviewer-elementary`.
2. Extract this ZIP. Upload **the individual files inside**, not the ZIP itself, directly to repository root.
3. Go to **Settings → Pages**; deploy from branch `main` and folder `/(root)`.
4. After GitHub publishes HTTPS website, open the link directly in Chrome on Android.
5. Wait until the page confirms offline files have been saved.
6. From Chrome menu install/Add to Home Screen; if only 'Create shortcut' is available, still test it offline.
7. Turn on airplane mode. Reopen through Home Screen icon, answer a question and download a PDF report.
8. Paste the HTTPS URL in ALSKwela Glide card using **Open Link** (not embed) action.

## Distinct Elementary identity
Installed full name: **Elementary ALS A&E Reviewer LS 1 - Filipino**
Home Screen short name: **Elem A&E LS1 Filipino**
Progress key: `alskwela_elem_ls1f_progress_v1`
Cache: `alskwela-ae2027-elem-ls1filipino-v1-20261116`

## Notes for teachers
- Questions are independently written practice items mapped to the uploaded 2026 Elementary ALS LS1 Filipino CG.
- 3 sets × 30 questions; balanced random draws contain 9 Easy, 15 Moderate, 6 Challenging and all 17 competencies.
- Professional encouraging Filipino/Taglish feedback appears after answering.
- Export learner responses as PDF directly, or use **Print / Save as PDF** for better preservation of any non-ASCII Filipino characters.
- PDF data and local progress are stored on the learner's own device. No server sync.
- Review answer keys, reading suitability, fairness and explanations before deployment; pilot with learners.
