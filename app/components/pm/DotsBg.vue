<script setup lang="ts">
const tok = useTokens()
</script>

<template>
  <div
    class="relative"
    :style="{
      background: `radial-gradient(${tok.rule} 1px, transparent 1px) ${tok.bg}`,
      backgroundSize: '14px 14px',
    }"
  >
    <slot />
  </div>
</template>
