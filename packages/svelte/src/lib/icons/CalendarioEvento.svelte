<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M4 5H20V20H4Z M4 9H20 M8 3V6 M16 3V6"/><rect x="7.5" y="12.5" width="3" height="3" fill="currentColor" stroke="none"/></svg>
