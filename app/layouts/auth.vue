<script setup lang="ts">
const tok = useTokens()
</script>

<template>
  <div
    class="min-h-screen"
    :style="{
      background: tok.bg,
      color: tok.text,
      fontFamily: tok.font.sans,
    }"
  >
    <slot />
  </div>
</template>
