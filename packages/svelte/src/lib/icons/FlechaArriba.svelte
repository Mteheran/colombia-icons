<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M12 20V4"/><path d="M5 11 12 4 19 11"/></svg>
