
// Get the buttons and HTML elements
let buttons = document.querySelectorAll(".choice");
let result = document.getElementById("result");
let playerScore = document.getElementById("player-score");
let computerScore = document.getElementById("computer-score");
let resetButton = document.getElementById("reset-button");

// Start scores
let playerPoints = 0;
let computerPoints = 0;

// Play the game
buttons.forEach(function(button) {
    button.addEventListener("click", function() {
        let playerChoice = button.getAttribute("data-choice");

        let choices = ["rock", "paper", "scissors"];
        let computerChoice = choices[Math.floor(Math.random() * 3)];

        if (playerChoice === computerChoice) {
            result.textContent = "It's a draw!";
        } else if (
            (playerChoice === "rock" && computerChoice === "scissors") ||
            (playerChoice === "paper" && computerChoice === "rock") ||
            (playerChoice === "scissors" && computerChoice === "paper")
        ) {
            result.textContent = "You win!";
            playerPoints++;
        } else {
            result.textContent = "Computer wins!";
            computerPoints++;
        }

        playerScore.textContent = playerPoints;
        computerScore.textContent = computerPoints;
    });
});

// Reset the game
resetButton.addEventListener("click", function() {
    playerPoints = 0;
    computerPoints = 0;

    playerScore.textContent = 0;
    computerScore.textContent = 0;
    result.textContent = "Let's play!";
});
