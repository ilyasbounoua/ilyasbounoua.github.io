<div align="center">
  <a href="https://ilyasbounoua.github.io"><img src="docs/images/banner.png" width="640" alt="Ilyas Bounoua, next to a macaw saying: Works on my machine!" /></a>
</div>

<div align="center">

[![Site: live](https://img.shields.io/badge/site-live-1F6FE5?style=for-the-badge&labelColor=1148A8)](https://ilyasbounoua.github.io)
[![Angular 22](https://img.shields.io/badge/Angular-22-1F6FE5?style=for-the-badge&labelColor=1148A8&logo=angular&logoColor=white)](https://angular.dev)
[![Deploy](https://img.shields.io/github/actions/workflow/status/ilyasbounoua/ilyasbounoua.github.io/deploy.yml?branch=main&style=for-the-badge&label=deploy&labelColor=1148A8)](https://github.com/ilyasbounoua/ilyasbounoua.github.io/actions/workflows/deploy.yml)

</div>

My portfolio: one page, in French and English, with a macaw that talks when you click it.

**See it live:** [ilyasbounoua.github.io](https://ilyasbounoua.github.io)

## Screenshots

<div align="center">
  <img src="docs/images/desktop.png" width="95%" alt="Home page on a computer" />
</div>
<div align="center">
  <img src="docs/images/parrot.gif" width="31%" alt="The macaw telling jokes on a phone" />
  <img src="docs/images/mobile-dark.png" width="31%" alt="English version in dark mode" />
  <img src="docs/images/mobile-projects.png" width="31%" alt="Open source section" />
</div>

## Why a remake?

This replaces my first portfolio, a Jekyll site built on the [Academic Pages](https://github.com/academicpages/academicpages.github.io) template.

It was made for researchers, and its Ruby and Liquid code had little to do with what I write every day. So I started again from scratch, in Angular, with one page instead of twenty.

Links to the old pages still work: they redirect to the new one.

## Why a macaw?

It comes from [PEP'S](https://github.com/ilyasbounoua/PEPs), a platform for monitoring macaw behaviour that I built with five other students for the Planète Sauvage zoo.

It knows 13 lines. Keep clicking.

## Features

- French at `/`, English at `/en`
- Light and dark mode: follows the system, with a button to switch
- Prerendered to static HTML, so the text shows without JavaScript
- No cookies, no trackers, no external fonts
- The macaw is a plain SVG, and it works with the keyboard

## Development

Built with [Angular](https://angular.dev) and TypeScript.

```sh
npm install
npm start
```

`npm start` opens the site on http://localhost:4200.

| Command | Use |
|---|---|
| `npm test` | Tests |
| `npm run lint` | Linter |
| `npm run build` | Static site in `dist/` |

All the text, macaw jokes included, is in [`src/app/content.ts`](src/app/content.ts).

Each push to `main` runs the linter, the tests and the build, then deploys to GitHub Pages.

## Credits

- [Familjen Grotesk](https://fonts.google.com/specimen/Familjen+Grotesk) font, SIL Open Font License 1.1
