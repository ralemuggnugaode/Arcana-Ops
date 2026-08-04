<template>
  <div class="min-h-screen bg-dark flex flex-col items-center justify-center p-4"
       :style="{ backgroundImage: `url(${bgGame})`, backgroundSize: 'cover' }">
    <div class="w-full max-w-lg flex justify-between items-center mb-4 text-cream">
      <span class="text-lg">Level {{ level }}</span>
      <span class="text-lg">Waktu: {{ timeLeft }}s</span>
      <span class="text-lg">Langkah: {{ moves }}</span>
    </div>

    <div class="grid gap-2 sm:gap-3 w-full max-w-lg"
         :class="gridColsClass">
      <div v-for="(card, index) in cards" :key="index"
           class="aspect-[3/4] cursor-pointer perspective-500"
           @click="flipCard(index)">
        <div class="relative w-full h-full transition-transform duration-500 transform-style-3d"
             :class="{ 'rotate-y-180': card.flipped || card.matched }">
          <div class="absolute inset-0 backface-hidden rounded-lg overflow-hidden border-2 border-gold">
            <img :src="getCardImage(card.img)" class="w-full h-full object-cover" />
          </div>
          <div class="absolute inset-0 backface-hidden rotate-y-180 rounded-lg overflow-hidden border-2 border-cream">
            <img :src="cardBack" class="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </div>

    <div v-if="isVictory || isGameOver" class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
      <div class="bg-dark border border-gold p-6 rounded-xl text-cream text-center max-w-sm">
        <h2 v-if="isVictory" class="text-3xl font-bold text-gold mb-4">🎉 Level Complete!</h2>
        <h2 v-else class="text-3xl font-bold text-red-500 mb-4">⏰ Waktu Habis!</h2>
        <p class="mb-2">Skor Level: {{ score }}</p>
        <p class="mb-4">Langkah: {{ moves }}</p>
        <div class="flex gap-3 justify-center">
          <button v-if="isVictory" @click="nextLevel" class="bg-gold text-dark px-6 py-2 rounded-full font-bold">Lanjut</button>
          <button @click="goHome" class="border border-gold text-gold px-6 py-2 rounded-full font-bold">Menu</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useGameLogic } from '@/composables/useGameLogic'
import bgGame from '@/assets/images/bg-game.png' 
import cardBack from '@/assets/cards/card-back.png' 
import { watch } from 'vue'

watch(isVictory, (val) => {
  if (val) {
    const currentTotal = parseInt(localStorage.getItem('totalScore') || '0')
    const newTotal = currentTotal + score.value
    localStorage.setItem('totalScore', newTotal)
}
})

const router = useRouter()
const level = ref(parseInt(localStorage.getItem('currentLevel') || '1'))

const {
  cards, timeLeft, moves, isVictory, isGameOver, score,
  initLevel, flipCard, cleanup, playSound
} = useGameLogic(level)

const gridColsClass = computed(() => {
  const len = cards.value.length
  if (len <= 8) return 'grid-cols-4'   
  if (len <= 12) return 'grid-cols-4 sm:grid-cols-4'
  return 'grid-cols-4 sm:grid-cols-5'
})

function getCardImage(imgName) {
  return new URL(`/src/assets/cards/${imgName}`, import.meta.url).href
}

function nextLevel() {
  level.value++
  localStorage.setItem('currentLevel', level.value)
  initLevel(level.value)
}

function goHome() {
  cleanup()
  router.push('/')
}

onMounted(() => {
  initLevel(level.value)
})

onUnmounted(() => {
  cleanup()
})
</script>

<style scoped>
.perspective-500 {
  perspective: 500px;
}
.transform-style-3d {
  transform-style: preserve-3d;
}
.backface-hidden {
  backface-visibility: hidden;
}
.rotate-y-180 {
  transform: rotateY(180deg);
}
</style>