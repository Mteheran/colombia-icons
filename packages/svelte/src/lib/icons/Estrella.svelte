<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M12 3L14.1 9.1L20.6 9.2L15.4 13.1L17.3 19.3L12 15.6L6.7 19.3L8.6 13.1L3.4 9.2L9.9 9.1Z"/></svg>
