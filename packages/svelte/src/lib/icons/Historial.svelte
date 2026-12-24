<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M4.5 9.3A8 8 0 1 1 4.5 14.7"/><path d="M4.5 19.7V14.7H9.5"/><path d="M12 12V6M12 12L16 16"/></svg>
