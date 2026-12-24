<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20V18A6.5 6.5 0 0 1 15.5 18V20Z"/><path d="M16 5 22 11"/><path d="M22 5 16 11"/></svg>
