# kslip.dev

Website and documentation portal for [kslip](https://github.com/kslip-dev/kslip), built with [Astro](https://astro.build) and [Starlight](https://starlight.astro.build) and deployed to Cloudflare Pages.

## Local development

```sh
npm install
npm run sync-docs   # syncs Markdown docs from ../slipway (or KSLIP_REPO_DIR)
npm run dev
```

## Production build

```sh
npm run build
```

Static output is written to `dist/` and deployed to Cloudflare Workers Static Assets (`npx wrangler deploy`) on `https://kslip.dev`.

## License

Licensed under the [Apache License 2.0](LICENSE).
