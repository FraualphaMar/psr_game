// Part 1 - Get computer choice
// GET random numbers to indicate computer's choice
//  IF random number is less than 1, 
//      DISPLAY "paper"
// THEN random number is less than 2,
//      DISPLAY "scissors"
// ELSE DISPLAY "rock"

function getComputerChoice() {
    let randomNumber = Math.random() * 3;
    if (randomNumber < 1) {
        return "paper";
    } else if (randomNumber < 2) {
        return "scissors";
    } else {
        return "rock";
    }
}

// SET both human and computer scores to 0
let humanScore = 0;
let computerScore = 0;


// READ computer and human choices
// SHOW the results and COMPUTE who is the winner
// SET psr_game rules: paper beats rock, rock beats scissors, and scissors beat paper
//      IF humanChoice equals to computerChoice
//          DISPLAY "it's a tie!""
//      THEN humanChoice beats computerChoice
//          DISPLAY You win
//          INCREMENT human scores
//      ELSE computerChoice beats humanChoice
//          DISPLAY You lose
//          INCREMENT computer scores
// INIT userInput to insensitive
// INCREMENT human and computer scores
function playRound(humanChoice, computerChoice) {
    if (humanChoice == computerChoice) {
        return "It's a tie! Try it again!";
    } else if ((humanChoice == "paper" && computerChoice === "rock") || (humanChoice == "rock" && computerChoice == "scissors") || (humanChoice == "scissors" && computerChoice == "paper")) {
        humanScore++;
        return `You win! ${humanChoice} beats ${computerChoice}`;
    } else {
        computerScore++;
        return `You lose! ${computerChoice} beats ${humanChoice}`;
    }
}

// psr-ui part
const resultsContainer = document.createElement("div");
const scoreContainer = document.querySelector(".score-container");
const results = document.querySelector("ul");
const list = document.createElement("li");
const listText = document.createElement("span");
list.appendChild(listText);
results.appendChild(list);


function updateScore() {
    scoreContainer.textContent = `Running Score - You: ${humanScore}  |  Computer: ${computerScore}`;
    if (humanScore === 5) {
        listText.textContent = "🎉 You won the game!";
        resetGame();
    } else if (computerScore === 5) {
        listText.textContent = "💻 Computer won the game!";
        resetGame();
    }
}

function resetGame() {
    humanScore = 0;
    computerScore = 0;
    updateScore();
}


const paper = document.querySelector(".paper");
const scissors = document.querySelector(".scissors");
const rock = document.querySelector(".rock");

paper.addEventListener("click", () => {
    const computerSelection = getComputerChoice();
    const result = playRound("paper", computerSelection);
    listText.textContent = result;
    updateScore();
});

scissors.addEventListener("click", () => {
    const computerSelection = getComputerChoice();
    const result = playRound("scissors", computerSelection);
    listText.textContent = result;
    updateScore();
});

rock.addEventListener("click", () => {
    const computerSelection = getComputerChoice();
    const result = playRound("rock", computerSelection);
    listText.textContent = result;
    updateScore();
});

