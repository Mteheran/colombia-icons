<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><path d="M12 6.5V18.7"/><path d="M12 6.5C9.5 5.2 6.5 5 3.5 5.3V17.5C6.5 17.2 9.5 17.4 12 18.7"/><path d="M12 6.5C14.5 5.2 17.5 5 20.5 5.3V17.5C17.5 17.2 14.5 17.4 12 18.7"/></svg>
