# Active task cursor

- Outcome: Publish the latest English and French CV PDFs, and use canonical `/cv-en.pdf` and `/cv-fr.pdf` links without query strings.
- Owner/priority: Codex; user-requested.
- Impact: replace `public/resume.pdf` and `public/cv-fr.pdf`; retain localized links through profile, desktop menus, Spotlight, Launchpad, Safari, and mobile panels; use the canonical unversioned English URL; deployment publishes `dist` via GitHub Pages.
- Acceptance evidence: both source PDFs copied into the production build, English and French links target `/cv-en.pdf` and `/cv-fr.pdf` respectively, build succeeds, deployed URLs return the correct PDFs.
- Status: complete; the latest PDFs match supplied files byte-for-byte; build, deployment and Pages publish passed; both live URLs return HTTP 200 with matching sizes (English 165,485 bytes; French 166,653 bytes).
- Next: Cloudflare negative cache must expire or be purged for the bare English URL to return 200 at the edge.
