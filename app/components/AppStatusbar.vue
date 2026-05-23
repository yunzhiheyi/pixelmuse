<script setup lang="ts">
const tok = useTokens()
const { user, credits, trialDaysLeft, isTrialActive } = useAuth()
</script>

<template>
  <footer
    class="flex items-center flex-shrink-0"
    :style="{
      height: '26px',
      borderTop: `1px solid ${tok.rule}`,
      background: tok.panel,
      padding: '0 14px',
      fontFamily: tok.font.mono,
      fontSize: '10.5px',
      color: tok.text3,
      gap: '16px',
    }"
  >
    <span class="flex items-center gap-1.5">
      <span :style="{ width: '6px', height: '6px', borderRadius: '50%', background: tok.accent }" />
      Ready
    </span>
    <span>GPT Image · v3</span>
    <span>队列 0 / 并发 4</span>
    <template v-if="user">
      <span :style="{ color: tok.accent }">◆ {{ credits.toLocaleString() }} 积分</span>
      <span v-if="isTrialActive">试用 {{ trialDaysLeft }} 天</span>
    </template>
    <span class="ml-auto">已同步 · {{ new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }) }}</span>
  </footer>
</template>
