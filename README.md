# MetroMitra
Run locally with python3 -m http.server 8080 --directory dist and visit http://localhost:8080. Run node test.mjs with Node 20+. No build or API keys.

See [network sources and coverage](NETWORK.md) for the static Delhi NCR graph. Search supports aliases, initials and partial words. The planner minimises either segments or train changes. A segment is a rail stop or an explicit walking transfer. MeetPoint minimises twice the longer segment count plus the imbalance. Discovery sorts 107 NCR destinations by segments, excluding final walks. Station and place search share the Discover picker. Google Maps opens an external search for each station and walking directions for each place. Day planning uses a visit count. The gallery and cover use locally hosted photographs. See the photo credits in the footer for the source files and licences.

dist/app.mjs renders the site. Saved and visited place IDs stay in localStorage. Her contains real telephone links to Delhi and India support services. Test link values without placing calls.

Next steps are licensed GTFS ingestion, verified operator fare lookup, and a shared API for web and mobile. No production transport feeds are bundled.

## Preview deployment

This repository contains the browser prototype. Run npm start with Python 3 and Node 20+ installed. No package installation is needed. npm run build tests the checked-in static assets. Netlify should import main using netlify.toml and publish dist. No environment variables are required for preview.

## Optional Supabase foundation

supabase/migrations contains a draft migration for saved places and visit stamps. It is not automatically applied. Before enabling sync, assign permanent place keys independent of array order, test two separate signed-in users plus anonymous access on a disposable project, and add an explicit sign-in and sync flow. Guest data currently stays in local storage. No Supabase credentials are required or included.

## Launch checklist

1. In [Netlify](https://app.netlify.com/) open the existing MetroMitra project if already connected. Otherwise select **Add new project → Import an existing project → GitHub → hysunnymishra/MetroMitra**. Grant access only to this repository if prompted.
2. Choose the Free plan. Use branch `main`, leave the base directory empty, use `npm run build` and publish `dist`. The repository supplies these build settings in netlify.toml. No Supabase keys are needed.
3. Choose an available free site name. Deploy and wait for the production deployment to show Published. Open its HTTPS address on a phone and a laptop while signed out.
4. Test Pari Chowk to Cyber City, check the Sector 51–52 walking transfer, search HUDA, check photo credits, save a place and reload. Test the GitHub link and inspect the Her links without placing calls. Share the address as a public beta only after those checks. There is no live service feed. Automatic fare estimates cover only the Aqua portion using the [NMRC table](https://www.nmrcnoida.com/Passenger-Information/Metro-Rail/Fare-Table) checked 29 December 2026. All other fares require manual input. Saved routes stay in this browser. Sharing includes only stations and route preference.
5. The footer links to [Sunny Kumar Mishra on Buy Me a Coffee](https://buymeacoffee.com/imsunnymishra) by default. No Netlify variable is required. To change the link, set `BUY_ME_A_COFFEE_URL` to a public Buy Me a Coffee profile URL and redeploy. An explicitly empty value hides the button. Never enter payment credentials here.
6. Monitor free credit use in Netlify. See [Netlify import instructions](https://docs.netlify.com/manage/projects/add-new-project/) and [environment variables](https://docs.netlify.com/build/environment-variables/get-started/).

## Photography

Each photograph is hosted locally. The catalogue in dist/photos.mjs records its Commons file page, photographer, year and licence. Compressed copies retain their respective licences. Photo previews may be cropped to fit. These are historical views, not live conditions or endorsements. New places must include a matching, documented photograph or an honest no-photo state. Do not substitute generated images.

## Station directory

The local directory shows up to 6 km by approximate straight-line distance from each selected station. It is independent of the curated station picks. Venue order is geographic and does not imply quality, availability, opening hours or safety. Map coverage varies. Place details include a map, directions and a link for further research. Where the nearest mapped station differs, the user can switch to it. Saved venues use stable OpenStreetMap object IDs. No personal location or account is required.

The open database in [directory.mjs](dist/directory.mjs) is © OpenStreetMap contributors, licensed under [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/). December 2026 extracts from [BBBike New Delhi](https://download.bbbike.org/osm/bbbike/NewDelhi/) and [Geofabrik Northern and Central India](https://download.geofabrik.de/asia/india.html). Named venues use node positions or approximate way centres. Coordinates are for discovery only. The directory combines community tags, filters for obvious non-public and generic listings, and simple duplicate checks. Locations may still be misclassified or duplicated. Keep attribution visible on any reuse.
