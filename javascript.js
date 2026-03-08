// Part 1 - Get computer choice
// GET random numbers as part of computer choice
//  IF random number is less than 1, 
//      DISPLAY "paper"
// THEN random number is less than 2,
//      DISPLAY "scissors"
// ELSE DISPLAY "rock"

function getComputerChoice() {
    let randomNumber = Math.random() * 3;
    if (randomNumber < 1) {
        console.log("paper");
    } else if (randomNumber < 2) {
        console.log("scissors");
    } else {
        console.log("rock");
    }
}

// create a function to input from human choices
// return valid choice from input
// show results after the user input their choices
// function getHumanChoice() {
//     let humanChoice = parseInt(prompt("what's your choice for this game"));
//     return humanChoice;
// }
// console.log(getHumanChoice())