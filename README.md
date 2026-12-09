# findable-ui

## General info

- `src` contains TypeScript source files; `lib` will contain compiled JavaScript, which is what should be imported by
  the external application.
- Import paths used by the external application need to specify the full path starting from the package name,
  in the form `@databiosphere/findable-ui/lib/<path>`, where `<path>` is the path of the file within the `lib`
  folder.

## Upgrading findable-ui

Each major release from 65 on ships an upgrade guide in [`docs/upgrade/`](docs/upgrade/), named after the release: [`docs/upgrade/65.md`](docs/upgrade/65.md) takes an app from findable-ui 64 to 65. From findable-ui 65 on, the guides are also in `node_modules/@databiosphere/findable-ui/docs/upgrade/`. To move up more than one major, follow each guide in order. For earlier majors, see [`CHANGELOG.md`](CHANGELOG.md).

## Supported browsers

findable-ui supports the browsers that
[Baseline widely available](https://web.dev/baseline) covers: the versions of
Chrome, Edge, Firefox and Safari, on desktop and mobile, that support every
feature that has worked in all four for at least 30 months. findable-ui relies only on those features; a
newer one is used only behind a check such as `@supports`, with a fallback.
`package.json` declares this as `"browserslist": ["baseline widely available"]`.
The browser versions move forward as time passes; run `npx browserslist` to
print the current list.

Apps that use findable-ui can keep Next.js's default targets (Chrome, Edge and
Firefox 111, Safari 16.4). Those reach older browsers than Baseline widely
available, so they cover every browser findable-ui supports, but they don't
widen that support: findable-ui may use a feature those older browsers lack.
To check an app's own code against the same target, add the two lint plugins
below with `available: "widely"`. Declaring the same `browserslist` in the
app's `package.json` would also make Next.js compile for those browsers instead
of its defaults, dropping the older ones, so only do that to narrow the app's
support on purpose.

Two lint checks keep findable-ui's code within the target:

- `npm run lint` checks the JavaScript and TypeScript in `src/` and
  `static/*.js` for JavaScript features and browser APIs outside it
  (`eslint-plugin-baseline-js`).
- `npm run lint-css` checks the stylesheets in `static/`
  (`stylelint-plugin-use-baseline`). A newer feature behind `@supports` passes
  when the condition names it; otherwise its line needs a disable comment that
  gives the reason.

Both read Baseline's own data rather than the `browserslist` field, so each
sets `available: "widely"` in its config too. Neither covers the Emotion
styles in `*.styles.ts(x)`, or methods called on an instance such as
`array.toSorted()`, so check those by hand.

## Consumer setup

An app that uses findable-ui (Next.js Pages Router, static export) must wire up MUI's Emotion cache helpers in `_app.tsx` and `_document.tsx`. Without this wiring, the browser will report React hydration warnings on components styled by MUI + Emotion (which is most of findable-ui).

### Terminology note

This setup involves a package called `@mui/material-nextjs` and a helper called `documentGetInitialProps`. The naming uses "SSR" / "document" terminology because the package targets Next.js generally, including deployments that do run a runtime HTTP server. **It still applies to static-export deployments.** All the work described below runs at `next build` time, during the same step that generates the static `.html` files. There is no runtime server involved.

When the docs say "extract styles on the server," read it as "extract styles during the static HTML build step."

### Why this is needed

- findable-ui components are styled with MUI + Emotion (CSS-in-JS).
- Emotion generates `css-XXXXXXX` class names by hashing styles in the order they are first encountered during the React render tree walk.
- Next.js builds the static HTML by running the React tree once during `next build`, then the browser runs the same tree again during hydration. For hydration to succeed, both passes must produce the same class names, or React 19 reports a hydration mismatch.
- The fix: capture Emotion's style cache during the build's HTML generation step and inject the resulting `<style>` tags into the static HTML. The browser then hydrates against the exact class names the build wrote.

### Required packages

Install in the consuming project:

```bash
npm install @mui/material-nextjs @emotion/server
```

- `@mui/material-nextjs` — MUI's official integration package; provides the cache provider and the document-head extractor
- `@emotion/server` — peer dependency of the document helper; used during the build to flush Emotion styles into the HTML

### `_app.tsx`

