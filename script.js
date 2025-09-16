let userScore = 0;
let computerScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");

const userScorePara = document.querySelector("#user-score");
const computerScorePara = document.querySelector("#computer-score");

const genCompChoice = ()=>{
     const options = ["rock","paper","scisssor"];
     const randomIndex = Math.floor(Math.random()*3);
     return options[randomIndex];
}

const drawGame = ()=>{
    msg.innerText =  "OOPS! Game Was Drawww"
    msg.style.backgroundColor = "yellow";
    msg.style.color = "black";
}

showWinner = (userWin) =>{
    if(userWin){
        userScore++;
        userScorePara.innerText = userScore;
        msg.innerText =  `Congratulation! You win`;
        msg.style.backgroundColor = "green";
        msg.style.color = "black";
    }else{
        computerScore++;
        computerScorePara.innerText = computerScore;
        msg.innerText =  "Sorry! You loose";
        msg.style.backgroundColor = "red";
        msg.style.color = "black";
    }
}

const playGame = (userChoice)=>{
    const computerChoice = genCompChoice();
    if(userChoice === computerChoice){
        drawGame();
    }else{
        let userWin = true;
        if(userChoice === "rock"){
            userWin = computerChoice === "paper" ? false : true ;
        }else if(userChoice === "paper"){
            userWin = computerChoice === "scissors" ? false : true;
        }else{
            userWin = computerChoice === "rock" ? false : true;
        }
        showWinner(userWin);
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    })
})