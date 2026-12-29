# Testing MetroMitra

[Project home](../README.md) · [Deployment](../docs/deployment.md)

From the repository root, run `npm test`. The tests use Node's built-in assertions and local files. No test database, network connection or package installation is required once the checkout and runtime are available.

## Automated checks

| Command | Scope |
| --- | --- |
| `node tests/planner.mjs` | Routing, search, discovery, rendered views, fares, map data, local files and phone targets |
| `npm run test:docs` | Relative Markdown targets, README coverage figures and the preview image |
| `npm run build` | Both suites followed by support-link substitution |

The [planner suite](planner.mjs) enumerates 274 × 274 origin and destination pairs, including journeys that start and end at the same station. It checks both preferences for each pair. It also verifies allowed edges, directed loop behavior, transfer cases and expected rankings. These checks establish consistency with the bundled network. They cannot confirm today's services, fares, venue status or gate openings.

Rendering tests use a small DOM substitute. Use a real browser to verify layout, keyboard focus, sharing and persistence. The [documentation suite](docs.mjs) resolves local files and directories. External URLs and section anchors require separate review.

## Browser checks

Run `npm start` and open [the local website](http://127.0.0.1:8080/). Use a clean browser profile if testing persistence.

| Flow | Expected result |
| --- | --- |
| Search `HUDA`, then `sec 52` | Millennium City Centre Gurugram and Noida Sector 52 appear first for their respective queries. Arrow keys and Enter select a result. |
| Compare Pari Chowk → Cyber City | The journey includes the Noida skywalk and Sikanderpur. Swap stations and inspect the directed Rapid Metro leg. |
| Price Noida Sector 51 → Pari Chowk | With two travellers on a regular day and no card discount, the one-way estimate is ₹80. |
| Add a non-Aqua train leg | The planner requests the other fare before displaying a complete total. |
| Open a local venue | The listing shows distance, a source and walking directions. A gate estimate is labelled as such. |
| Save a place and a journey | Both appear in Passport after a reload in the same profile and origin. Remove the test saves afterward. |
| Open a shared journey in a fresh tab | The two stations and routing preference are restored. |
| Compare meeting points and plan a day | Both travellers' legs update. Day stops reflect the starting station and interest. |
| Inspect Her | Copy controls and four telephone links are present. Inspect their targets without placing calls. |

Repeat affected flows at phone, tablet and desktop widths. Check the collapsed menu, modal scrolling, legible photo credits, keyboard focus and horizontal overflow. For a missing photograph, verify that the category icon and external photo search are usable.
