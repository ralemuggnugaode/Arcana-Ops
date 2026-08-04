<template>
  <div
    class="relative w-full min-h-screen overflow-hidden flex items-center justify-center bg-black"
    :style="{
      backgroundImage: `url(${bgImage})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    }"
  >
    <!-- Speaker / Audio Button (Pojok Kiri Atas) -->
    <img
      :src="speakerBtn"
      class="absolute top-6 left-6 w-[50px] md:w-[70px] cursor-pointer transition-all duration-300 hover:scale-110 select-none z-20"
      draggable="false"
    />

    <!-- Logo (ARCANA OPS) -->
    <img
      :src="titleImg"
      class="absolute top-[8%] left-1/2 -translate-x-1/2 w-[320px] md:w-[450px] select-none z-10"
      draggable="false"
    />

    <!-- PLAY BUTTON (Pas di tengah bulatan kristal) -->
    <img
      :src="playBtn"
      @click="startGame"
      class="absolute left-1/2 top-[59%] -translate-x-1/2 -translate-y-1/2 w-[180px] md:w-[240px]
      cursor-pointer transition-all duration-300
      hover:scale-105 hover:drop-shadow-[0_0_20px_rgba(255,215,0,.8)] select-none z-10"
      draggable="false"
    />

    <!-- Bottom Menu (EXIT, CONTINUE, HELP) -->
    <div
      class="absolute left-1/2 top-[68%] -translate-x-1/2 w-[300px] md:w-[400px] h-[100px] z-10"
    >
      <!-- EXIT (Di sebelah kiri) -->
      <img
        :src="exitBtn"
        @click="exitGame"
        class="absolute left-[10%] top-1/2 -translate-y-1/2 w-[70px] md:w-[90px] cursor-pointer transition-all duration-300 hover:scale-110 select-none"
        draggable="false"
      />

      <!-- CONTINUE (Di tengah, ukurannya diatur terpisah sendiri) -->
      <img
        :src="continueBtn"
        @click="continueGame"
        :class="{ 'opacity-40 pointer-events-none': savedLevel === 0 }"
        class="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[100px] md:w-[100px] cursor-pointer transition-all duration-300 hover:scale-110 select-none"
        draggable="false"
      />

      <!-- HELP (Di sebelah kanan) -->
      <img
        :src="helpBtn"
        @click="showHowTo = true"
        class="absolute right-[10%] top-1/2 -translate-y-1/2 w-[70px] md:w-[90px] cursor-pointer transition-all duration-300 hover:scale-110 select-none"
        draggable="false"
      />
    </div>

    <!-- Slogan (Mind over Mystery) - Diatur agar muncul di atas gelas/bawah menu -->
    <img
      :src="sloganImg"
      class="absolute left-1/2 bottom-[0.05%] -translate-x-1/2 w-[180px] md:w-[240px] opacity-90 select-none z-10"
      draggable="false"
    />

    <!-- HOW TO PLAY MODAL -->
    <div
      v-if="showHowTo"
      class="fixed inset-0 bg-black/70 flex items-center justify-center z-50"
      @click.self="showHowTo = false"
    >
      <div class="bg-dark border border-gold p-6 rounded-xl max-w-md text-cream mx-4 shadow-2xl">
        <h2 class="text-2xl font-bold mb-4 text-center text-amber-400">
          Cara Bermain
        </h2>

        <p class="mb-2">1. Buka dua kartu untuk mencari pasangan gambar yang sama.</p>
        <p class="mb-2">2. Jika cocok, kartu tetap terbuka.</p>
        <p class="mb-2">3. Jika tidak cocok, kartu akan tertutup kembali.</p>
        <p class="mb-2">4. Temukan semua pasangan sebelum waktu habis.</p>

        <button
          @click="showHowTo = false"
          class="mt-5 bg-amber-500 hover:bg-amber-400 text-dark px-4 py-2 rounded-full w-full font-bold transition-all"
        >
          Tutup
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue"
import { useRouter } from "vue-router"

import bgImage from "@/assets/images/bg-home.png"
import titleImg from "@/assets/images/arcana-ops-title.png"
import sloganImg from "@/assets/images/arcana-ops-slogan.png"

import playBtn from "@/assets/images/arcana-ops-speaker-disable-copy.png" // Mengikuti variabel tombol play kamu
import speakerBtn from "@/assets/images/arcana-ops-speaker-disable-copy.png" // Tombol suara di pojok kiri atas
import continueBtn from "@/assets/images/arcana-ops-continue-button.png"
import helpBtn from "@/assets/images/arcana-ops-help-button.png"
import exitBtn from "@/assets/images/arcana-ops-exit-button.png"

const router = useRouter()

const savedLevel = ref(0)
const showHowTo = ref(false)

onMounted(() => {
  savedLevel.value = parseInt(localStorage.getItem("currentLevel") || "0")
})

function startGame() {
  localStorage.setItem("currentLevel", "1")
  router.push("/game")
}

function continueGame() {
  if (savedLevel.value > 0) {
    router.push("/game")
  }
}

function exitGame() {
  alert("Keluar dari game.")
}
</script>