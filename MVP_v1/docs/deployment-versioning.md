# Deployment Versioning

## Source of Truth

- The deployable application version is the `version` field in `MVP_v1/package.json`.
- Every deployable build must emit `MVP_v1/public/version.json`.

## Versioning Rule

- Use semantic versioning.
- Increment `MAJOR` for intentional breaking changes.
- Increment `MINOR` for behavior-preserving architecture milestones and user-visible feature additions.
- Increment `PATCH` for bug fixes, deployment-only fixes, and non-breaking operational changes.

## Build Contract

- `npm run build:public` must generate `public/version.json`.
- `public/version.json` must contain:
  - `name`
  - `version`
  - `generatedAt`
  - `commitSha`
  - `gitRef`
  - `deploymentTarget`

## Deployment Rule

- Do not deploy without updating `package.json` when the release should be distinguishable from the previous deploy.
- Treat every production deploy as a versioned release.
- Keep release notes in commit history until a dedicated changelog is introduced.
