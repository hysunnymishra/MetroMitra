# Architecture

[Documentation](README.md) · [Network model](network.md) · [Tests](../tests/README.md)

MetroMitra is a static website. The browser loads native JavaScript modules from the published directory. Route search, directory filtering and fare arithmetic run locally. There is no production database, account service, routing server or public HTTP API in this repository.

```mermaid
flowchart TD
    UI["Browser UI · app.mjs"] --> Search["Station search"]
    UI --> Core["Routing and itineraries"]
    Search --> Network["Network snapshot"]
    Core --> Network
    UI --> Fare["Aqua fare table"]
    UI --> Guide["Places and exits"]
    Guide --> Directory["Local directory"]
    UI --> Store["Browser storage"]
```

## Module boundaries

| Concern | Implementation | Responsibility |
| --- | --- | --- |
| Entry point | [HTML](../dist/index.html), [CSS](../dist/style.css), [app](../dist/app.mjs) | Navigation, event delegation, dialogs, forms and rendering |
| Transit | [network](../dist/network.mjs), [core](../dist/core.mjs) | Ordered service patterns, transfers, route search, meeting points and itineraries |
| Lookup | [search](../dist/search.mjs) | Normalisation, aliases, token prefixes, initials and line matches |
| Places | [guide](../dist/guide.mjs), [local](../dist/local.mjs), [directory](../dist/directory.mjs) | Curated additions, geographic lookup and the published venue snapshot |
| Directions | [exits](../dist/exits.mjs) | Landmark matches, gate evidence and walking URLs |
| Pricing | [fares](../dist/fares.mjs) | Fare bands and reduced-day rules |
| Assets | [photos](../dist/photos.mjs), [support](../dist/support.mjs) | Credits, licence URLs and support-link validation |

## Route computation

`paths(origin, leastChanges)` computes results for all reachable destinations. The search processes the lowest-cost pending state first. It remembers the station **and incoming service** because arriving at the same interchange on different services changes the cost of the next leg.

The result contains a station sequence in `path`, one service or walkway per edge in `legs`, a rail-only `stops` count and a `changes` count. A walk adds one segment. Boarding after a walk can count as a transfer if the journey already included a rail leg.

| Preference | Implemented cost |
| --- | --- |
| Fewest segments | `1000 × segments + changes` |
| Fewest changes | `1000 × changes + segments` |

The multiplier gives the first term priority over realistic tie-break counts on this snapshot. Revisit this assumption before adding much larger networks. The pending array is sorted on each iteration. Profile long searches before changing the queue implementation. Up to 24 origin/preference results are cached in insertion order.

**Worked example.** For Pari Chowk to Cyber City in fewest-segments mode, the current graph returns 45 rail stops, one skywalk and four train changes. The sequence is Aqua → Noida skywalk → Blue → Magenta → Yellow → Rapid Metro. The walk explains why the planner counts 46 segments.

## Ranking and discovery

- `meet(a, b)` ranks candidate stations by `2 × max(A, B) + abs(A − B)`, where A and B are segment counts. It excludes Shankar Vihar as a meeting point.
- `discover()` ranks curated places by route cost. An alternate station can replace the default when it yields a lower cost. The Nearby filter allows up to two segments.
- `itinerary()` greedily chooses the next unvisited matching place. It does not optimise a whole day or model time windows.
- `around()` scans the geographic snapshot and caches up to six station lists. `nearest()` separately compares a venue with the station centres. A directory result can therefore suggest a different station.

## Browser state and links

The hash selects a view. A route link uses `#Metro?from=Pari+Chowk&to=Cyber+City&mode=Fewest+segments`. The application validates both station names and the preference, restores the trip and keeps the validated fragment for reloads. Editing the trip or rejecting an invalid link returns the fragment to `#Metro`. Use **Share route** to generate another full link.

The stored `mitra1` object contains `saved`, `trips` and `visited` arrays plus route tuples of `[from, to, mode]`. Curated IDs are numeric array positions. Directory IDs are strings identifying map objects. Preserve both types and their meanings. The [Passport reader](../dist/passport.mjs) checks place IDs, trip IDs and route tuples against the current catalog before rendering. The [privacy guide](privacy.md) covers storage failures and external requests.
