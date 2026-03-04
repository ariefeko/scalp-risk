<script setup>
import { useForm } from '@inertiajs/vue3'

const props = defineProps({
  text: String,
  data: Object
})

const form = useForm({
  image: null
})

const submit = () => {
  form.post('/ocr')
}
</script>

<template>
  <div class="p-6 max-w-xl mx-auto">
    <h1 class="text-xl font-bold mb-4">Upload Screenshot</h1>

    <form @submit.prevent="submit">
      <input type="file" @change="e => form.image = e.target.files[0]" />
      <button type="submit" class="mt-3 px-4 py-2 bg-blue-500 text-white rounded">
        Process OCR
      </button>
    </form>

    <div v-if="text" class="mt-6">
      <h2 class="font-bold">Raw Text</h2>
      <pre class="bg-gray-100 p-3 rounded">{{ text }}</pre>
    </div>

    <div v-if="data" class="mt-6">
      <h2 class="font-bold">Parsed Data</h2>
      <pre class="bg-green-100 p-3 rounded">{{ data }}</pre>
    </div>
  </div>
</template>