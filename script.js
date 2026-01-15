let box = document.querySelectorAll(".btn");
let res = document.getElementById("rmv");
let start = document.getElementById("str");
let displayres = document.getElementById("main")
let newgame = document.getElementById("win")
let resbtn = document.getElementById("main-i")
let head = document.getElementById("heading")

let turnX = true;
let  count = 0;


let winningCombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];



const win = () =>{

    for(let patterns of winningCombos){

        let pos1 = box[patterns[0]].innerText;
        let pos2 = box[patterns[1]].innerText;
        let pos3 = box[patterns[2]].innerText;

        if(pos1 != "" && pos2 != "" && pos3 != ""){

            if(pos1 === pos2 && pos2 === pos3 && pos3 === pos1){
                disable();
                head.textContent=`${pos1} wins the Game`;
                displayres.style.display = "none";
                newgame.style.display = "flex";
                resbtn.style.display = "none";
                res.style.display = "none"


            }
        }

    }
}

box.forEach( (b) =>{


    b.addEventListener("click" , () =>{
       
        if(turnX){
            b.textContent = "X";
            turnX = false;
            
        }
        else{
            b.textContent = "O"
            turnX=true;
        }
        b.disabled = true;

        let winner =  win();
        count++;
        if(count == 9){
            head.textContent="Game Draw ! start a New Game";
            displayres.style.display = "none";
            newgame.style.display = "flex";
            resbtn.style.display = "none";
            res.style.display = "none"
            count = 0;
            
        }

        
    })
});


const enable = () =>{
    for( b of box){
        b.disabled = false;
        b.innerText = "";
    }
}

const disable = () =>{

    for( b of box){
        b.disabled = true;
    }
}

res.addEventListener("click",() =>{

    enable();
    turnX = true;
    count = 0;
});
start.addEventListener("click", () =>{

    enable();
    count= 0;
    turnX = true;
    displayres.style.display = "flex";
    newgame.style.display = "none";
    resbtn.style.display = "block";
    res.style.display = "block"
});