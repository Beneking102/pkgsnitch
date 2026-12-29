# Website of pkgsnitch

The page at [pkgsnitch.benedikt-pkr.info](https://pkgsnitch.benedikt-pkr.info): what pkgsnitch does, a recorded run with the demo package, and the results of the weekly watch.

```sh
npm ci
npm run dev
npm test
npm run build
```

`npm run build` writes finished HTML to `dist/`. The page loads nothing from other hosts and sets no cookies.

- `src/data/week.json` holds the weekly results. `node scripts/data.ts <watch.json>` creates it from the output of `pkgsnitch watch --format json`. The workflow [watch.yml](../.github/workflows/watch.yml) does this every Monday and pushes the finished website to the branch `site`.
- `src/data/demo.json` is a real report about the packages in [demo/](../demo/), recorded in the CI. Long host names are shortened.
