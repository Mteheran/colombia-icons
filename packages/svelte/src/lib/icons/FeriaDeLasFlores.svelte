<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><circle cx="12" cy="9.7" r="6.5"/><circle cx="12" cy="7" r="1.5"/><circle cx="9.1" cy="11.3" r="1.5"/><circle cx="14.9" cy="11.3" r="1.5"/><path d="M9.5 15.7 8.6 20.5M14.5 15.7 15.4 20.5M8.92 18.8H15.08"/></svg>
