# Catalogue review · 30 December 2026

[48 places in Delhi](https://imetromitra.netlify.app/#Delhi) includes 15 additional photographed destinations. The remaining four picks are in Noida and Gurugram.

Run `node scripts/inventory.mjs > inventory.json` to regenerate the row-level review outside the web app. The 4,594 inputs include 107 legacy picks, 52 photographic records, 45 tourism references and 4,390 map features. They overlap. A repeated name flags a review candidate, since different branches can share one name. The city assigned to a station is only a proxy for a raw feature.

The [catalogue](../dist/catalog.mjs) powers Discover, day plans and quests. The imported map snapshot is excluded from search, recommendations and initial page loads. Legacy saves for withheld places remain as IDs in local storage. The four older trip IDs migrate to place IDs 107–110. Never reassign retired IDs.

[Research references](../data/review.json) are keyed by place ID. Each entry lists an identity or neighbourhood source and a coordinate reference. A null second reference disables directions. Pins represent areas and sometimes monuments inside a complex. They require an in-person or Maps review before being treated as pedestrian entrances. In particular, the Okhla reference uses the Uttar Pradesh coordinates. Never substitute sanctuary boundaries for a visitor gate. Current hours, individual businesses, precise walks and gate availability still require review. Delhi Tourism groupings are retained separately for reference.

Before publishing a new pick check its current name, street address, city, visitor access, operating status, photo licence, actual Maps destination and pedestrian route from the suggested station. Record the evidence and review date. Leave questionable businesses outside the catalogue. Run the inventory and build checks again.
