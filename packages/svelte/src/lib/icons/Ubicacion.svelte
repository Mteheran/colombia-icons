<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M12 21C8 16.5 5 13.2 5 10A7 7 0 1 1 19 10C19 13.2 16 16.5 12 21Z"/><circle cx="12" cy="10" r="3"/></svg>
