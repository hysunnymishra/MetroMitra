# MetroMitra
Run locally with python3 -m http.server 8080 --directory dist and visit http://localhost:8080. Run node test.mjs with Node 20+. No build or API keys.

dist/core.mjs contains an illustrative hand-authored subset of five lines, places and graph algorithms. Routes use line-aware shortest paths. MeetPoint minimises twice the longer ride plus the imbalance. Nearby means at most two rail stops to the suggested guide station. Itinerary budgets one hour per visit including local travel. Images are generated illustrations. Do not use this sample as an operational journey source.

dist/app.mjs renders the site. Saved and visited place IDs stay in localStorage. Guardian is a timer only. Her contains real telephone links to Delhi and India support services. Test link values without placing calls.

Next steps are licensed GTFS ingestion, verified operator fare lookup, and a shared API for web and mobile. No production transport feeds are bundled.

## Preview deployment

This repository contains the browser prototype. Run npm start with Python 3 and Node 20+ installed. No package installation is needed. npm run build tests the checked-in static assets. Netlify should import main using netlify.toml and publish dist. No environment variables are required for preview.

## Optional Supabase foundation

supabase/migrations contains a draft migration for saved places and visit stamps. It is not automatically applied. Before enabling sync, assign permanent place keys independent of array order, test two separate signed-in users plus anonymous access on a disposable project, and add an explicit sign-in and sync flow. Guest data currently stays in local storage. No Supabase credentials are required or included.
