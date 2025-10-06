console.log("hello there");


    




function playgame(){

let humanScore=0;
let computerScore=0;

function playground(HumanChoice,ComputerChoice){

    if (HumanChoice===ComputerChoice){
        return "It's a tie";
    }
    
    else if(HumanChoice === "rock" && ComputerChoice === "scissor"){
        humanScore = humanScore + 1;
        return "you won";
    }

    else if(HumanChoice==="rock" && ComputerChoice==="paper"){
        return "you lost";
        computerScore=computerScore+1;
    }
    else if (HumanChoice==="scissor" && ComputerChoice==="paper"){
        humanScore=humanScore+1;
        return "you won";
    }
    else if(HumanChoice==="scissor" && ComputerChoice==="rock"){
        computerScore=computerScore+1;
        return "you lost";
    }
    else if(HumanChoice==="paper" && ComputerChoice==="rock"){
        humanScore=humanScore+1;
        return "you won";
    }
    else if(HumanChoice==="paper" && ComputerChoice==="scissor"){
        computerScore=computerScore+1;
        return "you lost";
    }

}


const humanSelection = getHumanChoice();
const computerSelection = getComputerChoice();
const result = playground(humanSelection,computerSelection);
console.log(result);
console.log("human score: "+ humanScore);
console.log("computer score: "+ computerScore);



}

function getComputerChoice(){
    let choices = ['rock','paper','scissor'];
   // let randomChoice = choices[Math.floor(Math.random()*choices.length)];
   let randomnnumber= Math.floor(Math.random()*choices.length);
   let randomnChoice =choices[randomnnumber];
    return randomnChoice;
    }


function getHumanChoice(userinput){
   userinput=prompt("Enter your Choice");
   let userchoice = userinput.toLowerCase();
    return userchoice;

}


console.log(playgame());