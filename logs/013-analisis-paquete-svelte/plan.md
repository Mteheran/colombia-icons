# 013 — Análisis: paquete de Svelte

Fecha: 2026-12-23
Origen: [Mteheran/colombia-icons#28](https://github.com/Mteheran/colombia-icons/issues/28), de JuanPabloCano, que ofrece abrir el PR.
Estado: aprobado para implementarlo en este repo, en la rama `feat/paquete-svelte` (desde `origin/main` @ 1625784).

## Conclusión

**Viable y recomendable.** La propuesta del issue encaja con la arquitectura:
`icons/svg/` sigue siendo la única fuente de verdad y Svelte es una salida más
del generador. Requiere un ajuste: usar `@sveltejs/package` **3**, no la última
versión (4).

## Qué se probó

Prototipo fuera del repo, con los 274 íconos aprobados del set base:

| Prueba | Resultado |
|---|---|
| Compatibilidad de los SVG (llaves, `<style>`, `id`, nombres inválidos) | Sin conflictos |
| `svelte-package` 3.0.3 con TypeScript 6.0 | Compila |
| `svelte-check` en el paquete y en una app SvelteKit 2 | 0 errores |
| Prerender en SvelteKit | `size`, `color`, `class`, `aria-label` y `style` llegan al `<svg>` |
| Tree-shaking | 3 íconos importados, 3 en el bundle del cliente |
| Tamaño del paquete | 41,5 kB comprimido, 553 archivos |

No se probó: clics e hidratación en un navegador, SvelteKit 3, ni el build en
Node 22 (se usó Node 25).

## Decisiones propuestas

| Tema | Propuesta | Motivo |
|---|---|---|
| Nombre | `@mteherandev/colombia-icons-svelte` | Igual que React y Angular; libre en npm |
| Svelte | `^5.0.0` | Usa `$props()`; no sirve para Svelte 4 |
| Compilador | `@sveltejs/package@^3.0.3` | La 4 exige Node 24.22+ y CI usa Node 22. Además cambia la salida a `dist/src` y `dist/types` |
| API | `size`, `color` y el resto de atributos SVG | Misma API que React |
| Exports | Índice más `./icons/*` | El segundo permite importar un ícono suelto |
| Alcance | Solo el set base 24×24 | Los íconos grandes y symbols no viajan en ningún paquete |

Componente generado:

```svelte
<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="…" viewBox="0 0 24 24" … width={size} height={size} {...props} style:color>…</svg>
```

`style:color` va aparte de `{...props}` para que un `style` del consumidor no
borre el color.

## Cambios necesarios

1. `packages/svelte/`: `package.json`, `tsconfig.json`, `README.md` y `src/lib/` generado.
2. `scripts/generate/index.js`: `generateSvelte()`.
3. `build-and-test.yml`: build y `svelte-check`. La verificación de
   componentes desactualizados ya cubre todo `packages/`.
4. `publish-npm.yml`: build y publish, al final para no bloquear React y Angular.
5. Skills `actualizar-changelog` y `publicar-version`: sumar el cuarto paquete a la versión sincronizada.
6. `README.md`, `README.es.md` y `CLAUDE.md`: instalación y paso de 3 a 4 paquetes.
7. `apps/site`: `frameworks.ts`, Hero, footer y textos en los 3 idiomas.

Todo se implementa en esta rama; no se espera un PR externo.

## Correcciones incluidas

Existen hoy y son independientes de Svelte, pero se corrigen en la misma rama:

1. **`size` no funciona en `clip`, `clip-vertical` y `lista-tareas`** en React,
   Angular y Blazor. Sus SVG no traen `width`/`height` y el generador solo
   sustituye esos atributos si existen. Corrección: el generador los añade
   cuando faltan, para los cuatro paquetes.
2. **El ejemplo de Angular es incorrecto** en los README y en el sitio:
   muestran `<ci-icon name="condor" />` (y el sitio, `CiIconComponent`), que no
   existe. Corrección: `<ci-colibri />` con `ColibriIcon`.

3. **`Condor` no existe en los paquetes** (encontrado al empezar). Los README lo
   usan como ejemplo, pero el ícono está `rechazado`. Corrección: `Colibri`.

## Riesgos

- **Primer publish:** `NPM_TOKEN` debe poder crear paquetes nuevos en el scope
  `@mteherandev`; si está limitado a los dos actuales, fallará. Sin verificar.
- **Mantenimiento:** un cuarto paquete por versionar y unos 274 archivos
  generados más en el repo.
- **Compilador:** al pasar CI a Node 24.22+ se podrá migrar a la versión 4.
