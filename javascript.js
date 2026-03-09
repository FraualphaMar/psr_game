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

// Part 2 - Get user choice
//  GET user input 
//  IF user inputs "p", 
//      DISPLAY "paper"
// THEN user inputs "s",
//      DISPLAY "scissors"
// ELSE user inputs "r",
//      DISPLAY "rock"

function getHumanChoice() {
    let userInput = prompt("what's your choice? Enter 'r' for rock, 'p' for paper, 's' for scissors: ").toLowerCase();
    if (userInput === "p") {
        return "paper";
    } else if (userInput === "s") {
        return "scissors";
    } else if (userInput === "r") {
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
        console.log("It's a tie! Try it again!")
    } else if ((humanChoice == "paper" && computerChoice === "rock") || (humanChoice == "rock" && computerChoice == "scissors") || (humanChoice == "scissors" && computerChoice == "paper")) {
        console.log(`You win! ${humanChoice} beats ${computerChoice}`);
        humanScore++;
    } else {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}`);
        computerScore++;
    }
}
// const humanSelection = getHumanChoice();
// const computerSelection = getComputerChoice();

// playRound(humanSelection, computerSelection);

// FUNCTION playGame
// REPEAT the game 5 times and CALCULATE the scores
function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();
        playRound(humanSelection, computerSelection);
    } console.log(`Final Score - You: ${humanScore}, Computer: ${computerScore}`);
}
playGame();