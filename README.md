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
[Baseline widely available](https://web.dev/baseline) covers: Chrome, Edge,
Firefox and Safari, on desktop and mobile, in the versions that support every
feature that has worked in all four for at least 30 months. `package.json`
declares this as `"browserslist": ["baseline widely available"]`; run
`npx browserslist` to print the current list. findable-ui uses a newer feature
only behind a check such as `@supports`, with a fallback.

Apps can keep Next.js's default targets. Those reach older browsers, so they
cover every browser findable-ui supports, but findable-ui may use a feature the
older ones lack. Copying findable-ui's `browserslist` into an app makes Next.js
compile for it and drop those older browsers, so do that only on purpose.

`npm run lint` (`eslint-plugin-baseline-js`, over `src/` and `static/*.js`) and
`npm run lint-css` (`stylelint-plugin-use-baseline`, over `static/`) keep
findable-ui's code within the target; each sets `available: "widely"` in its
config. A newer CSS feature passes `lint-css` behind an `@supports` that names
it, or with a disable comment that gives the reason. Neither check covers the
Emotion styles in `*.styles.ts(x)`, or methods called on an instance such as
`array.toSorted()`, so check those by hand. An app can add the same two plugins
to check its own code.

## Consumer setup

An app that uses findable-ui (Next.js Pages Router, static export) must wire up MUI's Emotion cache helpers in `_app.tsx` and `_document.tsx`. The wiring collects Emotion's styles while `next build` writes each page's HTML and adds them to the page, so the browser hydrates against the same class names. Without it, React reports hydration mismatches on components styled with MUI and Emotion, which is most of findable-ui. The helpers' names say "SSR" and "document", but they run at build time, so they apply to static export.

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
2. Use the Node version in `.nvmrc`.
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
