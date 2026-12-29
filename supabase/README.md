# Supabase draft

**Inactive.** MetroMitra runs without Supabase. No environment variables, account setup or SQL execution are needed to run, test or deploy the website.

The [draft migration](migrations/202612290001_passport.sql) defines a Passport entry keyed by user, place and entry kind. It includes row-level policies for authenticated users. There is no browser client for this schema. Browser bookmarks and route tuples are stored locally.

Keep this folder outside the public site. The migration lives in a conventional migrations directory, so review it before connecting database tooling or applying migrations. The static build never invokes it.

Any future sync design would need a product decision about identity, durable place keys, data removal, access isolation and migration of existing saves. Preserve guest access and test anonymous and cross-user isolation in a disposable environment before considering a rollout.
