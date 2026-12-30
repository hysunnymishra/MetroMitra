# Deployment and recovery

[Documentation](README.md) · [Netlify configuration](../netlify.toml) · [Smoke tests](../tests/README.md)

## Release contract

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Base directory | Repository root |
| Build | `npm run build` |
| Node.js | 22 |
| Publish directory | `dist` |
| Production | [imetromitra.netlify.app](https://imetromitra.netlify.app/) |

The browser source and data already live in the publish directory. **Do not delete `dist/` as a build cleanup step.** The build runs both test suites, then [scripts/build.mjs](../scripts/build.mjs) replaces the marked support link in [index.html](../dist/index.html). It does not compile a bundle, fetch data, run SQL or publish by itself.

## Optional configuration

No secrets are required. `BUY_ME_A_COFFEE_URL` is a public build-time value. When absent it uses the project owner's profile. An explicitly empty value hides the button. The [validator](../dist/support.mjs) accepts an HTTPS Buy Me a Coffee profile URL without a query string or fragment.

The following shell command writes a local build without the button.

```sh
BUY_ME_A_COFFEE_URL='' npm run build
git diff -- dist/index.html
```

Run `npm run build` with the variable unset to restore the default slot. Review the diff before committing. Never put credentials, payment keys or private tokens into the publish directory.

## Release a change

1. Run `npm run build` from the root. Inspect `git status --short` for unexpected generated files.
2. Serve the result with `npm start` and run the [browser checks](../tests/README.md). Check any changed external references separately.
3. Merge the reviewed change into `main`. Check the connected Netlify project's deployment for the same Git commit. Check available hosting credits before triggering additional builds.
4. Open the production URL signed out. Check the home page, one deep link, a local directory entry and the browser console. Inspect telephone targets without placing calls.

## Troubleshooting

| Symptom | First check |
| --- | --- |
| The URL asks for a Netlify login | Verify production visibility and make sure you opened the production URL. |
| The shell loads with no controls | Inspect the first failed module request. Confirm the publish directory, filename case and JavaScript content type. Use HTTP locally. |
| A build fails on the support link | Inspect the public profile URL and the opening and closing coffee markers in the HTML. |
| An updated station or count breaks tests | Inspect the network change and evidence before changing expected values. |
| A trip or bookmark is missing | Check the browser, site origin and storage settings before clearing any data. |
| The public page differs from the repository | Check the deployed commit. Hosting can inject HTML. Compare the changed module or asset directly. |

## Recover from a bad release

Record the failing commit and reproduction steps. If immediate recovery is needed, publish a known-good deploy from the project's deployment history where available. Revert the offending change through a reviewed Git commit so the next build retains the correction. Recheck the signed-out site and the original failure. A hosting rollback does not restore data already cleared from a browser.

## Browser policy checks

The [Netlify header file](../dist/_headers) defines edge rules. The HTML also delivers the content policy and referrer policy directly. Frame ancestor restrictions require an HTTP response header. Check the actual headers on each release. The development server does not emulate them. Check the deployed HTML response and the module content types after publishing. Keep scripts local. The public hosting badge uses a same-origin script and an embedded frame. Its inline script is allowed by a specific hash. If the host changes it, review the updated badge before updating the hash. Do not enable unrestricted inline JavaScript to fix a badge error.

Styles permit inline declarations for line colours, hero images and the host badge. Forms are limited to the Netlify badge destination. MetroMitra has no sign-in or payment forms. External navigation, sharing and telephone links are user initiated. Check the browser console for policy violations and confirm that loading the homepage does not fetch a support banner from another origin.

Keep GitHub and Netlify access limited to maintainers, enable strong multifactor authentication, review deployment access and require change review where available. Keep secrets out of the publish directory. Investigate suspicious releases privately, preserve relevant records and follow the [operator checklist](privacy.md).
