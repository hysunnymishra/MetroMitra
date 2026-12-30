# Privacy and external services

[Documentation](README.md) · [Browser state](architecture.md)

This describes the application code in this repository. Hosting and external services can process requests under their own policies.

## What stays in this browser

Station searches, route calculations and local directory filtering run in memory. The website does not require an account or ask for GPS permission. Directory distances use the station selected on screen.

Passport saves places, visit stamps and route preferences in local storage under `mitra1`. A second device, another browser or a different site origin has its own collection. If writing fails, changes may last only for the current session. Anyone with access to the same browser profile may see saved trips.

Remove a route directly in Passport. **Clear Passport** asks for confirmation, then removes only the MetroMitra collection. Other tabs receive a storage change event. Browser history, external services and previously shared links are outside this control. If storage is unavailable, use the browser’s site data controls to remove older saves. There is no server backup or recovery flow.

## What leaves the browser

| Action | Data involved |
| --- | --- |
| Load the website | Netlify receives requests for the site and images and supplies a hosting badge. These requests may include IP address, device information and requested file. The support button now uses a bundled image. No request to Buy Me a Coffee is needed to display it. See [Netlify privacy](https://www.netlify.com/privacy/). |
| Open a map, search or source link | The selected external service receives the destination URL. Depending on the action, this can include a station, gate, venue, query or coordinates. |
| Share a route | The native share sheet, clipboard or manual copy prompt receives a link with both stations and the routing preference. Review it before sharing. |
| Use Her | Call links pass a telephone number to a compatible device handler. Copy places the number on the clipboard when available. |

The [hosting configuration](../dist/_headers) disables geolocation, camera and microphone permissions for the site. The [SQL draft](../supabase/README.md) is outside the publish directory.

## Reporting a problem

Use public examples rather than personal travel history. Remove phone numbers, precise home or work locations, personal bookmarks and account details from screenshots. For a suspected vulnerability, follow the [private reporting guidance](../.github/SECURITY.md).


## Operator review for India

The public notice describes the guest application. Review hosting logs, retention, location and third-party access with the host before making privacy promises. Do not collect journey histories for this review. Keep a monitored private channel for sensitive requests. The public GitHub contact route is suitable for requesting contact without disclosing personal details.

- Check the staged commencement of the [Digital Personal Data Protection Act](https://www.meity.gov.in/static/uploads/2025/11/c56ceae6c383460ca69577428d36828b.pdf) and [2025 Rules](https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf) with Indian counsel. Reassess notice, legal basis, children’s data, retention, rights and incident handling before adding accounts, analytics or location processing.
- Establish whether the operator is a covered entity under the [CERT-In directions](https://www.cert-in.org.in/PDF/CERT-In_Directions_70B_28.04.2022.pdf). For covered entities, review the six-hour deadline for specified incidents and the 180-day ICT log requirements, including jurisdiction, with the [CERT-In FAQ](https://www.cert-in.org.in/PDF/FAQs_on_CyberSecurityDirections_May2022.pdf). Confirm the actual hosting arrangement and assign an incident contact. Do not wait for a public issue to be resolved to assess reporting deadlines.
- Review photo licences, directory attribution, source updates and any optional support payment arrangements separately. Code checks alone cannot establish legal compliance.
