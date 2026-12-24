<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><circle cx="12" cy="12" r="9"/><path d="M8.5 10H8.51"/><path d="M15.5 10H15.51"/><path d="M8.5 14.2A4.5 4.5 0 0 0 15.5 14.2"/></svg>
