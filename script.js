const choices=document.querySelectorAll(".box")
let massage=document.querySelector(".massage")
let yourScore=document.querySelector("#yourScore")
let computerScore=document.querySelector("#compScore")
let computerChoice=()=>{
    let arr=["rock","paper","scissor"]
    let index=Math.floor(Math.random()*3)
    computer=arr[index]
    
    return computer
}
choices.forEach((choice)=>{
    console.log(choice)
    choice.addEventListener("click",(e)=>{
      const userChoice=e.target.getAttribute("alt")
       checkWinner(userChoice)
    })
})
let draw=()=>{
    massage.innerText="Game was draw ,Play again"
    massage.style.backgroundColor="rgb(51, 9, 51)"
}
let checkWinner=(userChoice)=>{
   let userWin;
    let comp=computerChoice()
    if(comp === userChoice){
        draw()
        return;
    }
    else{
        userWin =true;
        if(userChoice=="rock"){
            userWin=comp=="paper"?false:true;
        }else if(userChoice=="paper"){
            userWin=comp=="scissor"?false:true;
        }else{
            userWin=comp=="rock"?false:true;
        }
    }

    finalWinner(userWin,userChoice,comp)
}
let userWinScore=0;
let CompWinScore=0;
let finalWinner=(userWin,userChoice,comp)=>{
    if(userWin){
         massage.innerText=`You win,your ${userChoice} beats ${comp} `
         massage.style.backgroundColor="rgb(8, 53, 30)"
         userWinScore+=1;
         yourScore.innerText=userWinScore;

    }else{
         massage.innerText=`You Loos,Computer ${comp} beats ${userChoice}   `
         massage.style.backgroundColor="rgb(115, 13, 13)"
         CompWinScore+=1
         computerScore.innerText=CompWinScore;
    }
}