# 013 — Resultado: paquete de Svelte

Fecha: 2026-12-23
Rama: `feat/paquete-svelte` (desde `origin/main` @ 1625784)

## Qué se hizo

- **Paquete nuevo** `packages/svelte` (`@mteherandev/colombia-icons-svelte`):
  274 componentes para Svelte 5, generados por `generateSvelte()`.
- **CI:** `build-and-test.yml` corre `svelte-check` y el build;
  `publish-npm.yml` publica Svelte de último.
- **Sitio:** Svelte en el hero, el modal, la demo, el footer y los textos en los
  3 idiomas.
- **Documentación y skills:** README en ambos idiomas, `CLAUDE.md`, guías y las
  skills de versión y publicación pasan a 4 paquetes.

## Correcciones

1. `size` ya funciona en `clip`, `clip-vertical` y `lista-tareas`. El generador
   añade `width`/`height` cuando el SVG no los trae. Solo cambiaron esos 3
   componentes en React, Angular y Blazor.
2. Los ejemplos de Angular usan la API real (`ColibriIcon`, `<ci-colibri />`).
   La demo del sitio mostraba código de React en la pestaña de Angular; ahora
   muestra código de Angular.
3. Los README usan `Colibri` en lugar de `Condor`, que está `rechazado`.
4. `Microsoft.AspNetCore.Components.Web` sube de 10.0.0 a 10.0.16 en Blazor.
   La 10.0.0 arrastraba `Microsoft.Extensions.Validation` 10.0.0, con una
   vulnerabilidad alta de denegación de servicio (CVE-2026-136568). El aviso
   también le salía a quien instalaba el paquete; con la 10.0.16 desaparece.

## Verificación

| Prueba | Resultado |
|---|---|
| `npm run validate` y builds de React, Angular, Blazor y sitio | OK |
| `svelte-check` y build de Svelte con Node 22.24 | OK |
| Paquete instalado desde su `.tgz` en una app SvelteKit 2 | 0 errores de tipos |
| Prerender, hidratación y clic en el navegador | OK |
| Tree-shaking | 4 íconos importados, 4 en el bundle |
| `size={40}` en los 3 íconos corregidos (React compilado) | OK |

En Angular y Blazor la corrección de `size` se comprobó en el código generado y
en el build, sin renderizar.

## Desviaciones respecto al plan

- Se añadió la corrección de `Condor`, encontrada al empezar.
- La sección 5 de `CLAUDE.md` describe ahora la API real de Angular.

## Pendiente

- Confirmar que `NPM_TOKEN` puede crear paquetes nuevos en `@mteherandev`
  antes del primer release.
- Al publicar, quitar de los README la nota de que Svelte saldrá en la próxima
  versión.
- Defecto previo, fuera de alcance: la barra de navegación del sitio se
  desborda en móvil (501 px en una pantalla de 375 px).
