# How to publish the SDK to npm

This note is for Nat. You do not need to be a developer to follow it. The only package that will be published is:

**`@nathonanana/learning-powerup-sdk`**

The question engine is already packed inside that SDK, so game makers only need this one package. The MCP server stays in this GitHub repo for Cursor and is not published to npm.

Do **not** ask an AI agent to publish. Publishing needs your npm login.

## One-time setup

### 1. Create the npm account

You already created the free npm account `nathonanana`. Sign in at [https://www.npmjs.com](https://www.npmjs.com).

Scoped packages such as `@nathonanana/...` can be published from that username. You do not need a paid plan for a public package.

### 2. First publish from your computer

npm usually needs the package to exist once before GitHub can publish later versions automatically.

On your computer:

1. Install [Node.js](https://nodejs.org) if it is not already installed.
2. Open a terminal in this project folder.
3. Sign in:

```bash
npm login
```

Use the `nathonanana` account.

4. Build and publish the SDK:

```bash
pnpm install
pnpm --filter @learning-powerup/engine build
pnpm --filter @nathonanana/learning-powerup-sdk build
cd packages/sdk
npm publish --access public
```

5. Check that [https://www.npmjs.com/package/@nathonanana/learning-powerup-sdk](https://www.npmjs.com/package/@nathonanana/learning-powerup-sdk) shows version `0.1.0`.

### 3. Let GitHub publish later versions

After the first publish:

1. Open the package page on npmjs.com.
2. Open **Settings** (or **Trusted publishing**).
3. Add a **GitHub Actions** trusted publisher with:
   - Organization or user: `nathoyina`
   - Repository: `learning-powerup-kit`
   - Workflow filename: `publish.yml`
4. Allow **npm publish**.

This uses a short-lived GitHub login. You do not need to create a long-lived npm token.

## Later releases

When you want a new version:

1. Ask for the version number in `packages/sdk/package.json` to be updated, for example `0.1.1`.
2. Merge that change to `main`.
3. Create a GitHub tag that matches the version, for example `v0.1.1`.
4. GitHub Actions will publish that version.

If the GitHub publish fails, the first-publish steps above still work from your computer after `npm login`.
