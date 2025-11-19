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
  roundsLeftEl.textContent = roundsPlayed
  let resultText = ''
  let winner = 'tie' // default to tie

  console.log(
    `Round ${roundsPlayed}: You chose ${humanChoice} vs. Computer chose ${computerChoice}`
  )

  if (humanChoice === computerChoice) {
    console.log("It's a tie!")
    resultText = `It's a tie! You both chose ${humanChoice}.`
    //return "tie";
  } else if (
    (humanChoice === 'rock' && computerChoice === 'scissors') ||
    (humanChoice === 'paper' && computerChoice === 'rock') ||
    (humanChoice === 'scissors' && computerChoice === 'paper')
  ) {
    console.log(`You win! ${humanChoice} beats ${computerChoice}`)
    humanScore++
    winner = 'human'
    resultText = `You win! ${humanChoice} beats ${computerChoice}.`
    //return "human";
  } else if (
    (humanChoice === 'rock' && computerChoice === 'paper') ||
    (humanChoice === 'paper' && computerChoice === 'scissors') ||
    (humanChoice === 'scissors' && computerChoice === 'rock')
  ) {
    console.log(`You lose! ${computerChoice} beats ${humanChoice}`)
    computerScore++
    winner = 'computer'
    resultText = `You lose! ${computerChoice} beats ${humanChoice}.`
    //return "computer";
  }

  resultEl.textContent = resultText
  humanScoreEl.textContent = humanScore
  computerScoreEl.textContent = computerScore
  roundsLeftEl.textContent = totalRounds - roundsPlayed

  if (roundsPlayed === totalRounds) {
    endGame()
  }
}

const endGame = () => {
  btnContainer.style.pointerEvents = 'none'
  resultEl.classList.remove = 'hidden'
  finalWinnerEl.classList.remove = 'hidden'

  let finalMessage = ''

  if (humanScore > computerScore) {
    finalMessage = `CONGRATULATION🎉! You win the game! Score: ${humanScore} to ${computerScore}.`
  } else if (computerScore > humanScore) {
    finalMessage = `🤖COMPUTER WINS! Final Score: ${computerScore} to ${humanScore}.`
  } else {
    finalMessage = `🤝It's a tie overall! Final Score: ${humanScore} to ${computerScore}.`
  }

  finalWinnerTextEl.textContent = finalMessage
  console.log('---------Game Over!-----------')
  console.log(finalMessage)
}

rockBtn.addEventListener('click', () => {
  playRound('rock')
})
paperBtn.addEventListener('click', () => {
  playRound('paper')
})
scissorsBtn.addEventListener('click', () => {
  playRound('scissors')
})
