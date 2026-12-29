# Privacy and external services

[Documentation](README.md) · [Browser state](architecture.md)

This describes the application code in this repository. Hosting and external services can process requests under their own policies.

## What stays in this browser

Station searches, route calculations and local directory filtering run in memory. The website does not require an account or ask for GPS permission. Directory distances use the station selected on screen.

Passport saves places, visit stamps and route preferences in local storage under `mitra1`. A second device, another browser or a different site origin has its own collection. If writing fails, changes may last only for the current session. Anyone with access to the same browser profile may see saved trips.

Remove individual saves in the interface. Clearing this site's storage in browser settings removes the whole collection. There is no server backup or recovery flow.

## What leaves the browser

| Action | Data involved |
| --- | --- |
| Load the website | Netlify serves the site and may add its own resources. The support button can request an image from the Buy Me a Coffee CDN. A local fallback is bundled. |
| Open a map, search or source link | The selected external service receives the destination URL. Depending on the action, this can include a station, gate, venue, query or coordinates. |
| Share a route | The native share sheet, clipboard or manual copy prompt receives a link with both stations and the routing preference. Review it before sharing. |
| Use Her | Call links pass a telephone number to a compatible device handler. Copy places the number on the clipboard when available. |

The [hosting configuration](../netlify.toml) disables geolocation, camera and microphone permissions for the site. The [SQL draft](../supabase/README.md) is outside the publish directory.

## Reporting a problem

Use public examples rather than personal travel history. Remove phone numbers, precise home or work locations, personal bookmarks and account details from screenshots. For a suspected vulnerability, follow the [private reporting guidance](../.github/SECURITY.md).
