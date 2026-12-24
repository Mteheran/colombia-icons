<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M3 12H4M12 3V4M20 12H21M5.6 5.6 6.3 6.3M18.4 5.6 17.7 6.3"/><path d="M9 16A5 5 0 1 1 15 16A3.5 3.5 0 0 0 14 19A2 2 0 0 1 10 19A3.5 3.5 0 0 0 9 16Z"/><path d="M9.7 17H14.3"/></svg>
