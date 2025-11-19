console.log('Welcome to Rock Paper Scissors!')

let humanScore = 0
let computerScore = 0
let roundsPlayed = 0
const totalRounds = 5

const humanScoreEl = document.getElementById('human-score')
const computerScoreEl = document.getElementById('computer-score')
const roundsLeftEl = document.getElementById('rounds-left')

const btnContainer = document.getElementById('btn-container')
const rockBtn = document.getElementById('rock')
const paperBtn = document.getElementById('paper')
const scissorsBtn = document.getElementById('scissors')

const resultEl = document.getElementById('result-message')
const finalWinnerEl = document.getElementById('final-winner')
const finalWinnerTextEl = finalWinnerEl.querySelector('p')
const resetBtn = document.getElementById('reset-btn')

//hide reset button initially
resetBtn.classList.add('hidden');

function getComputerChoice () {
  const randomIndex = Math.random()

  if (randomIndex < 0.33) {
    return 'rock'
  } else if (randomIndex < 0.66) {
    return 'paper'
  } else {
    return 'scissors'
  }
}

function playRound (humanSelection) {
  //check if game over
  if (roundsPlayed >= totalRounds) {
    console.log('Game over! Please refresh to play again.')
    return
  }

  const computerChoice = getComputerChoice()
  const humanChoice = humanSelection.toLowerCase()

  console.log(`You chose: ${humanChoice}`)
  console.log(`Computer chose: ${computerChoice}`)

  roundsPlayed++
  let resultText = ''

  //let winner = 'tie' // default to tie

  console.log(
    `Round ${roundsPlayed}: You chose ${humanChoice} vs. Computer chose ${computerChoice}`
  )

  if (humanChoice === computerChoice) {
    console.log("It's a tie!")
    resultText = `🤝It's a tie! You both chose ${humanChoice}.`
    
  } else if (
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper')
  ) {
    console.log(`🎉You win! ${humanChoice} beats ${computerChoice}`)
    humanScore++
    winner = 'human'
    resultText = `🎉You win! ${humanChoice} beats ${computerChoice}.`
    
  } else if (
    (humanChoice === 'rock' && computerChoice === 'paper') ||
    (humanChoice === 'paper' && computerChoice === 'scissors') ||
    (humanChoice === 'scissors' && computerChoice === 'rock')
  ) {
    console.log(`😔You lose! ${computerChoice} beats ${humanChoice}`)
    computerScore++
    winner = 'computer'
    resultText = `😔You lose! ${computerChoice} beats ${humanChoice}.`
    
  }

  //update UI
  resultEl.textContent = resultText
  humanScoreEl.textContent = humanScore
  computerScoreEl.textContent = computerScore
  roundsLeftEl.textContent = totalRounds - roundsPlayed

  //check if game over
  if (roundsPlayed >= totalRounds) {
    endGame()
  }
}

const endGame = () => {
  //disable buttons
  btnContainer.style.pointerEvents = 'none'
  //hide / show elements
  resultEl.classList.add('hidden');
  finalWinnerEl.classList.remove('hidden');
  resetBtn.classList.remove('hidden');

  let finalMessage = ''
  if (humanScore > computerScore) {
    finalMessage = `CONGRATULATION🎉! You win the game! Score: ${humanScore} to ${computerScore}.`
    finalWinnerEl.className = 'text-center p-6 rounded-xl bg-green-100 border-4 border-green-400 text-xl font-bold text-green-800'
  } else if (computerScore > humanScore) {
    finalMessage = `🤖COMPUTER WINS! Final Score: ${computerScore} to ${humanScore}.`
    finalWinnerEl.className = 'text-center p-6 rounded-xl bg-red-100 border-4 border-red-400 text-xl font-bold text-red-800'
  } else {
    finalMessage = `🤝It's a tie overall! Final Score: ${humanScore} to ${computerScore}.`
    finalWinnerEl.className = 'text-center p-6 rounded-xl bg-yellow-100 border-4 border-yellow-400 text-xl font-bold text-yellow-800'
  }

  finalWinnerTextEl.textContent = finalMessage
  finalWinnerTextEl.className = 'text-xl font-bold'
  console.log('---------Game Over!-----------')
  console.log(finalMessage)
}

const resetGame = () => {
  //reset all variables and UI elements
  humanScore = 0
  computerScore = 0
  roundsPlayed = 0

  //update UI
  humanScoreEl.textContent = 0
  computerScoreEl.textContent = 0  
  roundsLeftEl.textContent = totalRounds

  //hide / show elements
  finalWinnerEl.classList.add('hidden')
  resultEl.classList.remove('hidden')
  resetBtn.classList.add('hidden')

  resultEl.textContent = 'Click a button to start game!'
  //enable buttons
  btnContainer.style.pointerEvents = 'auto'
}

//event listeners
rockBtn.addEventListener('click', () => {
  playRound('rock')
})
paperBtn.addEventListener('click', () => {
  playRound('paper')
})
scissorsBtn.addEventListener('click', () => {
  playRound('scissors')
})


resetBtn.addEventListener('click', resetGame)