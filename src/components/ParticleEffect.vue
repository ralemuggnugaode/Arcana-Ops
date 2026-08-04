<template>
  <div class="particle-container">
    <div v-for="i in 30" :key="i" class="particle" :style="randomStyle(i)"></div>
  </div>
</template>

<script setup>
function randomStyle(seed) {
  const rand = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
  const x = rand(0, 100)
  const delay = Math.random() * 2
  const size = rand(5, 15)
  const color = ['#fbeec9', '#b7976b', '#ffd700'][rand(0,2)]
  return {
    left: x + '%',
    animationDelay: delay + 's',
    width: size + 'px',
    height: size + 'px',
    backgroundColor: color,
  }
}
</script>

<style scoped>
.particle-container {
  position: fixed;
  top: 0; left: 0;
  width: 100vw; height: 100vh;
  pointer-events: none;
  overflow: hidden;
  z-index: 100;
}
.particle {
  position: absolute;
  bottom: -10px;
  border-radius: 50%;
  animation: rise 3s ease-out infinite;
}
@keyframes rise {
  0% {
    transform: translateY(0) scale(1);
    opacity: 1;
  }
  100% {
    transform: translateY(-110vh) scale(0);
    opacity: 0;
  }
}
</style>