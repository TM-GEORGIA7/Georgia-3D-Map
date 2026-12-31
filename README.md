# Georgia 3D Map | Explore building heights

Explore the skyline of Georgia in 3D. Select a building to inspect its estimated model height, rotate the camera to compare neighboring towers and use the color scale to spot taller structures. A standalone project for [VEO](https://veo.ge). Start in Batumi, switch to Tbilisi or Kutaisi, or zoom out to Georgia. English is the default. Choose ქართული for Georgian. The browser remembers your preference. Place names fall back to English or transliterated labels when Georgian data is missing.

## Run

Open index.html in a modern browser with WebGL2 and internet access. No account, API key or build step is required. For local development run python -m http.server 8080 in this folder and visit http://localhost:8080.

## Explore

Drag to pan, scroll to zoom and right-drag to rotate. At zoom 14 or above, click a 3D building to inspect its model height. Taller buildings appear darker. Use the 3D toggle to flatten the view. Copy the URL with its hash to preserve the camera position.

## Data and limitations

MapLibre GL JS 5.24.0 renders the OpenFreeMap Liberty style. Credits: [OpenFreeMap](https://openfreemap.org), [OpenMapTiles](https://openmaptiles.org), [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Keep the map attribution visible. Model heights may be inferred or missing. This viewer does not contain verified property listings, development status, or private VEO data.

## Contribute

Add city centers in map.js as [longitude, latitude] and add both translations in the same order. Check each city, the national overview, the 3D toggle and a building popup before opening a pull request. Include browser and zoom level for rendering issues.

MIT applies to this repository's code. External libraries and map data retain their own licenses.

