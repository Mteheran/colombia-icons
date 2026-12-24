<script lang="ts">
  import type { IconProps } from '../types.js';

  let { size = 24, color = 'currentColor', ...props }: IconProps = $props();
</script>

<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" {...props} style:color><circle cx="12" cy="13" r="7.5"/><path d="M12 13V8M12 13L15.5 16.5"/><path d="M6.6 3.4 3.7 5.5"/><path d="M17.4 3.4 20.3 5.5"/></svg>
