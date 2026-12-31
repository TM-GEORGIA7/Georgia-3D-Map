# Georgia 3D Map | From city towers to village homes

## 🌐 Live Website — [VEO.GE](https://veo.ge)

**🏙️ **[Open the interactive 3D map](https://tm-georgia7.github.io/Georgia-3D-Map/)** · [Batumi](https://tm-georgia7.github.io/Georgia-3D-Map/#16.4/41.652/41.635/-24/58) · [Tbilisi](https://tm-georgia7.github.io/Georgia-3D-Map/#16.4/41.693/44.8015/25/58)

| Batumi · Black Sea waterfront | Tbilisi · Old town and river |
| --- | --- |
| [![Batumi towers rising above low-rise blocks](batumi.png)](https://tm-georgia7.github.io/Georgia-3D-Map/#16.4/41.652/41.635/-24/58) | [![Tbilisi buildings along the river](tbilisi.png)](https://tm-georgia7.github.io/Georgia-3D-Map/#16.4/41.693/44.8015/25/58) |

Select either image to open its camera view. Map data © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright) via [OpenFreeMap](https://openfreemap.org) and [OpenMapTiles](https://openmaptiles.org).

Explore Georgia’s Real Estate in 3D**

Explore Georgia’s buildings in 3D. Start on the Batumi waterfront, rotate the view to compare towers, then zoom out and follow a road into a village. Our goal is to make a small rural home as easy to explore as a city landmark.

[Georgia 3D Map](https://github.com/TM-GEORGIA7/Georgia-3D-Map) is a standalone open-source project for [VEO](https://veo.ge).

## What you can do today

- **Explore buildings in 3D.** Switch between a flat map and a tilted view. Rotate the camera and use the color scale to compare building heights.
- **Inspect a building.** At zoom level 14 or closer, select a visible 3D building to see its approximate model height in meters. This value can be inferred and may differ from a surveyed height.
- **Jump to Batumi, Tbilisi or Kutaisi.** Choose All Georgia for a country overview. Pan and zoom manually to explore other towns and villages. Small buildings appear where the underlying map includes them. Coverage varies by location.
- **Share a view.** Copy the page URL to preserve the location, zoom, tilt and rotation.
- **Choose a language.** English is the default. Choose ქართული for Georgian. The browser remembers your preference. Place names fall back to English or transliterated labels when Georgian data is missing.

## Why this map matters

A skyline tells only part of the story. We want people to be able to explore how individual buildings fit into their surroundings, from a tower on the Black Sea coast to a cluster of homes along a village road. A small, open viewer makes it easier to check which places are represented and where better data is needed.

## Who can use it

- **Residents and visitors** can explore a neighborhood from different angles and share a view.
- **Architects and real estate professionals** can compare the apparent scale of nearby buildings before a site visit. Use surveyed measurements for design decisions.
- **Researchers and local mappers** can flag missing footprints or questionable height estimates.
- **Developers** can adapt the viewer, add a camera preset or improve the Georgian and English controls.

## How we plan to use Codex

1. **Rendering performance.** Profile dense scenes in Batumi and Tbilisi, then compare frame times before and after changes to 3D rendering.
2. **Geographic data.** Build checks for missing heights, duplicate footprints and invalid coordinates. Flag uncertain records for human review.
3. **Testing and maintenance.** Add browser tests for language switching, building selection, shared camera links and mobile controls. Use Codex to review proposed changes and draft release notes.


## Roadmap | What we want to build next

These are planned improvements. Availability depends on contributions and reliable, openly licensed data.

| Goal | What it would let you do |
| --- | --- |
| Find smaller settlements | Search by village or town name in Georgian or English and fly directly to it. |
| Map more small buildings | See individual houses, workshops and outbuildings as we identify gaps and improve coverage with local contributors. |
| Open a building profile | Read a short description, building type, floor count and construction year where documented. Check sources and distinguish measured heights from estimates. |
| Follow new construction | Explore new residential complexes and distinguish planned buildings from those under construction or completed. |
| Compare neighborhoods | Compare building heights and density across urban and rural areas. |

## Longer-term ideas

After improving village coverage and building profiles, we want to explore optional layers for historic landmarks, roads and public transport. Each layer would need an open data source, attribution and a visible update date.

## Help map a village

Found a missing building or an incorrect height? Open a GitHub issue with the settlement name, coordinates or map URL, and a public source if available. Please leave out residents’ names and private contact details.

## Run

Open index.html in a modern browser with WebGL2 and internet access. No account, API key or build step is required. For local development run python -m http.server 8080 in this folder and visit http://localhost:8080.

## Explore

Drag to pan, scroll to zoom and right-drag to rotate. At zoom 14 or above, click a 3D building to inspect its model height. Taller buildings appear darker. Use the 3D toggle to flatten the view. Copy the URL with its hash to preserve the camera position.

## Data and limitations

MapLibre GL JS 5.24.0 renders the OpenFreeMap Liberty style. Credits: [OpenFreeMap](https://openfreemap.org), [OpenMapTiles](https://openmaptiles.org), [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Keep the map attribution visible. Model heights may be inferred or missing. This viewer does not contain verified property listings, development status, or private VEO data.

## Contribute

Add city centers in map.js as [longitude, latitude] and add both translations in the same order. Check each city, the national overview, the 3D toggle and a building popup before opening a pull request. Include browser and zoom level for rendering issues.

MIT applies to this repository's code. External libraries and map data retain their own licenses.

