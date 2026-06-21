let userScore = 0;
let compScore= 0;
const choices =document.querySelectorAll(".choice");
const msg =document.querySelector("#msg");

const userScoreP=document.querySelector("#userScore");
const compScoreP=document.querySelector("#compScore");
     const gencompChoice = () => {
     const options = ["rock","paper","scissor"]
      const randIdx = Math.floor(Math.random()*3);
    return options [randIdx];
     };   

     const drawGame=()=>{
         msg.innerText = "game was draw.Play Again!";
     };
      const showWinner= (userWin,userChoice,compChoice) => {
    if(userWin){
      userScore++;
      userScoreP.innerText = userScore;
        msg.innerText = `You Win!. ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor = "green";
    } else {
         compScore ++;
         compScoreP.innerText = compScore;
           msg.innerText = `You Lose!. ${compChoice} beats ${userChoice}`;
           msg.style.backgroundColor = "red";
    };
};
     const playGame = (userChoice)=> {
    console.log("userChoice=",userChoice);
    const compChoice = gencompChoice();
    console.log("comp Choice=", compChoice);
    
     if(userChoice === compChoice){
        drawGame(); 
    }  else{
        let userWin = true;
    }
        if(userChoice ==="rock") {
            userWin = compChoice ==="paper" ? false:true;
        }
        else if (userChoice === "paper") {
           userWin = compChoice === "scissor"? false:true;
        } else {
            userWin = compChoice ==="rock"? false:true;
        }
     showWinner(userWin,userChoice,compChoice);
    };
    
choices.forEach((choice)=>{
choice.addEventListener("click",() => {
        const userChoice = choice.getAttribute("Id");
     playGame (userChoice);
});
});
