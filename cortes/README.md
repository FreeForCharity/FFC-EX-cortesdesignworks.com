# Cortes Design Works static preview

The default build verifies the source asset hashes and copies the Cortes documents, scripts, styles and assets into `out/`. Serve that directory at the origin root or mount it under a subpath with directory indexes enabled. The HTML uses relative resource paths. Evidence stays outside the export.

```sh
pnpm install --frozen-lockfile --ignore-scripts
pnpm run build
pnpm run preview
```

Open [the local preview](http://localhost:3000/). See the [FFC-0001 review handoff](../reports/FFC-0001-pr.md) for coverage, outstanding owner decisions, screenshots, check results and reproduction steps.
