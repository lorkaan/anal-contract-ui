<script setup lang="ts">
const props = defineProps<{
  selected: number[]
  sentences: string[]
}>()

async function copy() {
  const text = props.selected
    .map((index: number) => props.sentences[index])
    .join("\n")

  await navigator.clipboard.writeText(text)
}
</script>

<template>
  <div class="toolbar">
    <span>{{ props.selected.length }} selected</span>

    <button @click="copy">
      Copy
    </button>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin: 20px 0;
}
</style>