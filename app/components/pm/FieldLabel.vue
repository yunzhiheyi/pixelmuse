<script setup lang="ts">
const tok = useTokens()
</script>

<template>
  <div
    class="flex justify-between items-baseline"
    :style="{
      fontSize: '11px',
      color: tok.text2,
      marginBottom: '6px',
      fontWeight: 500,
    }"
  >
    <slot />
  </div>
</template>
