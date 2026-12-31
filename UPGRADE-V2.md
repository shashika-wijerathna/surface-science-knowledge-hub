# Surface Science Knowledge Hub — version 2 upgrade

This ZIP contains the replacement website code for an existing version 1 repository. It does not contain private or unpublished SOP documents. Your existing homepage and original folder structure remain compatible. No GitHub repository creation is required.

## Install the upgrade
1. Back up your existing repository, including any edits you made to HTML or CSS.
2. Extract this ZIP.
3. Copy the extracted files and folders into the local repository root, merging folders and replacing matching website files (not deleting the entire repository). If you customized any of the listed website files, compare and merge your customizations first.
4. In GitHub Desktop, review the changed files, commit to main, and Push origin. If using the GitHub website, use Add file > Upload files and drag the extracted folders together.
5. Wait for GitHub Pages to deploy. Open the site and refresh. Existing Pages settings stay unchanged.

## Update an SOP — no coding
Open the appropriate procedure page. Expand **Update this document** to reveal the exact two file paths. Save your Word document as PDF (in Word: File > Save As or Export > PDF). Copy the PDF and original DOCX into the matching folder using identical filenames as shown on the webpage. Then commit and push. The site automatically detects a PDF and displays it, and detects a Word file and adds its download link. You can replace only the files next time.

Example (only if the document applies to Omicron):
- omicron/procedures/si-wafer-mounting.pdf
- omicron/procedures/si-wafer-mounting.docx

The other four names for both instrument folders are si-wafer-preparation, tip-mounting, tip-transfer-to-shuttle, and refilling. CREATEC uses createc/procedures/ instead of omicron/procedures/. Do not upload a procedure to both instruments unless applicability and review are confirmed.

Troubleshooting, technical notes and shared analysis pages have their own PDF/DOCX slots, listed in each page's Update this document section. The site searches existing document titles; it does not search PDF contents. New pages or new SOP titles require adding a page and catalog entry.

When previewing via double-click index.html, browsers prevent reliable automatic file checks. Once published, or on a local HTTP server, the document viewer automatically detects files. A browser that does not support embedded PDFs can use Open PDF or download instead.

## Comments — one-time setup (optional)
For a public repository, enable Discussions in GitHub repository Settings > General > Features. The site will automatically link to the repository Discussions for normal project github.io URLs. Use GitHub Discussions directly if you prefer not to embed comments.

To display comments on each page:
1. Install Giscus for the desired repository from https://github.com/apps/giscus (review and approve the requested repository access).
2. Go to https://giscus.app/ and enter your public repository owner/name. Choose a category such as Announcements and generate the script configuration.
3. In assets/discussion-config.js, enter the four quoted values from the generated snippet:
   repo = data-repo, repoId = data-repo-id, category = data-category, categoryId = data-category-id.
   Edit the existing values inside the quotes; do not paste the markup or enter credentials.
4. Commit and push. Each page uses a separate stable topic based on its file path. Test with a non-sensitive comment in a test discussion and moderate through GitHub.

Embedded comments require valid repository and category IDs and the Giscus app. They will not work until configured. Sign-in uses GitHub. Comments and posted documents are public in a public repository: never include unpublished results, confidential documents, personal details, or unreviewed safety instructions. This is a research-group draft and not an official university publication.

## Review
Use the Word source as the editable master. Include scope, author, reviewer, revision date and approval status on each procedure. Do not treat the presence of a PDF as approval. The site will not infer safety approval from uploaded files.
