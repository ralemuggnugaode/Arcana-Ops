import { ref, computed, watch } from 'vue'

function getLevelConfig(level) {
  const basePairs = 4 + (level - 1) * 1   
  const maxPairs = 10  
  const pairs = Math.min(basePairs, maxPairs)
  const timeLimit = Math.max(20, 60 - (level - 1) * 3)
  return { pairs, timeLimit }
}

export function useGameLogic(level) {
  const pairs = ref(0)
  const timeLimit = ref(0)
  const cards = ref([])
  const openedIndices = ref([])      
  const matchedPairs = ref(0)
  const totalPairs = computed(() => pairs.value)
  const moves = ref(0)
  const timeLeft = ref(0)
  let timerInterval = null

  const isGameOver = ref(false)
  const isVictory = ref(false)

  const playSound = (type) => {
    const audio = new Audio(`/sounds/${type}.mp3`)
    audio.play().catch(() => {})
  }

  function initLevel(level) {
    const config = getLevelConfig(level)
    pairs.value = config.pairs
    timeLimit.value = config.timeLimit
    timeLeft.value = config.timeLimit
    matchedPairs.value = 0
    moves.value = 0
    openedIndices.value = []
    isGameOver.value = false
    isVictory.value = false

    const cardList = []
    for (let i = 0; i < pairs.value; i++) {
      const img = `pair${i+1}.png`  
      cardList.push({ id: i, img, matched: false, flipped: false })
      cardList.push({ id: i, img, matched: false, flipped: false })
    }
  
    shuffleArray(cardList)
    cards.value = cardList

    startTimer()
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]]
    }
  }

  function startTimer() {
    if (timerInterval) clearInterval(timerInterval)
    timerInterval = setInterval(() => {
      if (timeLeft.value > 0) {
        timeLeft.value--
      } else {
        clearInterval(timerInterval)
        if (!isVictory.value) {
          isGameOver.value = true
          playSound('lose')
        }
      }
    }, 1000)
  }

  function flipCard(index) {
    const card = cards.value[index]
    if (card.matched || card.flipped || openedIndices.value.length >= 2) return
    if (isGameOver.value || isVictory.value) return

    card.flipped = true
    openedIndices.value.push(index)
    playSound('flip')

    if (openedIndices.value.length === 2) {
      moves.value++
      const [idx1, idx2] = openedIndices.value
      const card1 = cards.value[idx1]
      const card2 = cards.value[idx2]

      if (card1.id === card2.id) {
        card1.matched = true
        card2.matched = true
        matchedPairs.value++
        playSound('match')

  
        if (matchedPairs.value === totalPairs.value) {
          clearInterval(timerInterval)
          isVictory.value = true
          playSound('win')
        }
        openedIndices.value = []
      } else {
        playSound('wrong')
        setTimeout(() => {
          card1.flipped = false
          card2.flipped = false
          openedIndices.value = []
        }, 800)
      }
    }
  }

  function cleanup() {
    if (timerInterval) clearInterval(timerInterval)
  }


  const score = computed(() => {
    if (!isVictory.value) return 0
    const base = timeLeft.value * 10
    const moveBonus = Math.max(0, (totalPairs.value * 2 - moves.value) * 5)
    return base + moveBonus
  })

  watch(() => level?.value, (newVal) => {
    if (newVal) initLevel(newVal)
  }, { immediate: true })

  return {
    cards,
    openedIndices,
    matchedPairs,
    totalPairs,
    moves,
    timeLeft,
    timeLimit,
    isGameOver,
    isVictory,
    score,
    initLevel,
    flipCard,
    cleanup,
    playSound,
  }
}