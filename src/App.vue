<script setup lang="ts">

import { ref } from 'vue'

import FileUploader from "./components/FileUploader.vue"
import SentenceList from "./components/SentenceList.vue"
import Toolbar from "./components/Toolbar.vue"

import { processFile } from "./api/processor"

const sentences = ref<string[]>([])
const selected = ref<number[]>([])
const loading = ref(false)

async function upload(file: File) {

    loading.value = true

    try {

        const response = await processFile(file)

        sentences.value = response.sentences
        selected.value = []

    } finally {
        loading.value = false
    }
}

</script>

<template>

<div class="container">

    <h1>Sentence Extractor</h1>

    <FileUploader @upload="upload"/>

    <p v-if="loading">Processing...</p>

    <Toolbar
        :selected="selected"
        :sentences="sentences"
    />

    <SentenceList
        :sentences="sentences"
        v-model:selected="selected"
    />

</div>

</template>