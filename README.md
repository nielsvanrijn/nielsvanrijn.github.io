# nielsvanrijn.github.io

My home page: the effects and components from [ui-vue](https://github.com/nielsvanrijn/ui-vue) running live, two games and the lock screens.

```sh
pnpm install
pnpm dev
pnpm ui      # copies the components again from the last commit of ../ui-vue
pnpm games   # rebuilds both games from ../power-operator and ../elemental-td into public/
pnpm build   # the whole site in dist/
```

The source is on `development`. GitHub Pages serves `master`, which holds only what `pnpm build` puts in `dist/`.

- `src/App.vue`: the page
- `src/scenes`: one small scene per effect; `play()` sets it off
- `src/components/LiveStage.vue`: mounts a preview when it comes near and lets it go again
- `src/rounds.ts`: gives the previews in view their turn, one at a time
- `src/ui-vue`: copies of the components with their licences; listed in `scripts/ui.mjs`
- `src/style.css`: Tailwind with the token names of Nuxt UI
- `public/media`: recordings of the games and lock screens
- `public/snippets`, `public/desktop`: two pages of the 2018 site, kept at their old addresses

The agentui and libraries.dev components are unofficial Vue versions of [affectUI](https://www.affectui.com) by Florian Höller and [Libraries.dev](https://github.com/Jakubantalik/Libraries.dev) by Jakub Antalik, both MIT.
