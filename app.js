let images=document.querySelectorAll("#image");
let msg= document.querySelector(".msg h1");
let userscore=document.querySelector(".you p");
let compscore=document.querySelector(".comp p")
let userscr=0;
let compscr=0;
// let im=document.querySelector("#img");
// let x=im.getAttribute("class");
// console.log(x);
//  let x=compscore.innerText;
//  console.log(x+1);




images.forEach(image => {
    image.addEventListener("click",() =>{
        let userchoice=image.getAttribute("class");
        let comchoice=compchoice();
        if(userchoice==comchoice){
            msg.innerText="match tie";
        }
        else if(userchoice=="rock" ){
            if(comchoice=="paper"){
                msg.innerText="computer won the match";
                compscr++;
                compscore.innerText=compscr;

            }
            else{
                msg.innerText="you won the match";
                userscr++;
                userscore.innerText=userscr;
            }

        }
        else if(userchoice=="paper"){
            if(comchoice=="rock"){
                msg.innerText="you won the match";
                userscr++;
                userscore.innerText=userscr;

            }
            else{
                msg.innerText="computer won the match";
                compscr++;
                compscore.innerText=compscr;
            }
        }
        else{//user scissors
            if(comchoice=="rock"){
                msg.innerText="computer won the match";
                compscr++;
                compscore.innerText=compscr;

            }
            else{
                msg.innerText="you won the match";
                userscr++;
                userscore.innerText=userscr;
            }
        }
    })
    
});



function compchoice(){
    let choices=["rock","paper","scissors"];
    let randindx=Math.floor(Math.random()*3);
    let compchoice=choices[randindx];
    return compchoice;

}



