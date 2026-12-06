<p align="center"><img src="public/minto-metal-icon.png" alt="Minto Logo" width="88" /></p>
<h1 align="center">Minto</h1>
<p align="center">An AI workspace for product images and visual content.</p>
<p align="center"><a href="README.md">简体中文</a> · <a href="#quick-start">Quick start</a> · <a href="LICENSE">MIT License</a></p>

![Minto deep-blue metallic workspace](docs/assets/minto-workspace.webp)

Minto is a locally deployable, customizable workspace for product hero images, detail pages, image translation and social content. Its metallic-blue interface uses navy surfaces, steel-blue panels, silver text and ice-blue accents. A silver-blue light mode and mobile layouts are included.

This is a customized distribution built on existing MIT-licensed code. The original copyright and license terms are retained in [LICENSE](LICENSE).

## Workspaces

| Entry | Purpose | Output |
| --- | --- | --- |
| Product assets | Review reference photos, facts, prompts and a style proof | Hero/detail images, ZIP and stitched detail image |
| Image translation | Translate text in product images, singly or in batches | Translated images, original/result comparison and downloads |
| Visual content | Generate images, a title, caption and hashtags from a brief | Draft content, default 3:4 portrait images, 1–8 pages |
| History | Reopen existing creation and translation work | Continue editing, recover unfinished tasks and download results |

Visual content keeps the existing social-image workflow. Adapt content and dimensions before publishing to a target platform. Automatic publishing, video generation and comic production are not included.

## Preview

| Visual content | Appearance |
| --- | --- |
| ![Minto visual content](docs/assets/minto-social.webp) | ![Minto appearance](docs/assets/minto-appearance.webp) |

These screenshots show the current UI in an isolated browser without model credentials. Older examples and acceptance reports in the documentation are archival evidence, not fresh paid-model validation of this edition.

## Quick start

Use **Node.js 24**. Minto desktop installers have not been published; start from source.

```sh
git clone https://github.com/liu-yanling/Minto.git
cd Minto
npm ci
cp .env.example .env
```

Replace the example `APP_SECRET` with your own random long secret, then run:

```sh
npm run prisma:generate
npm run prisma:migrate
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and configure your provider in the user menu → API settings. API keys stay in the current browser; never commit them to source or screenshots.

For web-only development, `npm ci --ignore-scripts` skips the Electron download. Run `npm run prisma:generate` explicitly afterward.

## Providers

Use Ark as a unified service for Doubao Seed 2.1 Lite text/vision/planning through Responses and Seedream 5.0 Flash images, or keep a separate primary text provider and Ark image key. The integration record uses the discovered IDs `doubao-seed-2-1-lite-260915` and `doubao-seedream-5-0-flash-260915`. Your account must activate the model and have sufficient balance; catalog visibility does not prove inference access.

Ark base URL: `https://ark.cn-beijing.volces.com/api/v3`. See [compatibility](docs/provider-compatibility.md) and [Seedream integration](docs/releases/local-seedream.md) for supported parameters and validation limits. Existing compatible protocols remain available. Failed calls never trigger automatic model switching or resubmission.

## Development

Next.js 14, React 18, TypeScript, Prisma/SQLite and Electron build sources.

- `lib/brand.ts`, `public/minto-metal-logo.svg`: name and logo.
- `app/globals.css`, `components/layout/`: theme and application chrome.
- `lib/workspace-copy.ts`: workspace copy.
- `lib/ai/`, `lib/detail-runs/v5/`, `lib/translation/`: providers and workflows.

```sh
npm run lint
npm test
npm run test:detail
```

Automated tests use mocked models and isolated databases. Do not run a production build into the active dev server's `.next` directory. Desktop builds use `npm run dist:mac` / `npm run dist:win`, requiring Electron and platform-native dependencies; this edition's packaged desktop application has not been separately validated.

Local data defaults to `prisma/dev.db` and `storage/`. Uploads, generated files, keys, logs and local runtimes are excluded from this source repository. Local deployment still sends input to your chosen model provider and incurs its API charges. Unknown outcomes require explicit retry authorization; saved results and checkpoints are retained.

## Documentation

[Product and technical guide](docs/reference/product-guide.md) · [UI changes](docs/releases/local-ui-refresh.md) · [V5 workflow](docs/detail-experience/v5-workflow.md) · [V4 recovery](docs/workflow-v4-reliability.md) · [Translation](docs/translation-workflow.md) · [Task queue](docs/global-task-queue.md) · [Billing](docs/api-billing.md) · [Data management](docs/data-management.md) · [Archived examples](docs/examples/README.md) · [Archived walkthrough](docs/screenshots/README.md) · [Contributor guide](AGENTS.md)

## License

[MIT](LICENSE). Preserve the included copyright and permission notice when distributing the source or software. Model services, outputs and third-party assets remain subject to their respective terms.
