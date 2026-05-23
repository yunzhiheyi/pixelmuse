<script setup lang="ts">
const tok = useTokens()
</script>

<template>
  <div
    class="flex flex-col min-h-screen"
    :style="{
      background: tok.bg,
      color: tok.text,
      fontFamily: tok.font.sans,
      fontSize: '13px',
      lineHeight: 1.5,
      letterSpacing: '-0.005em',
    }"
  >
    <AppNav />
    <div class="flex-1 min-h-0 flex flex-col">
      <slot />
    </div>
    <AppStatusbar />
  </div>
</template>
