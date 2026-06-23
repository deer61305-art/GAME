let values=["🐶","🐱","🦊","🐻","🐶","🐱","🦊","🐻"];

let board=document.getElementById("board");
let scoreText=document.getElementById("score");

let first=null;
let second=null;
let score=0;
let canClick=true;

function game(){
    values.sort(() => Math.random() - 0.5);
    createBoard();
}

game();

function createBoard(){
    board.innerHTML = "";

    values.forEach((x)=>{

        let card=document.createElement("div");
        card.classList.add("card");

        card.innerText="❓";
        card.dataset.value=x;

        card.onclick=()=> flip(card);

        board.appendChild(card);
    });
}


function flip(card){

    if(!canClick) return;
    if(card.classList.contains("open")) return;

    card.classList.add("open");
    card.innerText=card.dataset.value;

    if(!first){
        first=card;
        return;
    }

    second=card;
    check();
}


function check(){

    canClick=false;

    if(first.dataset.value===second.dataset.value){

        score++;
        scoreText.innerText="Score: "+score;

        if(score===values.length / 2){
            setTimeout(()=>{
                alert("You Win 🎉");
            }, 300);
        }

        reset();

    } else {

        setTimeout(()=>{

            first.innerText = "❓";
            second.innerText = "❓";

            first.classList.remove("open");
            second.classList.remove("open");

            reset();

        }, 1000);
    }
}


function reset(){
    first=null;
    second=null;
    canClick=true;
}

function restartGame(){
    score=0;
    scoreText.innerText="Score: 0";
    first=null;
    second=null;
    canClick=true;
    game();
}