Wrap the app in `AppCacheProvider`:

```tsx
import { AppCacheProvider } from "@mui/material-nextjs/v16-pagesRouter";
import type { EmotionCache } from "@emotion/react";
import type { AppProps } from "next/app";
import type { JSX } from "react";

type MyAppProps = AppProps & {
  emotionCache?: EmotionCache;
};

function MyApp(props: MyAppProps): JSX.Element {
  const { Component, emotionCache, pageProps } = props;
  return (
    <AppCacheProvider emotionCache={emotionCache}>
      {/* existing theme providers and layout */}
      <Component {...pageProps} />
    </AppCacheProvider>
  );
}

export default MyApp;
```

### `_document.tsx`

Add `DocumentHeadTags` inside `<Head>` and assign `documentGetInitialProps` as the static `getInitialProps`:

```tsx
import {
  documentGetInitialProps,
  DocumentHeadTags,
} from "@mui/material-nextjs/v16-pagesRouter";
import type { DocumentHeadTagsProps } from "@mui/material-nextjs/v16-pagesRouter";
import Document, { Head, Html, Main, NextScript } from "next/document";
import type { DocumentContext } from "next/document";
import type { JSX } from "react";

class MyDocument extends Document<DocumentHeadTagsProps> {
  render(): JSX.Element {
    return (
      <Html>
        <Head>
          <DocumentHeadTags {...this.props} />
          {/* other head content */}
        </Head>
        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}

MyDocument.getInitialProps = async (ctx: DocumentContext) => {
  return await documentGetInitialProps(ctx);
};

export default MyDocument;
```

### Opt out of Turbopack

Next 16 builds with Turbopack by default. Under Turbopack, a Pages Router app can still get different Emotion class names in the static HTML and in the browser, even with this wiring, and React reports a hydration mismatch. Run and build the app with webpack:

```jsonc
// package.json
"scripts": {
  "dev": "next dev --webpack",
  "build": "next build --webpack"
}
```

Next.js closed [vercel/next.js#82607](https://github.com/vercel/next.js/issues/82607) as a duplicate of [vercel/next.js#95834](https://github.com/vercel/next.js/issues/95834), which tracks this bug. As of 2026-12-09, #95834 is open, and an open pull request, [vercel/next.js#95862](https://github.com/vercel/next.js/pull/95862), proposes a fix. An app can drop `--webpack` once a Next.js release includes that fix.

## Development setup

Install gitleaks 8.20.0 or newer, which the pre-commit hook requires: `brew install gitleaks` (other platforms: see the [gitleaks install instructions](https://github.com/gitleaks/gitleaks#installing)).

## Test coverage

- `npm run test:coverage` runs the Jest tests with coverage, writes the report
  to `coverage/`, and fails when the overall line or branch coverage is below
  the floors in `jest.config.js`.
- `npm run test:diff-coverage` then checks the lines the branch changes against
  `origin/main` (set `BASE=<branch>` to compare with another branch), and fails
  when under 80% of them are covered. CI runs both on every pull request.

`test:diff-coverage` needs [uv](https://docs.astral.sh/uv/getting-started/installation/)
(for example `brew install uv`). It runs the diff-cover version pinned in
`pyproject.toml` and `uv.lock`.

## Developing findable-ui alongside a consuming app

Use `scripts/link.sh` to build and install a local copy of findable-ui
into a consuming project (e.g. ncpi-dataset-catalog, data-browser):

1. Clone this repository into the same parent folder as the consuming app.
2. Set `node` version to `22.13.0`.
3. Run `npm install` in both repositories.
4. From the consuming project directory:

   ```bash
   ../findable-ui/scripts/link.sh
   ```

   This compiles TypeScript, packs the output, installs it into
   `node_modules`, clears the Next.js cache, and starts the dev server.

5. To iterate: Ctrl+C the dev server, make changes in findable-ui, and
   hit up-arrow to re-run the script.

6. To restore the published version:

   ```bash
   ../findable-ui/scripts/unlink.sh
   ```

Consuming projects can optionally add thin wrappers in their `package.json` scripts:

```json
{
  "scripts": {
    "link-findable": "../findable-ui/scripts/link.sh",
    "unlink-findable": "../findable-ui/scripts/unlink.sh"
  }
}
```
