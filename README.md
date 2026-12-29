# MetroMitra
Run locally with python3 -m http.server 8080 --directory dist and visit http://localhost:8080. Run node test.mjs with Node 20+. No build or API keys.

See [network sources and coverage](NETWORK.md) for the static Delhi NCR graph. Search supports aliases, initials and partial words. The planner minimises either segments or train changes. A segment is a rail stop or an explicit walking transfer. MeetPoint minimises twice the longer segment count plus the imbalance. Discovery sorts 13 Delhi destinations by segments, excluding final walks. Day planning uses a visit count. Images are generated illustrations.

dist/app.mjs renders the site. Saved and visited place IDs stay in localStorage. Guardian is a timer only. Her contains real telephone links to Delhi and India support services. Test link values without placing calls.

Next steps are licensed GTFS ingestion, verified operator fare lookup, and a shared API for web and mobile. No production transport feeds are bundled.

## Preview deployment

This repository contains the browser prototype. Run npm start with Python 3 and Node 20+ installed. No package installation is needed. npm run build tests the checked-in static assets. Netlify should import main using netlify.toml and publish dist. No environment variables are required for preview.

## Optional Supabase foundation

supabase/migrations contains a draft migration for saved places and visit stamps. It is not automatically applied. Before enabling sync, assign permanent place keys independent of array order, test two separate signed-in users plus anonymous access on a disposable project, and add an explicit sign-in and sync flow. Guest data currently stays in local storage. No Supabase credentials are required or included.
