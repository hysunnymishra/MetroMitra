# MetroMitra 

Plan a metro journey across Delhi NCR, choose a meeting point and explore places near a station. MetroMitra runs in the browser without an account, location permission or an API key.

**[Open MetroMitra](https://imetromitra.netlify.app/)** · [Try a cross-network journey](https://imetromitra.netlify.app/#Metro?from=Pari+Chowk&to=Cyber+City&mode=Fewest+segments) · [Documentation](docs/README.md) · [Contribute](CONTRIBUTING.md)

[![MetroMitra Discover page with station and place search over a Delhi Airport Express photograph](docs/images/discover.jpg)](https://imetromitra.netlify.app/)

*Cover photo by [Delhi Metro Rail Corporation, 2020](https://commons.wikimedia.org/wiki/File:Delhi_Metro_Airport_Express.jpg), [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped and darkened for the interface.*

## Start with a journey

Try **Pari Chowk → Cyber City**. Compare the two route preferences, look for the walking transfer between Noida Sectors 51 and 52, then open the destination guide. This example crosses multiple operators and shows why a partial fare needs a separate label.

| Section | What you can do |
| --- | --- |
| Discover | Browse [12 interests](https://imetromitra.netlify.app/#Interests), filter places by station or city and open directions. Captions identify area, station and example photos. |
| Together | Compare trips for two to five people and share an editable meeting link. |
| Metro | Choose fewer segments or fewer train changes, share a route and budget for a group. |
| Plan My Day | Choose stops, a duration and a budget goal. Save or share the resulting itinerary. |
| Passport | Save routes and places, and mark visits in this browser. |
| Her | Copy an assistance number or open a supported calling app. |

## Coverage and limits

MetroMitra offers **274 station choices** and **224 curated places**. The archived snapshot contains 4,390 mapped listings that are never published automatically. Run `node scripts/inventory.mjs` for the review queue. See [review notes](docs/catalogue.md).

- **Routes** use a static graph of Delhi Metro, Rapid Metro Gurugram and the Noida–Greater Noida Aqua Line. Check current operations with the operator.
- **Fares** are estimated automatically for the Aqua Line portion only. Enter other operators’ fares to complete the total.
- **Nearby** includes up to two rail stops or walking links. A suggested gate can be closed or require a longer walk.

Read the [rider guide](docs/rider-guide.md) for examples and the [network review](docs/network.md) for station counts and sources.

## Run locally

Use Node.js 22 with npm and Python 3. The project has no npm package dependencies. Run these commands in a terminal.

```sh
git clone https://github.com/hysunnymishra/MetroMitra.git
cd MetroMitra
npm start
```

Open [localhost:8080](http://127.0.0.1:8080/). The server binds to the loopback interface. Use another terminal in the repository root for checks.

| Command | Result |
| --- | --- |
| `npm test` | Checks routes, data, interface behavior, assets and documentation. |
| `npm run build` | Runs the tests and writes the public support link into the tracked HTML. |
| `npm run test:docs` | Checks local Markdown links, the README counts and the preview asset. |

## Repository map

| Path | Responsibility |
| --- | --- |
| [dist/](dist/) | Browser source, published datasets, styles and photographs. These files are tracked. |
| [scripts/](scripts/) | Build-time configuration of the support link. |
| [tests/](tests/README.md) | Automated checks and manual browser test cases. |
| [docs/](docs/README.md) | Rider guide, internals, data maintenance, privacy and release instructions. |
| [supabase/](supabase/README.md) | Inactive SQL draft kept for reference. The website runs independently. |
| [netlify.toml](netlify.toml) | Build command, publish directory and response headers. |

## Data and credits

The local directory includes © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright), available under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). [Download the directory](dist/directory.mjs). Photographs carry individual credits and licences in the [photo catalogue](dist/photos.mjs). See [data maintenance](docs/data.md) for provenance and update procedures.

[Report a problem](https://github.com/hysunnymishra/MetroMitra/issues) · [Buy Sunny a Coffee](https://www.buymeacoffee.com/imsunnymishra) 
Cloudflare deployment configuration updated.
