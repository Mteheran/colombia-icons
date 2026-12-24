import type { SVGAttributes } from 'svelte/elements';

export interface IconProps extends SVGAttributes<SVGSVGElement> {
  /** Ancho y alto del ícono en px (o cualquier unidad CSS). Default: 24. */
  size?: number | string;
  /** Color del trazo/relleno. Default: 'currentColor' (hereda del texto). */
  color?: string;
}
