# MetroMitra documentation

[Project home](../README.md) · [Live website](https://imetromitra.netlify.app/)

| I want to… | Start here |
| --- | --- |
| Find a station, plan a journey or understand a fare | [Rider guide](rider-guide.md) |
| Understand what stays on my device | [Privacy and external services](privacy.md) |
| Trace a route from user input to rendered results | [Architecture](architecture.md) |
| Check a station, corridor, branch or interchange | [Network review and sources](network.md) |
| Update places, exits, fares or photographs | [Data maintenance](data.md) |
| Reproduce a bug or verify a change | [Test guide](../tests/README.md) |
| Publish, troubleshoot or roll back a release | [Deployment](deployment.md) |
| Propose a correction or code change | [Contributing](../CONTRIBUTING.md) |
| Understand the unused database draft | [Supabase status](../supabase/README.md) |

For a first code change, follow a station name from [search](../dist/search.mjs) through [routing](../dist/core.mjs) to [rendering](../dist/app.mjs). Run `npm test` before and after the change.
