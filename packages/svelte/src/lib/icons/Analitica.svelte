<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M3 15A9 7 0 0 1 21 15"/><path d="M12 15l4.5-4"/><circle cx="12" cy="15" r="1" fill="currentColor" stroke="none"/></svg>
