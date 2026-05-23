<script setup lang="ts">
const tok = useTokens()

defineProps<{
  dot?: boolean
}>()
</script>

<template>
  <span
    class="inline-flex items-center"
    :style="{
      gap: '6px',
      fontFamily: tok.font.mono,
      fontSize: '10.5px',
      color: tok.accent,
      padding: '3px 8px',
      background: tok.accentDim,
      borderRadius: `${tok.radiusSm}px`,
      letterSpacing: '0.02em',
    }"
  >
    <span
      v-if="dot"
      :style="{
        width: '5px',
        height: '5px',
        borderRadius: '50%',
        background: tok.accent,
      }"
    />
    <slot />
  </span>
</template>
