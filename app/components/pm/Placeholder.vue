<script setup lang="ts">
const tok = useTokens()

const props = withDefaults(defineProps<{
  ratio?: string
  tone?: number
  label?: string
}>(), {
  ratio: '1:1',
  tone: 0,
})

const darkTones = [
  'linear-gradient(135deg, #1a2740 0%, #3a6a5a 100%)',
  'linear-gradient(135deg, #2a1d3a 0%, #6b4a8a 100%)',
  'linear-gradient(135deg, #1a3a2f 0%, #4a8a6f 100%)',
  'linear-gradient(135deg, #3a2418 0%, #8a5a3a 100%)',
  'linear-gradient(135deg, #2a2630 0%, #5a5566 100%)',
  'linear-gradient(135deg, #3a1a2a 0%, #8a3a5a 100%)',
]

const lightTones = [
  'linear-gradient(135deg, #d4dde8 0%, #6b7a90 100%)',
  'linear-gradient(135deg, #e8d4d4 0%, #a06b6b 100%)',
  'linear-gradient(135deg, #d4e8d4 0%, #6ba06b 100%)',
  'linear-gradient(135deg, #e8d4b8 0%, #a08060 100%)',
  'linear-gradient(135deg, #d8d4e0 0%, #7a6b90 100%)',
  'linear-gradient(135deg, #e0d4d4 0%, #906b7a 100%)',
]

const aspect = computed(() => props.ratio.includes(':') ? props.ratio.replace(':', '/') : props.ratio)
const bg = computed(() => {
  const tones = tok.value.dark ? darkTones : lightTones
  return tones[props.tone % tones.length]
})
</script>

<template>
  <div
    class="relative overflow-hidden"
    :style="{
      aspectRatio: aspect,
      background: bg,
      borderRadius: `${tok.radiusSm}px`,
      border: `1px solid ${tok.rule}`,
    }"
  >
    <div
      :style="{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'repeating-linear-gradient(135deg, rgba(255,255,255,0.03) 0 1px, transparent 1px 8px)',
      }"
    />
    <div
      v-if="label"
      :style="{
        position: 'absolute',
        left: '8px',
        bottom: '6px',
        fontFamily: tok.font.mono,
        fontSize: '9px',
        color: 'rgba(255,255,255,0.55)',
      }"
    >{{ label }}</div>
  </div>
</template>
