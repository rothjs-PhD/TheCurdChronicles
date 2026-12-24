# The Curd Chronicles

*A tale of two cheese enthusiasts.*

An interactive tasting journal and cheese travel atlas, with maps of origin, sensory data, tasting notes, PCA, Jaccard-distance hierarchical clustering, flavor co-occurrence networks, recommendation candidates and pairing exploration.

**[Open The Curd Chronicles](https://rothjs-phd.github.io/TheCurdChronicles/)** · **[Interactive cheese atlas](https://rothjs-phd.github.io/TheCurdChronicles/atlas.html)**

## Project layout

- `index.html` — illustrated landing page
- `atlas.html` — interactive version of the V3 cheese atlas
- `data/tastings.js` — public tasting data as JavaScript
- `assets/` — original atlas artwork

The public dataset retains tasting observations but omits participant identifiers, uploaded-image fields, exact submission times and street-address fields. Producer location pins are approximate recorded localities, not verified facility coordinates. PCA and clustering derive from binary sensory tags; ratings are overlays. Recommendations and flavor associations are exploratory.

Plotly 3.3.1 is loaded from its CDN; geographic boundary data may also require internet access. To run locally, serve the repository root with `python -m http.server 8000` and open `http://localhost:8000`.

## GitHub Pages

Deploy from the `main` branch, root directory, in **Settings → Pages**. The homepage links directly to the full atlas. The local workbook is not committed.
