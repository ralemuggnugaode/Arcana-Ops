<template>
  <div class="min-h-screen bg-dark flex items-center justify-center text-cream">
    <div class="text-center">
      <h1 class="text-3xl font-bold text-gold">Total Skor</h1>
      <p class="text-xl">{{ totalScore }}</p>
      <button @click="$router.push('/')" class="mt-4 bg-gold text-dark px-6 py-2 rounded-full">Menu</button>
    </div>
  </div>
</template>
<script setup>
import { ref, onMounted } from 'vue'
const totalScore = ref(0)
onMounted(() => {
  totalScore.value = localStorage.getItem('totalScore') || 0
})
</script>