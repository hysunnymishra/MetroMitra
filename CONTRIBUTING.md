# Contributing to MetroMitra

The most useful correction is one that a reviewer can reproduce. A station rename, a missing transfer and an incorrect gate each need different evidence.

## Report an issue

Include the affected view, station or place, the steps you followed, what happened and what you expected. For route issues include both stations and the routing preference. For fare issues include the travel day, card setting and operators. For layout issues include the viewport width, browser and a redacted screenshot.

Link the relevant operator notice, station guide or map object for data changes. Include the date you checked it. Keep private trips and personal information out of the report. Follow the [security reporting guide](.github/SECURITY.md) for sensitive findings.

## Make a change

1. Follow the [local setup](README.md) and run `npm test` on the unchanged checkout.
2. Create a branch for one correction or feature. Keep unrelated formatting and dataset changes separate.
3. Find the responsible module in the [architecture guide](docs/architecture.md). Edit tracked browser files in `dist/` directly.
4. Add a focused assertion that catches the original problem. For data or photo changes, follow the [maintenance guide](docs/data.md).
5. Run `npm run build`, inspect `git diff --check`, then exercise the affected flow using the [test guide](tests/README.md).
6. Explain the user-facing change, evidence, checks and remaining limitations in your pull request.

## Review priorities

- Keep all six views usable without sign-in and preserve existing browser saves.
- Test keyboard navigation, narrow layouts, long station names and empty states.
- Distinguish map estimates from published directions. Leave unsupported fares or gates unconfirmed.
- Keep credentials out of client files, screenshots and fixtures. Inspect call links without dialling.
- Update the README and supporting documentation when commands, counts, behavior or data sources change.
