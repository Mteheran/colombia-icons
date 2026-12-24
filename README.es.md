# Colombia Icons

[![Licencia: MIT](https://img.shields.io/badge/Licencia-MIT-yellow.svg)](./LICENSE)
[![Íconos](https://img.shields.io/badge/%C3%ADconos-274-blue.svg)](#íconos-disponibles)
[![Estado](https://img.shields.io/badge/estado-pre--release-orange.svg)](./CHANGELOG.md)
[![GitHub](https://img.shields.io/badge/GitHub-Mteheran%2Fcolombia--icons-181717?logo=github)](https://github.com/Mteheran/colombia-icons)
[![Sitio web](https://img.shields.io/badge/sitio%20web-colombia--icons-2ea44f)](https://mteheran.github.io/colombia-icons/)
[![NuGet](https://img.shields.io/nuget/v/ColombiaIcons.Blazor?logo=nuget&label=NuGet)](https://www.nuget.org/packages/ColombiaIcons.Blazor)
<!-- ALL-CONTRIBUTORS-BADGE:START - Do not remove or modify this section -->
[![All Contributors](https://img.shields.io/badge/all_contributors-3-orange.svg)](#contribuidores)
<!-- ALL-CONTRIBUTORS-BADGE:END -->

Librería de íconos line-icon (outline) inspirada en Colombia — disponible
para React, Angular, Svelte y Blazor, más un sitio web para explorar y descargar
cada ícono individualmente en SVG o PNG.

Todos los íconos están dibujados sobre una grilla de 24x24 con stroke de
1.5px y `stroke="currentColor"`, así que heredan el color de tu CSS.

**Sitio web:** <https://mteheran.github.io/colombia-icons/> — explora, busca y
descarga cada ícono en SVG o PNG, sin instalar nada.

Read this in other languages: [English](./README.md)

## Paquetes

| Paquete | Framework | Registro |
|---|---|---|
| [`@mteherandev/colombia-icons-react`](./packages/react) | React | [npm](https://www.npmjs.com/package/@mteherandev/colombia-icons-react) |
| [`@mteherandev/colombia-icons-angular`](./packages/angular) | Angular | [npm](https://www.npmjs.com/package/@mteherandev/colombia-icons-angular) |
| [`@mteherandev/colombia-icons-svelte`](./packages/svelte) | Svelte | [npm](https://www.npmjs.com/package/@mteherandev/colombia-icons-svelte) |
| [`ColombiaIcons.Blazor`](./packages/blazor) | Blazor | [NuGet](https://www.nuget.org/packages/ColombiaIcons.Blazor) |

> React y Angular están publicados en npm, y `ColombiaIcons.Blazor` en
> [NuGet.org](https://www.nuget.org/packages/ColombiaIcons.Blazor). El paquete de
> Svelte estará disponible en npm con la próxima versión.

## Instalación

### React

```bash
npm install @mteherandev/colombia-icons-react
```

```tsx
import { Colibri } from '@mteherandev/colombia-icons-react';

function Ejemplo() {
  return <Colibri size={24} color="currentColor" />;
}
```

### Angular

```bash
npm install @mteherandev/colombia-icons-angular
```

```ts
import { Component } from '@angular/core';
import { ColibriIcon } from '@mteherandev/colombia-icons-angular';

@Component({
  selector: 'app-ejemplo',
  standalone: true,
  imports: [ColibriIcon],
  template: `<ci-colibri [size]="24" color="currentColor" />`,
})
export class EjemploComponent {}
```

Cada ícono es su propio componente standalone: clase `<NombrePascal>Icon`,
selector `ci-<nombre-kebab>`.

### Svelte

```bash
npm install @mteherandev/colombia-icons-svelte
```

```svelte
<script>
  import { Colibri } from '@mteherandev/colombia-icons-svelte';
</script>

<Colibri size={24} color="currentColor" />
```

Requiere Svelte 5 o superior; funciona con SvelteKit.

### Blazor

```bash
dotnet add package ColombiaIcons.Blazor
```

Importá el namespace de los íconos una vez en tu `_Imports.razor`:

```razor
@using ColombiaIcons.Blazor.Icons
```

Después usá cualquier componente de ícono:

```razor
<Colibri Size="24" />
<EstrellaLlena Size="48" Color="#FCD116" />
```

Cada componente acepta `Size` (por defecto `"24"`) y `Color` (por defecto
`"currentColor"`); cualquier atributo extra (`class`, `aria-*`, …) se reenvía al
elemento raíz `<svg>`.

## Íconos disponibles

Los íconos se revisan y agregan de a uno — ver [`CLAUDE.md`](./CLAUDE.md)
(sección 11) para el flujo de revisión. Las listas se van llenando a medida
que se aprueban íconos.

Para ver los íconos renderizados, buscarlos y descargarlos en SVG o PNG, usá
el [sitio de la galería](https://mteheran.github.io/colombia-icons/). Los
previews no van embebidos acá porque los
SVG fuente usan `stroke="currentColor"`, que GitHub renderiza en negro
invisible al mostrarlos fuera de una página con estilos.

| Categoría | Aprobados |
|---|---:|
| Naturaleza | 16 |
| Cultura | 13 |
| Gastronomía | 13 |
| Mapas | 7 |
| Urbano | 2 |
| Historia | 3 |
| Deportes | 4 |
| Genéricos | 216 |
| **Total** | **274** |

### Naturaleza (16)

`ceiba`, `palma-de-cera`, `rio`, `selva-amazonica`, `mar-caribe`, `volcan`, `mariposa`, `jaguar`, `cascada`, `arbol-tropical`, `salto-del-tequendama`, `sierra-nevada`, `cocora-valle`, `colibri`, `planta-de-cafe`, `sierra-nevada-santa-marta`

### Cultura (13)

`sombrero-vueltiao`, `mochila-wayuu`, `ruana`, `acordeon-vallenato`, `chiva-bus`, `carnaval-barranquilla`, `mola-kuna`, `feria-de-las-flores`, `tejo`, `guacharaca`, `sombrero-aguadeno`, `guiro`, `mascara-carnaval-barranquilla`

### Gastronomía (13)

`arepa`, `taza-de-tinto`, `grano-de-cafe`, `bandeja-paisa`, `aguardiente`, `empanada`, `arepa-de-choclo`, `sancocho`, `patacon`, `arepa-de-huevo`, `ajiaco`, `arepa-boyacense`, `chicharron`

### Mapas (7)

`silueta-colombia`, `region-caribe`, `region-andina`, `region-pacifica`, `region-orinoquia`, `region-amazonica`, `isla-san-andres`

### Urbano (2)

`bogota-torre`, `medellin-metro`

### Historia (3)

`cartagena-murallas`, `cartagena-iglesia`, `ciudad-perdida`

### Deportes (4)

`ciclismo`, `futbol`, `vuelta-a-colombia`, `natacion`

### Genéricos (216)

`guardar`, `eliminar`, `cancelar`, `cerrar`, `estrella`, `estrella-llena`, `archivo`, `carpeta`, `carpetas`, `carpeta-abierta`, `editar`, `buscar`, `configuracion`, `agregar`, `quitar`, `check`, `alerta`, `informacion`, `candado`, `candado-abierto`, `usuario`, `calendario`, `calendario-evento`, `reloj`, `descargar`, `subir`, `compartir`, `copiar`, `imprimir`, `menu-opciones`, `refrescar`, `lista-tareas`, `clip`, `clip-vertical`, `usuario-agregar`, `usuario-eliminar`, `usuario-check`, `usuario-editar`, `usuario-inactivo`, `monitor`, `monitor-configuracion`, `monitor-editar`, `regalo`, `pergamino`, `camara`, `puntero`, `mundo`, `microfono`, `microfono-estudio`, `cohete`, `maletin`, `bug`, `bug-mariquita`, `campana`, `campana-sonando`, `campana-silenciada`, `corazon`, `ojo`, `ojo-cerrado`, `ubicacion`, `carrito`, `tarjeta`, `enlace`, `reproducir`, `pausa`, `enviar`, `sol`, `luna`, `filtro`, `ordenar`, `enlace-externo`, `cuadricula`, `lista-vista`, `escudo`, `escudo-alerta`, `llave`, `cerrar-sesion`, `iniciar-sesion`, `interrogacion`, `power`, `chevron-derecha`, `chevron-izquierda`, `chevron-arriba`, `chevron-abajo`, `mas-circulo`, `menos-circulo`, `detener`, `grabar`, `aleatorio`, `siguiente`, `anterior`, `adelantar`, `retroceder`, `nube`, `nublado-parcial`, `niebla`, `gota`, `nube-descargar`, `nube-subir`, `etiqueta`, `mapa`, `zoom-mas`, `zoom-menos`, `bolsa-compras`, `terminal`, `flecha-derecha`, `flecha-abajo`, `flecha-izquierda`, `flecha-arriba`, `camara-video`, `telefono`, `wifi`, `hashtag`, `inicio`, `emoji`, `libro`, `imagen`, `enter`, `puzzle`, `verificado`, `menu-hamburguesa`, `correo`, `comentario`, `me-gusta`, `no-me-gusta`, `circle-check`, `square-check`, `marcador`, `musica`, `maximizar`, `maximizar-2-flechas`, `maximizar-4-flechas`, `minimizar`, `bombillo-encendido`, `bombillo-apagado`, `mano`, `volumen`, `volumen-silenciado`, `corneta`, `teclado`, `controles`, `mando`, `dolar`, `dolar-circulo`, `trofeo`, `codigo`, `bandera`, `rayo`, `bateria-horizontal`, `bateria-horizontal-cargada`, `bateria-vertical`, `bateria-vertical-cargada`, `dolar-cuadrado`, `accesibilidad`, `huella`, `idioma`, `qr`, `sincronizar`, `lluvia`, `nieve`, `viento`, `termometro`, `grafico-barras`, `grafico-lineas`, `tendencia-arriba`, `tendencia-abajo`, `grafico-circular`, `grafico-area`, `analitica`, `embudo`, `base-de-datos`, `bases-de-datos`, `servidor`, `papelera-reciclaje`, `calculadora`, `disco`, `laptop`, `tablet`, `auriculares`, `mouse`, `reloj-inteligente`, `altavoz`, `negrita`, `cursiva`, `subrayado`, `tachado`, `alinear-izquierda`, `alinear-centro`, `alinear-derecha`, `alinear-justificado`, `lista-numerada`, `lista-vinetas`, `paleta`, `cuentagotas`, `tijeras`, `pegar`, `resaltador`, `usuarios`, `deshacer`, `rehacer`, `interruptor`, `tabla`, `documento`, `mensajes`, `responder`, `reenviar`, `bandeja-entrada`, `arroba`, `diana`, `cronometro`, `alarma`, `historial`, `reloj-arena`, `fuego`, `fuego-llama`, `brujula`

## Desarrollo

Este repo es un monorepo con npm workspaces. Ver [`CLAUDE.md`](./CLAUDE.md)
para la arquitectura completa y el flujo de contribución.

```bash
npm install
```

## Diseñar íconos

¿Vas a crear un ícono a mano en cualquier herramienta (Figma, Illustrator,
Inkscape…)? Sigue los estándares de diseño para que quede idéntico al resto
del set. Hay tres sets independientes, cada uno con su lienzo, su trazo y su
propósito — y su propia guía:

| Set | Lienzo | Trazo | Para qué es |
|---|---|---|---|
| Base | 24 × 24 | 1.5 px | Íconos de UI — el set que viaja en los paquetes |
| Grande | 48 × 48 | 1.5 px | El mismo lenguaje redibujado para detalle interior |
| Symbols | 64 × 64 | 2 px | Referentes culturales, naturales y territoriales para diapositivas, infografías y piezas gráficas |

- 🇪🇸 [Guía de diseño de íconos (24×24)](./docs/guia-diseno-iconos.es.md) · 🇬🇧 [Icon design guide](./docs/icon-design-guide.md)
- 🇪🇸 [Guía de íconos grandes (48×48)](./docs/guia-diseno-iconos-large.es.md) · 🇬🇧 [Large icon design guide](./docs/large-icon-design-guide.md)
- 🇪🇸 [Guía de diseño de symbols (64×64)](./docs/guia-diseno-symbols.es.md) · 🇬🇧 [Symbol design guide](./docs/symbol-design-guide.md)

## Uso con asistentes de IA (CLAUDE.md / AGENTS.md)

Si tu proyecto usa un asistente de IA (Claude Code, Cursor, Copilot, etc.) y
depende de colombia-icons, agrega una nota corta al `CLAUDE.md` o `AGENTS.md`
de tu proyecto para que el asistente use estos íconos en lugar de meter SVG
crudo o traer otra librería de íconos. Copia el bloque de abajo y deja la
línea del framework que uses:

```markdown
## Íconos — colombia-icons

Este proyecto usa la librería colombia-icons para los íconos de UI. Prefiérela
sobre SVG en línea u otras librerías de íconos.

- React: importa desde `@mteherandev/colombia-icons-react`, ej.
  `import { Colibri } from '@mteherandev/colombia-icons-react'` →
  `<Colibri size={24} color="currentColor" />`.
- Angular: `@mteherandev/colombia-icons-angular`, importa la clase del ícono (ej. `ColibriIcon`)
  y usa su selector: `<ci-colibri [size]="24" />`.
- Svelte: `@mteherandev/colombia-icons-svelte`, ej.
  `<Colibri size={24} color="currentColor" />`.
- Blazor: `ColombiaIcons.Blazor`, ej. `<Colibri Size="24" />`.

Convenciones:
- Los íconos son 24×24, stroke de 1.5px y usan `stroke="currentColor"` — define
  el color con `color` de CSS, no con un fill fijo.
- Los nombres de ícono son `kebab-case` (en español), ej. `sombrero-vueltiao`,
  `usuario-agregar`. Los componentes React/Svelte/Blazor son su forma PascalCase.
- Explora y busca cada nombre de ícono disponible en
  <https://mteheran.github.io/colombia-icons/>. No inventes nombres de íconos —
  si falta alguno, usa el ícono existente más cercano o pregunta.
```

## Contribuidores

Gracias a estas personas maravillosas
([clave de emojis](https://allcontributors.org/docs/en/emoji-key)):

<!-- ALL-CONTRIBUTORS-LIST:START - Do not remove or modify this section -->
<!-- prettier-ignore-start -->
<!-- markdownlint-disable -->
<table>
  <tbody>
    <tr>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/Mteheran"><img src="https://avatars.githubusercontent.com/u/3578356?v=4?s=100" width="100px;" alt="Miguel Teheran"/><br /><sub><b>Miguel Teheran</b></sub></a><br /><a href="https://github.com/Mteheran/colombia-icons/commits?author=Mteheran" title="Code">💻</a> <a href="https://github.com/Mteheran/colombia-icons/commits?author=Mteheran" title="Documentation">📖</a> <a href="#design-Mteheran" title="Design">🎨</a> <a href="#infra-Mteheran" title="Infrastructure (Hosting, Build-Tools, etc)">🚇</a> <a href="#maintenance-Mteheran" title="Maintenance">🚧</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://github.com/anyiorrego"><img src="https://avatars.githubusercontent.com/u/142682665?v=4?s=100" width="100px;" alt="Anyi Orrego"/><br /><sub><b>Anyi Orrego</b></sub></a><br /><a href="#design-anyiorrego" title="Design">🎨</a></td>
      <td align="center" valign="top" width="14.28%"><a href="https://www.linkedin.com/in/alisson-pacheco-giraldo-87733a1b5/"><img src="https://raw.githubusercontent.com/Mteheran/colombia-icons/main/.github/contributors/alisson-pacheco-giraldo.jpg?s=100" width="100px;" alt="Alisson Pacheco Giraldo"/><br /><sub><b>Alisson Pacheco Giraldo</b></sub></a><br /><a href="#design-alisson-pacheco-giraldo" title="Design">🎨</a></td>
    </tr>
  </tbody>
  <tfoot>
    <tr>
      <td align="center" size="13px" colspan="7">
        <img src="https://raw.githubusercontent.com/all-contributors/all-contributors-cli/1b8533af435da9854653492b1327a23a4dbd0a10/assets/logo-small.svg">
          <a href="https://all-contributors.js.org/docs/en/bot/usage">Add your contributions</a>
        </img>
      </td>
    </tr>
  </tfoot>
</table>

<!-- markdownlint-restore -->
<!-- prettier-ignore-end -->

<!-- ALL-CONTRIBUTORS-LIST:END -->

Este proyecto sigue la especificación
[all-contributors](https://github.com/all-contributors/all-contributors).
¡Todo tipo de contribuciones son bienvenidas!

## Licencia

MIT — ver [LICENSE](./LICENSE).
