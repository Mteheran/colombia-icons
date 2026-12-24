<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M6.5 9A5.5 5.5 0 0 1 17.5 9C17.5 15 20 17 20 17H4C4 17 6.5 15 6.5 9Z"/><path d="M10.5 17A1.5 1.5 0 0 0 13.5 17"/></svg>
