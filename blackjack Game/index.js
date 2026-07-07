
let player = {
    name: "You",
    credits: 0 
}

let cards = []
let sum = 0
let hasBlackJack = false
let isAlive = false
let message = ""
let messageEl = document.getElementById("message-el")
let sumEl = document.getElementById("sum-el")
let cardsEl = document.getElementById("cards-el")
let playerEl = document.getElementById("player-el")
let celebrationEl = document.getElementById("celebration-el")


function startGame() {
    celebrationEl.innerHTML = ""

    if (isAlive === true) {
        return
    }
    hasBlackJack = false
    isAlive = true
    let firstCard = getRandomCard()
    let secondCard = getRandomCard()
    cards = [firstCard, secondCard]
    sum = firstCard + secondCard
    renderGame()
}

function renderGame() {
    cardsEl.textContent = "Cards: "
    for (let i = 0; i < cards.length; i++) {
        cardsEl.textContent += cards[i] + " "
    }
    sumEl.textContent = "sum: " + sum
    if (sum <= 20) {
        message = "Do you want to draw a new card?"
    } else if (sum === 21) {
        message = "Woohoo! You've got a Blackjack!"
        messageEl.className = "win"
        hasBlackJack = true
        isAlive = false
        player.credits += 1000

        celebrationEl.innerHTML = `
        <p>🏆 Amazing! Press <strong>Start Game</strong> to keep the winning streak going!</p>
        <img src="https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExZjVyZnhsejl3dTcxOHpocHlyZzJocmVsbHd6dTFzdG14cm1xY3Y4MyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/31lPv5L3aIvTi/giphy.gif" alt="Congratulations" width="180">`
    } else {
        message = "No Blackjack. Try another round!!"
        isAlive = false
    }
    messageEl.textContent = message
    playerCredit()
}

function newCard() {
    if (isAlive === true && hasBlackJack === false) {
        let card = getRandomCard()
        sum += card
        cards.push(card)  
        renderGame()
    }
}

function getRandomCard() {
    let randomNumber = Math.floor( Math.random() *13 ) + 1

    if (randomNumber === 1) {
        return 1
    } else if ( randomNumber > 10) {
        return 10
    } else {
        return randomNumber
    }
}

function playerCredit() {
    if (hasBlackJack) {   
        playerEl.textContent = player.name + " " + "earned: " + player.credits + " credits"
    }  
}










