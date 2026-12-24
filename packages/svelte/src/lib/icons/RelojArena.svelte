<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M6 5h12"/><path d="M6 19h12"/><path d="M8 5c0 4 3 5.5 3 7s-3 3-3 7"/><path d="M16 5c0 4-3 5.5-3 7s3 3 3 7"/></svg>
