let firstCard = Math.floor(Math.random() * (11 - 2 + 1)) + 2;
let secondCard = Math.floor(Math.random() * (11 - 2 + 1)) + 2;
let sum = firstCard + secondCard;
let hasBlackJack = false;
let isAlive = true;
let message = "";

if (sum < 21) {
  message = "Do you want to draw a new card? 😃";
} else if (sum === 21) {
  mesage = "Wohoo! You've got Blackjack! 🥳";
  hasBlackJack = true;
} else if (sum > 21) {
  message = "You're out of the game! 😕";
  isAlive = false;
}

console.log(hasBlackJack);
