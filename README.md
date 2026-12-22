# johndatserakis-dot-com

The codebase for [johndatserakis.com](https://www.johndatserakis.com), designed as an open legal pad: the left page stays put while the projects scroll on the right.

Built using React, TypeScript, Vite, and SCSS modules. The page is prerendered to static HTML at build time.

## Links

- [Live Site](https://www.johndatserakis.com)
- [GitHub](https://github.com/johndatserakis/johndatserakis-dot-com)

## Development

Requires Node 22.13 or newer and [pnpm](https://pnpm.io).

```bash
# Install dependencies
pnpm install

# Watch changes during local development
pnpm dev

# Check types, lint, and tests
pnpm typecheck && pnpm lint && pnpm test

# Build for production, then preview the build
pnpm build
pnpm preview
```

## Where things are

- `src/data/projects.ts`: the list of projects. Each one picks a margin drawing from `src/components/Doodle/Doodle.tsx`.
- `src/components/Profile`: the left page.
- `src/components/Projects`: the right page.
- `src/styles/tokens.scss`: colors, fonts, and spacing as CSS variables.
- `scripts/prerender.js`: writes the rendered page into `dist/index.html` after the build.

## Environment variables

Both are optional and only used in production builds.

| Variable                   | Purpose                         |
| -------------------------- | ------------------------------- |
| `VITE_PUBLIC_GOOGLE_ANALYTICS_ID` | Google Analytics measurement ID |
| `VITE_PUBLIC_LOGROCKET_ID`        | LogRocket app ID                |

## Other

Go ahead and fork the project! Submit an issue if needed. Have fun!

There may be something hidden for fans of Orwell.

## License

The code is [MIT](http://opensource.org/licenses/MIT). The fonts in `src/assets/fonts` are covered by the license files next to them.
