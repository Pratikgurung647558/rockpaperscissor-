const choices=["rock","paper","scissors"];
const playerDisplay=document.getElementById("playerDisplay")
const computerDisplay=document.getElementById("computerDisplay")
const resultDisplay=document.getElementById("resultDisplay")
const playerScore=document.getElementById("playerScore")
const computerScore=document.getElementById("computerScore")
let playerScoreCount=0;
let computerScoreCount=0;

function playgame(playerChoice){
    const computerChoice=choices[Math.floor(Math.random()*3)]
    if(playerChoice===computerChoice){
        result="It's a tie!"
    }
    else{
        switch(playerChoice){
            case "rock":
                result=computerChoice==="scissors"?"You win!":"Computer wins!"
                break;
            case "paper":
                result=computerChoice==="rock"?"You win!":"Computer wins!"
                break;
            case "scissors":
                result=computerChoice==="paper"?"You win!":"Computer wins!"
                break;
        }
    }
    playerDisplay.textContent=`Player: ${playerChoice}`
    computerDisplay.textContent=`Computer: ${computerChoice}`
    resultDisplay.textContent=result

    resultDisplay.classList.remove("greentext","redtext")

    switch(result){
        case "You win!":
            resultDisplay.classList.add("greentext")
            playerScoreCount++;
            playerScore.textContent=playerScoreCount;
            break;
        case "Computer wins!":
            resultDisplay.classList.add("redtext")
            computerScoreCount++;
            computerScore.textContent=computerScoreCount ;
            break;

    }
}