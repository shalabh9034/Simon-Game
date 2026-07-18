let h1=document.querySelector("h1");
let h3=document.querySelector("h3");
let body=document.querySelector("body");
let btns=document.querySelectorAll(".box");
let gameSeq=[];
let userSeq=[];
let highScores=[];
let started=false;
let level=0;
let color=["pink","green","orange","blue"];
function startGame() {
    if (!started) {
        started = true;
        levelup();
    }
}

document.addEventListener("keypress", startGame);      // Desktop
document.addEventListener("touchstart", startGame);   // Mobile    
function levelup(){
    userSeq=[];
    level++;
    h3.innerText=`Level ${level}`;
    randBtn();
}
function gameFlash(btn){
    btn.classList.add("gameflash");
    setTimeout(()=>{
        btn.classList.remove("gameflash");
    },250);
}
function userFlash(btn){
    btn.classList.add("userflash");
    setTimeout(()=>{
        btn.classList.remove("userflash");
    },250);
}
function randBtn(){
    let randIdx=Math.floor(Math.random()*4);
    let randomColor=color[randIdx];
    let randBtn=btns[randIdx];
    gameSeq.push(randomColor);
    gameFlash(randBtn);
}
function btnPress(){
    let btn=this;
    let userColor=btn.getAttribute("id");
    userFlash(btn);
    userSeq.push(userColor);
    matchSeq(userSeq.length-1);
}
function matchSeq(idx){
    if(userSeq[idx]==gameSeq[idx]){
        if(gameSeq.length==userSeq.length){
            setTimeout(levelup,1000);
        }

    }
    else{
        let currScore=level-1;
        h3.innerHTML=`GAME OVER! Your score was <b>${currScore}</b><br>press any key to start</br>
        <br>highest score is: ${highScore(currScore)}</br>`;
        body.classList.add("gameover");
        setTimeout(()=>{
            body.classList.remove("gameover");
        },150);
        reset();
    }
    
}
for(let btn of btns){
    btn.addEventListener("click",btnPress);
}
function reset(){
    started=false;
    level=0;
    gameSeq=[];
    userSeq=[];
}
function highScore(currScore){
    highScores.push(currScore);
    return highScores.reduce((res,el) =>{
        if(res<el){
            return el;
        }
        else{
            return res;
        }
    })
}



