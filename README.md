# Suriya CK — Business Intelligence portfolio

A public-facing portfolio for Power BI development, enterprise administration, SQL and analytics. Microsoft Fabric and Azure case studies will be added after hands-on validation.

## Explore
- [SQL practice](https://github.com/Suriyakumar-ck/sql-for-data-analytics)
- [Manufacturing Intelligence](https://github.com/Suriyakumar-ck/manufacturing-intelligence)
- [LinkedIn](https://www.linkedin.com/in/suriya-ck17/)

The website is a static HTML application; open index.html locally. The interactive lab uses synthetic records and is not an embedded Power BI report.

## Deploy
In Settings → Pages, select Deploy from a branch, main, / (root), and Save. Verify the URL shown by GitHub.

No private study records, employer data or credentials are published. Case studies remain explicitly in progress until validated.

## Update projects

Run node server.cjs and visit http://localhost:3001 (or the printed address) to preview the site locally. The published pages run without a framework, third-party scripts or a package install.

1. Edit projects.json. Duplicate an object to add a project, or delete an object to remove one. Use a unique lowercase slug with letters, digits and hyphens. Keep the two projects you want featured first.
2. Set title, category, status, tools, intro, body and note. The category generates the filter. Set art to factory, query, food, shop or house. Optional url is a repository name on the Suriyakumar-ck account.
3. Run `node build.mjs` in this directory using Node 20 or later. Check index.html and work.html, then commit projects.json, generated.json and all changed, added or removed HTML pages together.

Keep the manufacturing and sql slugs to retain the two interactive examples. Those examples are implemented in build.mjs and site.js. They use synthetic records. To change navigation, biography or contact links, edit build.mjs and rebuild. No credentials or personal records belong in these files.

## Design and accessibility

The illustrated scenes were generated for this portfolio. Project motifs use original SVG artwork. Native transitions honor reduced motion. Anton is bundled under the SIL Open Font License in OFL.txt. Other type uses system fonts. No screenshots, third-party logos, recordings or employer data are included. External GitHub and LinkedIn links open only on request.

