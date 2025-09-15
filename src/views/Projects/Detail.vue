<template>
  <div class="container mt-5">
    <h1>ℹ️ Projects Detail</h1>
    <p>這是專案 ID：{{ id }}</p>
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'

const route = useRoute()
const id = route.params.id
</script>
