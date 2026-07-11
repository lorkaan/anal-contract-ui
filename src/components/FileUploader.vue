<script setup lang="ts">

const emit = defineEmits<{
    upload:[file: File]
}>()

function choose(event: Event){

    const input = event.target as HTMLInputElement

    if(!input.files?.length)
        return

    emit("upload", input.files[0])

}

</script>

<template>

<div class="upload">

    <input
        type="file"
        @change="choose"
    />

</div>

</template>