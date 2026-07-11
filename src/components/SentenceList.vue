<script setup lang="ts">

import SentenceCard from "./SentenceCard.vue"

const props = defineProps<{

    sentences:string[]

    selected:number[]

}>()

const emit = defineEmits([
    "update:selected"
])

function toggle(index:number){

    const next=[...props.selected]

    const i=next.indexOf(index)

    if(i==-1)
        next.push(index)
    else
        next.splice(i,1)

    emit("update:selected",next)

}

</script>

<template>

<div>

    <SentenceCard

        v-for="(sentence,index) in sentences"

        :key="index"

        :sentence="sentence"

        :selected="selected.includes(index)"

        @click="toggle(index)"

    />

</div>

</template>