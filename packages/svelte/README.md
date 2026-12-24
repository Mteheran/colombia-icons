# @mteherandev/colombia-icons-svelte

Line-icon (outline, minimalist) components for Svelte 5 and SvelteKit, inspired by Colombia — part
of the [colombia-icons](https://github.com/Mteheran/colombia-icons) project.

Every icon is a 24×24 SVG using `stroke="currentColor"`, so it inherits color from CSS and scales
cleanly at any size. The package is tree-shakeable (one component per icon), works with server-side
rendering, and ships TypeScript types.

**Website:** <https://mteheran.github.io/colombia-icons/> — browse, search, and copy every icon name.

## Installation

```bash
npm install @mteherandev/colombia-icons-svelte
```

`svelte >= 5` is a peer dependency. Svelte 4 is not supported.

## Usage

Import any icon by its PascalCase name and use it as a component:

```svelte
<script>
  import { Jaguar, Check, EstrellaLlena } from '@mteherandev/colombia-icons-svelte';
</script>

<Check />
<Jaguar size={32} />
<EstrellaLlena size={48} color="#FCD116" />
```

You can also import a single icon directly:

```svelte
<script>
  import Jaguar from '@mteherandev/colombia-icons-svelte/icons/Jaguar';
</script>
```

### Props

| Prop    | Type               | Default          | Description                                          |
| ------- | ------------------ | ---------------- | ---------------------------------------------------- |
| `size`  | `number \| string` | `24`             | Width and height (px or any CSS unit, e.g. `"2em"`). |
| `color` | `string`           | `"currentColor"` | Stroke/fill color. Defaults to the inherited color.  |

Any other SVG attribute (`class`, `style`, `onclick`, `aria-label`, …) is forwarded to the root
`<svg>`.

### Inheriting color from text

Because icons use `currentColor` by default, they follow the surrounding text color:

```svelte
<span style="color: crimson">
  <Jaguar /> matches the text
</span>
```

## Icons

See the [full list on the website](https://mteheran.github.io/colombia-icons/) or in the
[repository README](https://github.com/Mteheran/colombia-icons#available-icons).

## License

MIT
