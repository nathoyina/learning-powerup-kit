# How to publish the SDK to npm

This note is for Nat. You do not need to be a developer to follow it. The only package published to npm is:

**`@nathonanana/learning-powerup-sdk`**

The first publish is done. Version `0.1.0` is live at [https://www.npmjs.com/package/@nathonanana/learning-powerup-sdk](https://www.npmjs.com/package/@nathonanana/learning-powerup-sdk).

The question engine is already packed inside that SDK, so game makers only need this one package. The MCP server stays in this GitHub repo for Cursor and is not published to npm.

Do **not** ask an AI agent to publish. Publishing needs your npm login.

## What already happened

1. You created the npm account `nathonanana`.
2. You published `@nathonanana/learning-powerup-sdk` version `0.1.0`.
3. npm used **staged publishing** for that new package. A staged release waits for approval on npmjs.com before everyone can install it. Version `0.1.0` is now approved and live.

Later publishes may also be staged. If a new version does not appear for install right away, open the package on npmjs.com and approve the staged release.

## GitHub trusted publisher

You are setting up the GitHub Actions trusted publisher so later versions can publish without a long-lived npm token.

On the package page at npmjs.com, the trusted publisher should use:

- Organization or user: `nathoyina`
- Repository: `learning-powerup-kit`
- Workflow filename: `publish.yml`
- Allowed action: **publish** (`npm publish`)

This repo already includes that workflow in `.github/workflows/publish.yml`.

## Later releases

When you want a new version:

1. Ask for the version number in `packages/sdk/package.json` to be updated, for example `0.2.0`.
2. Merge that change to `main`.
3. Create a GitHub tag that matches the version, for example `v0.2.0`.
4. GitHub Actions will publish that version, if the trusted publisher is set up.
5. If npm stages the release, approve it on npmjs.com.

Do not ask a coding agent to publish. Tag the release yourself after the version change is on `main`.

If the GitHub publish is not ready yet, you can still publish from your computer after `npm login`:

```bash
pnpm install
pnpm --filter @learning-powerup/engine build
pnpm --filter @nathonanana/learning-powerup-sdk build
cd packages/sdk
npm publish --access public
```
