# Delhi NCR network review

[Documentation](README.md) · [Data maintenance](data.md) · Snapshot reviewed 29 December 2026

MetroMitra is an independent static planner. It has no live operations feed. Review the operator notices and the links below before updating the snapshot. Never connect stations solely because their line colours or place names match.

## Coverage and counting

The [DMRC network page](https://delhimetrorail.com/pages/en/present-network) reports 303 stations including Rapid Metro and Aqua. The [Delhi Planning Department table](https://delhiplanning.delhi.gov.in/sites/default/files/Planning/2026-27/2026-27/vol_i_2026-27_updated.pdf#page=142) gives 271 for DMRC using line counts. Adding Rapid (11) and Aqua (21) gives 303. MetroMitra counts Yamuna Bank once across both Blue branches and groups interchange names, including Sikanderpur. That yields 274 distinct choices. It does not imply 303 separate physical sites.

| Corridor | Count used in line totals | Station order cross-check |
| --- | ---: | --- |
| Red | 29 | [Guide](https://metrodelhi.org/red-line/) |
| Yellow | 37 | [Guide](https://metrodelhi.org/yellow-line/) |
| Blue | 50 + 8 including Yamuna Bank on both | [Guide](https://metrodelhi.org/blue-line/) |
| Green | 24 | [Guide](https://metrodelhi.org/green-line/) |
| Violet | 34 | [Guide](https://metrodelhi.org/violet-line/) |
| Pink | 45 stopping stations | [Guide](https://metrodelhi.org/pink-line/) |
| Magenta | 26 + 7 | [Guide](https://metrodelhi.org/magenta-line/) |
| Grey | 4 | [Guide](https://metrodelhi.org/grey-line/) |
| Airport Express | 7 | [Guide](https://metrodelhi.org/airport-express/) |
| Rapid Metro Gurugram | 11 | [DMRC list](https://backend.delhimetrorail.com/documents/3749/Updated_Policy_for_Hiring_Rapid_Metro_Premises_for_Film_Shooting_1.pdf#page=1), [loop direction](https://metrodelhi.org/rapid-metro-gurugram/) |
| Noida and Greater Noida Aqua | 21 | [NMRC list](https://www.nmrcnoida.com/StationList), [NMRC timetable](https://www.nmrcnoida.com/Passenger-Information/Metro-Rail/Train-Timings) |

Guide links are independent secondary sources. Names and spellings on signage can vary. Former names are search aliases. See [renamings](https://timesofindia.indiatimes.com/city/delhi/govt-renames-britannia-chowk-several-metro-stations/articleshow/131357522.cms).

## Transfer and service rules

- [DMRC's commissioned sections](https://backend.delhimetrorail.com/documents/12024/Project-Status-September-2026.pdf#page=1) and [extension lists](https://backend.delhimetrorail.com/documents/10606/RPFIndoor-L-78-PB-45.pdf#page=46) distinguish Pink and Magenta extensions. Soorghat is excluded from boarding and stop counts because [trains skip it](https://www.hindustantimes.com/cities/delhi-news/no-entry-or-exit-trains-skip-pink-line-station-on-delhis-first-ring-metro-soorghat-101773450639207.html). Shiv Vihar branch travellers change at Maujpur-Babarpur.
- [DMRC on the December 26 trials](https://delhimetrorail.com/pages/en/pressrelease_details/delhi-cm-inaugurates-arpan-kendra-flags-off-metro). No passenger edge between Krishna Park Extension and Deepali Chowk. No proposed or trial-only lines, Namo Bharat or Indian Railways.
- Green models the [DMRC weekday patterns](https://www.linkedin.com/posts/dmrc.com_green-line-services-update-effective-30th-activity-7344990312693420032-aKW2). Train destinations can vary. For the Yellow and Rapid interchange use Sikanderpur. The Rapid loop runs Phase 2, Belvedere Towers, Cyber City, Moulsari Avenue, Phase 3, Phase 2.
- Walking links are distinct from train legs. See the [Noida 51–52 skywalk](https://www.hindustantimes.com/cities/noida-news/noida-sector-51-52-skywalk-boosts-aqua-line-ridership-by-20-101790024084190.html) and [DMRC South Campus–Dhaula Kuan footbridge](https://backend.delhimetrorail.com/documents/20/DMRC-REPORT-2018-2019-English-Web.pdf#page=8). Interchanges do not guarantee indoor passage, a common ticket or step-free access. [Shankar Vihar access restrictions](https://en.wikipedia.org/wiki/Shankar_Vihar_metro_station) apply.
- The [DMRC interchange guide](https://kiosk.delhimetrorail.com/know-about-interchange-stations) identifies Rajiv Chowk Gate 7 for Connaught Place A Block. Other curated exit numbers use the independent references linked next to each gate. Each includes its source. They do not imply current opening status or shortest walking distance. For missing matches, walking directions start at the station.
- The [NMRC places list](https://www.nmrcnoida.com/Passenger-Information/Places-of-Interest) covers selected parks and the Expo Centre. Ved Van Park has two suggested stations. See [guide.mjs](../dist/guide.mjs) for the remaining sources. Entries without a licensed photo use category icons. The discovery list covers 107 places with 82 direct station choices. All 274 stations include a separate local directory and Google Maps searches. Maps results are not stored or used to certify exits.
- Tests validate internal topology and route logic, not actual headways, closures, trip times or fares. For changes, update [network.mjs](../dist/network.mjs), the review date, counts and focused tests together. Verify the source before adding service.

### Mapped exits

The directory compares numbered OpenStreetMap entrances linked by name and proximity to the selected station. It only suggests an exit within 2 km when at least two distinct numbered exits are mapped, the leading gate is at least 35 m closer than the next and is closer than the station centre. The UI marks this as an estimate. The calculation does not model barriers, road crossings, live status, platform access or unmapped gates. Directions are resolved externally by Google Maps. Other places without evidence retain the unconfirmed state.
