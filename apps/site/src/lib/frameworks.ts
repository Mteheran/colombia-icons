import { type ColorKey, colorValue } from './colors'

export type Framework = 'react' | 'angular' | 'svelte' | 'blazor'

export const FRAMEWORKS: { key: Framework; label: string }[] = [
  { key: 'react', label: 'React' },
  { key: 'angular', label: 'Angular' },
  { key: 'svelte', label: 'Svelte' },
  { key: 'blazor', label: 'Blazor' },
]

/** kebab-case id → PascalCase component name (used by React, Svelte and Blazor). */
export function pascalCase(id: string): string {
  return id
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join('')
}

export function installCmd(fw: Framework): string {
  return fw === 'blazor'
    ? 'dotnet add package ColombiaIcons.Blazor'
    : `npm install @mteherandev/colombia-icons-${fw}`
}

/** Generic usage snippet for the hero install card (uses Colibri as example). */
export function usageCode(fw: Framework): string {
  if (fw === 'react') {
    return "import { Colibri } from '@mteherandev/colombia-icons-react';\n\n<Colibri size={24} color=\"currentColor\" />"
  }
  if (fw === 'angular') {
    return "import { ColibriIcon } from '@mteherandev/colombia-icons-angular';\n\n// @Component({ imports: [ColibriIcon] })\n<ci-colibri [size]=\"24\" color=\"currentColor\" />"
  }
  if (fw === 'svelte') {
    return "<script>\n  import { Colibri } from '@mteherandev/colombia-icons-svelte';\n</script>\n\n<Colibri size={24} color=\"currentColor\" />"
  }
  return '@using ColombiaIcons.Blazor.Icons\n\n<Colibri Size="24" />\n<EstrellaLlena Size="48" Color="#FCD116" />'
}

/** Short component reference shown as the modal subtitle / list column. */
export function componentRef(fw: Framework, id: string): string {
  return fw === 'angular' ? `<ci-${id} />` : `<${pascalCase(id)} />`
}

/** Per-icon snippet for the modal, carrying the selected color. */
export function iconSnippet(fw: Framework, id: string, color: ColorKey): string {
  const p = pascalCase(id)
  // Tricolor has no single hex; the component keeps currentColor and the
  // gradient is applied via CSS in the consumer app.
  const colorAttr = color === 'tricolor' ? 'currentColor' : colorValue(color)
  if (fw === 'react') {
    return `import { ${p} } from '@mteherandev/colombia-icons-react';\n\n<${p} size={24} color="${colorAttr}" />`
  }
  if (fw === 'angular') {
    return `import { ${p}Icon } from '@mteherandev/colombia-icons-angular';\n\n// @Component({ imports: [${p}Icon] })\n<ci-${id} [size]="24" color="${colorAttr}" />`
  }
  if (fw === 'svelte') {
    return `<script>\n  import { ${p} } from '@mteherandev/colombia-icons-svelte';\n</script>\n\n<${p} size={24} color="${colorAttr}" />`
  }
  return `<${p} Size="24" Color="${colorAttr}" />`
}

/** Demo tab-bar source shown next to the phone mockup. */
export function demoCode(fw: Framework): string {
  if (fw === 'blazor') {
    return '@using ColombiaIcons.Blazor.Icons\n\n<nav class="tabbar">\n  <Inicio Size="20" Color="#CE1126" />\n  <Buscar Size="20" />\n  <Corazon Size="20" />\n  <Usuario Size="20" />\n</nav>'
  }
  if (fw === 'angular') {
    return "import { InicioIcon, BuscarIcon, CorazonIcon, UsuarioIcon } from '@mteherandev/colombia-icons-angular';\n\n@Component({\n  selector: 'app-tab-bar',\n  standalone: true,\n  imports: [InicioIcon, BuscarIcon, CorazonIcon, UsuarioIcon],\n  template: `\n    <nav class=\"tabbar\">\n      <ci-inicio [size]=\"20\" color=\"#CE1126\" />\n      <ci-buscar [size]=\"20\" />\n      <ci-corazon [size]=\"20\" />\n      <ci-usuario [size]=\"20\" />\n    </nav>\n  `,\n})\nexport class TabBar {}"
  }
  if (fw === 'svelte') {
    return "<script>\n  import { Inicio, Buscar, Corazon, Usuario } from '@mteherandev/colombia-icons-svelte';\n</script>\n\n<nav class=\"tabbar\">\n  <Inicio size={20} color=\"#CE1126\" />\n  <Buscar size={20} />\n  <Corazon size={20} />\n  <Usuario size={20} />\n</nav>"
  }
  return "import { Inicio, Buscar, Corazon, Usuario } from '@mteherandev/colombia-icons-react';\n\nexport const TabBar = () => (\n  <nav className=\"tabbar\">\n    <Inicio size={20} color=\"#CE1126\" />\n    <Buscar size={20} />\n    <Corazon size={20} />\n    <Usuario size={20} />\n  </nav>\n);"
}
