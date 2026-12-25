# The Curd Chronicles

*A tale of two cheese enthusiasts.*

**[Homepage](https://rothjs-phd.github.io/TheCurdChronicles/)** · **[Cheese cabinet](https://rothjs-phd.github.io/TheCurdChronicles/cabinet.html)** · **[World of cheese](https://rothjs-phd.github.io/TheCurdChronicles/world.html)** · **[Our Party Spread](https://rothjs-phd.github.io/TheCurdChronicles/party.html)**

A shared tasting journal and cheese atlas. Each chapter is a separate page:

- `cabinet.html` — searchable tasting cards and CSV export
- `world.html` — origin countries, source-qualified producer pins, and matching cheese cards immediately below the map
- `tasting.html` — rating violins by cheese style and milk; individual tastings appear as small cheese-like holes
- `sensory.html` — PCA, Jaccard-distance average-linkage clustering summary, and flavor pair lift table
- `discovery.html` — prospective cheeses
- `pairings.html` — searchable original pairing notes
- `party.html` — Our Party Spread, a seven-cheese virtual board with purchase links

`data/tastings.js` contains the public tasting dataset, `data/producers.js` contains the producer geography including source and precision notes, and `data/candidates.js` contains prospective cheeses. Shared styling and client-side behavior are in `assets/`. The prior `atlas.html` URL redirects to the corresponding chapter (default: cabinet).

Location markers distinguish sourced site coordinates, sourced or recorded approximate localities, and recorded business locations. Producer identification is not always proof of the exact manufacturing site. The original workbook is not committed. The public tasting dataset omits participant identifiers and private upload/address fields.

Plotly is loaded from its CDN. Serve the repository root locally with `python -m http.server 8000`. GitHub Pages deploys from the main branch root.

Card origin labels include full US state names when known. Creamery names link to a producer/organization site, recorded cheese reference, or sourced producer location; unrecorded or ambiguous makers are not linked. The card color labels use the recorded hex values, with high-contrast outlines on light colors.

Cheese cards show flags for recorded countries and a schematic cheese wedge colored from the original recorded rind/paste hex values. Hatched faces represent missing colors. Display-only note edits remove anonymous attribution placeholders and improve readability while preserving the source tasting dataset and CSV exports.
