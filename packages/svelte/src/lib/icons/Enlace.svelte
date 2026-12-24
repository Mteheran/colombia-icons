<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M10 17H7A5 5 0 0 1 7 7H10"/><path d="M14 7H17A5 5 0 0 1 17 17H14"/><path d="M8 12H16"/></svg>
