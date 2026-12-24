<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M8 3V6A2 2 0 0 1 6 8H3"/><path d="M21 8H18A2 2 0 0 1 16 6V3"/><path d="M3 16H6A2 2 0 0 1 8 18V21"/><path d="M16 21V18A2 2 0 0 1 18 16H21"/></svg>
