# Data maintenance

[Documentation](README.md) · [Station sources](network.md) · [Test guide](../tests/README.md)

The repository contains snapshots. Running the build does not refresh them. For each change, record the original source URL, what it establishes, the review date, any effective date and the applicable reuse terms. Flag conflicting sources in the review instead of selecting the most convenient result.

## Choose the right dataset

| Change | Edit | Check |
| --- | --- | --- |
| Station, branch or walking transfer | [network.mjs](../dist/network.mjs), [core.mjs](../dist/core.mjs) | Direction, interchange behavior, stop counts and reachability |
| Renamed station or common spelling | [search.mjs](../dist/search.mjs) | Current name, old name, initials and competing matches |
| Fare rules | [fares.mjs](../dist/fares.mjs) and fare copy in [app.mjs](../dist/app.mjs) | Band edges, dates, card discount and partial journeys |
| Curated place or gate | [core.mjs](../dist/core.mjs), [guide.mjs](../dist/guide.mjs), [exits.mjs](../dist/exits.mjs) | Exact station and place pairing, correct locality and evidence |
| Mapped venue or entrance | [directory.mjs](../dist/directory.mjs), [local.mjs](../dist/local.mjs) | Coordinates, duplicates, category, access, source and map link |
| Photograph | [photos.mjs](../dist/photos.mjs), [photos/](../dist/photos/) | Subject, licence, attribution and local file |

## Transit and fares

Use the [network review](network.md) for corridor-specific evidence. A trial run or planned connection does not establish passenger service. When renaming a station, check route links, walking connections, station centres, guide entries, saved route validation and aliases. Search aliases alone do not migrate stored routes.

The [NMRC fare table](https://www.nmrcnoida.com/Passenger-Information/Metro-Rail/Fare-Table) is the reference for the bundled Aqua estimates. The recorded review date is 29 December 2026. The snapshot does not establish a separate effective date or an open licence for operator assets.

- Test both sides of the 1, 2, 6, 9, 16 and 20 stop boundaries.
- Check Sundays and the three configured dates in India time. Confirm the smart card calculation separately.
- Check an Aqua-only journey, a journey with a separate operator and a journey without an Aqua leg. Walking links carry no Aqua stop charge.
- Keep unknown prices unset. Verify any new operator's fare basis before implementing it.

## Curated places and exit evidence

The first 13 curated records live in the route module. Additional entries come from the guide. **Append entries without reordering or reusing existing IDs.** Reordering an array can make an existing Passport bookmark open the wrong place. A removal or merge needs an explicit migration strategy.

For a numbered gate, cite a station-specific landmark or an explicit direction. A gate at the attraction can have the same number as an unrelated station exit. Check which one the source describes. Keep operator evidence separate from independent guidance. Use the unconfirmed state if the evidence is inconclusive.

## Geographic directory

The snapshot combines community map data from [BBBike New Delhi](https://download.bbbike.org/osm/bbbike/NewDelhi/) and Geofabrik's [Northern](https://download.geofabrik.de/asia/india/northern-zone.html) and [Central](https://download.geofabrik.de/asia/india/central-zone.html) India extracts. The original extract files and an automated importer are outside this repository. The checked-in module is the deployable dataset.

| Export | Shape |
| --- | --- |
| `centres` | Canonical station name → latitude and longitude |
| `entrances` | Station name → gate number → latitude, longitude and map object ID |
| `listings` | Rows of `[objectId, category, name, latitude, longitude]` |

An ID prefixed with `n` represents a node and `w` represents a way. A way centre is approximate. The directory uses a local distance approximation, filters to 6 km and sorts by distance. See [mapped exit rules](network.md) before changing the thresholds.

For a refresh, work on a copy. Compare IDs and counts by category, inspect duplicate names and coordinates, exclude private or closed venues where known, and review sparse stations separately. Treat third-party text as untrusted. The UI uses HTML strings, so raw markup and attribute delimiters must never pass directly into rendered values. Preserve the download link and attribution.

The published directory is © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), distributed under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). The directory licence and individual image licences have different scopes.

## Photography

1. Verify the photo actually depicts the destination. Keep the original file page and check its reuse terms.
2. Add an optimised WebP under [dist/photos](../dist/photos/). Use the next unused catalogue index. Index 13 is reserved for the train cover.
3. Record the subject, photographer, year, original Commons filename and licence. The first 13 place photos use numeric positions. Later photos match the place name or a specific object mapping in the app.
4. Verify the thumbnail, dialog, link to the original, licence link and footer catalogue. Check small screens for long credits.
5. Keep the category icon when a suitable photo is unavailable. A search result alone does not establish permission to reuse an image.

## Delhi Tourism metro itinerary

The [Delhi Tourism table](https://www.delhitourism.gov.in/itinerary/metro_itinerary.html) was checked on 30 December 2026. The [itinerary module](../dist/tourism.mjs) preserves 13 station groups and 45 distinct sights. The source repeats Red Fort under Chandni Chowk. Whitespace is normalised and the repeated entry appears once.

Open [Delhi by metro](https://imetromitra.netlify.app/#Tourism) or use Discover and Plan My Day. The route button targets the listed station. Only matched catalogue entries with coordinates get a map link. The table describes access and supplies no distance, gate, opening hours or nearest-station guarantee. MetroMitra keeps its own place guides and saved IDs separate.

When refreshing the table, compare each row against the source. Retain source spellings for search and use network names for routing. Pragati Maidan maps to Supreme Court, Qutab Minar to Qutub Minar and Chattarpur to Chhatarpur. Review the group counts in the planner tests and run `npm run build`.

## Places by station

[Places by station](https://imetromitra.netlify.app/#Getaways) groups photographed picks in Delhi, Noida and Gurugram. The existing URL keeps earlier bookmarks working. The [collection](../dist/getaways.mjs) reuses curated place IDs for Passport saves. Four local [Incredible India](https://www.incredibleindia.gov.in/en/delhi/delhi/80-places-to-visit-near-delhi) records retain their original trip IDs, 6–9. Retired trip keys are ignored and must never be reassigned. The former Gurgaon city entry is replaced by specific venues.

The route button ends at the named station. Allow for [onward travel to Asola Bhatti](https://www.tourmyindia.com/states/delhi/asola-bhatti-wildlife-sanctuary.html). Photo records 41–44 in [photos.mjs](../dist/photos.mjs) link to the originals and licences. The local copies are resized WebP files.

Discover and Plan My Day filter suggestions by station locality. Archived directory rows use their nearest mapped station as a city proxy. This can be imprecise near municipal boundaries. The transit graph and previously saved places are preserved.
