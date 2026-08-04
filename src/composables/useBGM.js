import { ref, readonly } from 'vue'

import bgmHome from '@/assets/sounds/bgm-home.mp3'
import bgmGame from '@/assets/sounds/bgm-game.mp3'

let currentAudio = null
let currentType = null
const isPlaying = ref(false)

export function useBGM() {
  function play(type) {
    if (currentType === type && currentAudio && !currentAudio.paused) return

    stop()

    const src = type === 'home' ? bgmHome : bgmGame
    const audio = new Audio(src)
    audio.loop = true
    audio.volume = 0.5

    audio.play().then(() => {
      currentAudio = audio
      currentType = type
      isPlaying.value = true
    }).catch(err => {
      console.warn('BGM play gagal:', err)
      currentAudio = audio
      currentType = type
      isPlaying.value = false
    })
  }

}