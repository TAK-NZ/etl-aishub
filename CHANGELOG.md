# CHANGELOG

## Emoji Cheatsheet
- :pencil2: doc updates
- :bug: when fixing a bug
- :rocket: when making general improvements
- :white_check_mark: when adding tests
- :arrow_up: when upgrading dependencies
- :tada: when adding new features

## Version History
### v1.2.3
:tada: **Added**
- Icon picker for the `icon` of each `VESSEL_OVERRIDES` entry. CloudTAK shows an icon picker for it (`@widget: icon`), which stores `<iconset uid>/<folder>/<name>`. The value is passed on as it is, and existing `<iconset uid>:<folder>/<name>.png` values keep working
:white_check_mark: **Tests**
- Test that `VESSEL_OVERRIDES[].icon` carries the icon picker hint (`test/basic.test.ts`)
:arrow_up: **Dependencies**
- `@tak-ps/node-cot` stays on 14.69.0, the latest release. It comes in through `@tak-ps/etl` 11.6.0, which is the latest release and resolves to it. All other dependencies were already on their latest release. `typescript` stays on 6.0.3, as `typescript-eslint` requires below 6.1.0. `npm audit` reports 0 vulnerabilities
:rocket: **Changed**
- Align the Lambda base image (`public.ecr.aws/lambda/nodejs:26`) and the Node.js version of the GitHub Actions workflows (26) with the other ETLs
- :pencil2: Update the licence notice in the README

### v1.2.2
:bug: **Fixed**
- Leave `course` and `speed` out when a vessel does not report them (no value, COG 360 or SOG 102.3). Both were sent as 0. Newer versions of `@tak-ps/node-cot` in CloudTAK write a 0 to the CoT, so those vessels would have shown as stopped and heading north
:arrow_up: **Dependencies**
- Update dependencies: `@tak-ps/etl` 11.6.0, `eslint` 10.17.0, `typescript-eslint` 8.79.0 and `tsx` 4.23.18. `npm audit` reports 0 vulnerabilities
### v1.2.1
:bug: **Fixed**
- Submit features with the `default` Output schema, so CloudTAK styles them with the layer's Field Mappings instead of the legacy Styles. Without a `schema`, `@tak-ps/etl` posts to the legacy `/layer/<id>/cot` endpoint, which only applies the layer's Styles and ignores its Mappings. The task publishes a single unnamed Output schema, which `@tak-ps/etl` exposes as `default`. Includes the empty submissions sent when there are no vessels or the request fails

:rocket: **Changed**
- **Action required:** a layer that styled this ETL with the legacy Styles needs equivalent Mappings (schema `default`, destination `CoreFeature`) before it upgrades, including a default Mapping with a null query. Features without a matching Mapping are still delivered as CoT, but unstyled

:white_check_mark: **Tests**
- Test that the task publishes the submitted schema (`test/schema.test.ts`)

:arrow_up: **Dependencies**
- Update dependencies: `@tak-ps/etl` 11.4.1, `eslint` 10.16.0, `typescript-eslint` 8.75.0, and raise the ranges in `package.json` to match. `npm audit` reports 0 vulnerabilities, so the `npm audit --production` CI step passes. `typescript` stays on 6.0.3, as `typescript-eslint` requires below 6.1.0
### v1.2.0
:tada: **Added**
- `MAX_VESSEL_AGE_MINUTES` setting, default 60. It is sent to the API as `maxage` so only vessels updated within that time are returned. The TAK-NZ ais-proxy supports it and caps it at its own vessel retention, which is now 60 minutes by default; AISHub and other APIs ignore it
- SENTINEL (MMSI 512003161) added to `NZ-PubSafety-Vessels.csv` as a harbor master vessel

:rocket: **Changed**
- The default `API_URL` is now `https://data.aishub.net/ws.php` instead of `http://`

### v1.1.1
- Update `@tak-ps/etl` to `^11.4.0`. CloudTAK v14 requires ETLs to be on ETL-Base v11 or higher. v11 publishes Output schemas as named schemas, so this task needed no change for that, and the release also works with CloudTAK v13
- Update the other dependencies within their existing ranges, which clears the `npm audit --production` findings that the deploy workflow checks
### v1.1.0

:tada: **Added**
- `capabilities.json` manifest describing task permissions and invocation modes, validated against `@tak-ps/etl`'s `StaticCapabilitiesSchema`
- Basic test suite using Node's built-in `node:test` via `tsx`

:rocket: **Changed**
- CI now builds and pushes the Docker image with `docker buildx build`, embedding `capabilities.json` as the `com.cloudtak.capabilities` OCI annotation so CloudTAK can read it directly from ECR
- Switched to `Task.init()` in the local-dev and Lambda handler entry points
- Bumped Node.js to 24 in CI (`lint.yml`, `etl-deploy.yml`) and added `engines.node >= 24` to `package.json`, matching the Dockerfile's `nodejs:24` base image
- CoT features now set an explicit 60 second `stale` timeout instead of relying on `@tak-ps/node-cot`'s 20 second default, so vessels don't flicker stale between polls
- Pin the workflow runners to `ubuntu-24.04` instead of `ubuntu-latest`, so the `ubuntu-latest` migration to Ubuntu 26 (starting October 19, 2026) does not change the build environment unannounced
- Add a .dockerignore so .git, .github, node_modules, dist, test, docs, .agents, .env*, and markdown files are kept out of the image build context

:arrow_up: **Dependencies**
- Updated dependencies via `npm update`, resolving all `npm audit` findings (8 vulnerabilities to 0)
- Update GitHub Actions to releases that run on Node.js 24, clearing the Node.js 20 deprecation warnings: `actions/checkout` v7, `actions/setup-node` v7, `aws-actions/configure-aws-credentials` v6 and `docker/setup-buildx-action` v4. `aws-actions/amazon-ecr-login` v2 already runs on Node.js 24. Not yet run in CI on these versions

### v1.0.0

:tada: **Added**
- Initial implementation of AISHub ETL
- Support for AISHub.net REST API
- Ship type classification and CoT mapping
- Configurable bounding box filtering
- Speed filtering capabilities
- Comprehensive vessel information display