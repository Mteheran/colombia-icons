<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><rect x="5" y="4" width="14" height="10" rx="1.5"/><path d="M5 14L2.7 18.6a1 1 0 0 0 .9 1.4H20.4a1 1 0 0 0 .9-1.4L19 14"/></svg>
