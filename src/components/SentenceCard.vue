<script setup lang="ts">

defineProps<{

    sentence:string

    selected:boolean

}>()

</script>

<template>

<div
    class="card"
    :class="{selected:selected}"
>

    {{ sentence }}

</div>

</template>