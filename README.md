# Qingyong Liu · Research website

[Homepage](https://thriller1982.github.io/) · [Publications and archives](https://thriller1982.github.io/publications/) · [ORCID](https://orcid.org/0009-0005-9968-512X)

The site lists public research records. Older releases may use the byline thriller1982. The archive category follows ORCID. Downloads and proof code remain with the source repositories and archives.

## Updating the index

1. Check the public DOI, author, first release date, version date and linked files against the archive. Review the mathematical summary and verification scope.
2. Edit `works.json`. Use a stable slug for each work, retain its first release date and update the version DOI when a new release appears. Keep distinct works separate even if their titles overlap.
3. Run `node build.mjs` with Node.js 24. No package installation is required. Serve `dist/` as the root of a local HTTP server to preview the site.
4. Push reviewed source changes to main. The Pages workflow builds the HTML, checks internal links and deploys only the generated site. The JSON, BibTeX, Markdown and sitemap files all come from that build.

The browser needs no JavaScript to read the catalog. Search and the interactive tree are optional enhancements. For the tree, the generator enumerates every independent triple and counts its contribution to each of the three stars.

## Sources

[ORCID works](https://pub.orcid.org/v3.0/0009-0005-9968-512X/works), Zenodo, Figshare and the individual GitHub repositories linked in the entries. Bibliographic metadata and summaries are curated here. Please check each archive for its own license and citation guidance.

The Latin variable fonts Source Serif 4 and Source Sans 3 are locally hosted from Fontsource under the SIL Open Font License. License notices are in [assets/fonts](assets/fonts/).
