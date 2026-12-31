# Version 2

See [UPGRADE-V2.md](UPGRADE-V2.md) for upgrade, PDF/Word slots and comments instructions. Version 2 replaces the original procedure-template pages; the previous README below is retained for initial setup context.

# Surface Science Knowledge Hub

A static, GitHub Pages-ready training and documentation portal for the two instruments Omicron and CREATEC, with one shared Data Analysis section. This is a research-group draft, not an official Queen’s University site.

## Preview
Extract the ZIP and double-click `index.html`. The entire website works offline without installing anything. Keep all directories together.

## Upload to GitHub
1. Create an empty repository at https://github.com/new (suggested name: surface-science-knowledge-hub).
2. Extract the ZIP. Upload the files and folders INSIDE the extracted folder into the root of the repository, not the ZIP itself. You can also use GitHub Desktop or git to preserve the folder tree.
3. Commit the files to the main branch.
4. In Settings > Pages, choose Deploy from a branch, main, /(root), and Save, when available for your account and repository visibility.
5. Open the published Pages link from Settings.

Only publish externally shareable, supervisor-approved material. A public repository and GitHub Pages site are accessible to the public. Review the University's branding and data policies. No official logos or instrument photographs are included.

## Updating procedures
Each instrument has five editable HTML SOP templates in its own procedures folder. The titles are copied to both instruments provisionally; this does not assert that a procedure applies to either instrument. Remove non-applicable pages and corresponding links in the instrument index and assets/catalog.js. There are no actual laboratory instructions in the starter. Replace the placeholder text with verified, laboratory-reviewed material and show author, reviewer and revisions. Add photos or videos only when approved.

Edit HTML in a text editor, e.g. VS Code or GitHub's editor. Add analysis resources in the analysis folders. If you create a page, add a link in the appropriate index page and an entry to assets/catalog.js to make it searchable. All links are repository-relative so GitHub project Pages works.

## Collaboration
Use a group-owned repository if possible; add approved maintainers, review changes through pull requests, document revision history, and hand over ownership before leaving the lab. Avoid treating an unreviewed SOP or troubleshooting note as a substitute for training. Store large videos and raw data in approved storage and link to them instead of committing large files.
