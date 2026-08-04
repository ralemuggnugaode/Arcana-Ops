<template>
  <div class="h-dvh flex flex-col bg-dark overflow-hidden"
       :style="{ backgroundImage: `url(${bgImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }">

    <div class="flex-1 flex flex-col items-center justify-center px-4">
      <h1 class="text-5xl md:text-7xl font-bold mb-8 text-gold text-center">Memory Card</h1>
      <div class="flex flex-col gap-4 w-64 max-w-full">
        <button @click="startGame" class="bg-gold text-dark py-3 rounded-full font-bold hover:bg-cream transition">
          Mulai Bermain
        </button>
        <button v-if="savedLevel > 0" @click="continueGame" class="bg-cream text-dark py-3 rounded-full font-bold hover:bg-gold transition">
          Lanjutkan (Level {{ savedLevel }})
        </button>
        <button @click="showHowTo = true" class="border border-gold text-gold py-3 rounded-full font-bold hover:bg-gold hover:text-dark transition">
          Cara Bermain
        </button>
        <button @click="exitGame" class="border border-gold text-gold py-3 rounded-full font-bold hover:bg-gold hover:text-dark transition">
          Keluar
        </button>
      </div>
    </div>

    <div v-if="showHowTo" class="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50" @click.self="showHowTo = false">
      <div class="bg-dark border border-gold p-6 rounded-xl max-w-md text-cream">
        <h2 class="text-2xl font-bold mb-4">Cara Bermain</h2>
        <p class="mb-2">1. Buka dua kartu untuk mencari pasangan gambar yang sama.</p>
        <p class="mb-2">2. Jika cocok, kartu tetap terbuka.</p>
        <p class="mb-2">3. Jika tidak cocok, kartu akan tertutup kembali.</p>
        <p class="mb-2">4. Selesaikan semua pasangan sebelum waktu habis!</p>
        <button @click="showHowTo = false" class="mt-4 bg-gold text-dark px-4 py-2 rounded-full">Tutup</button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import bgImage from '@/assets/images/bg-home.png' 

const router = useRouter()
const savedLevel = ref(0)
const showHowTo = ref(false)

onMounted(() => {
  savedLevel.value = parseInt(localStorage.getItem('currentLevel') || '0')
})

function startGame() {
  localStorage.setItem('currentLevel', '1')
  router.push('/game')
}

function continueGame() {
  router.push('/game')
}

function exitGame() {
  alert('Keluar dari game. (Pada versi desktop/mobile, aplikasi akan tertutup)')
}
</script>