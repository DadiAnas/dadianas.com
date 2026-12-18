# Active task cursor

- Outcome: Publish the latest English and French CV PDFs to the matching site links.
- Owner/priority: Codex; user-requested.
- Impact: replace `public/resume.pdf` and `public/cv-fr.pdf`; retain localized links through profile, desktop menus, Spotlight, Launchpad, Safari, and mobile panels; update cache-busting URLs; deployment publishes `dist` via GitHub Pages.
- Acceptance evidence: both source PDFs copied into the production build, English and French links retain correct labels/targets, build succeeds, deployed URLs return the corresponding PDFs.
- Status: complete; the latest PDFs match supplied files byte-for-byte; build, deployment and Pages publish passed; both live URLs return HTTP 200 with matching sizes (English 165,485 bytes; French 166,653 bytes).
- Next: none.
