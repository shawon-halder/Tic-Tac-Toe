let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector(".btn-reset");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector(".msg");
let newGameBtn = document.querySelector(".btn-new");
let mainDiv = document.querySelector("main");
let turn = document.querySelector("#turn");
let turnMsg = document.querySelector(".turn-msg");
let buttonClickCount = 0;

let turnO = true;


const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

const resetGame = () => {
    turnO = true;
    buttonClickCount = 0;
    enabledBoxes();
    msgContainer.classList.add("hide");
    mainDiv.classList.remove("hide");
    turnMsg.classList.add("hidden");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        console.log("Button Was Clicked.");

        turnMsg.classList.remove("hidden");
        if(turnO){
            // Player O
            box.innerText = "O";
            box.style.color ="darkblue";
            turn.innerText = "X";
            turn.style.color ="#F6AE2D";
            turnO = false;
        } else{
            // Player X
            box.innerText = "X";
            box.style.color ="#F6AE2D";
            turn.innerText = "O";
            turn.style.color ="darkblue";
            turnO = true;
        }
        box.disabled = true;
        buttonClickCount++;

        console.log(buttonClickCount);
        

        let isWinner = checkWinner();

        if(buttonClickCount === 9 && !isWinner){
            matchDraw();
        }        
    })
})

const disabledBoxes = () => {
    for(let box of boxes) {
        box.disabled = true;
        box.style.cursor = "initial";
    }
}

const enabledBoxes = () => {
    for(let box of boxes) {
        box.disabled = false;
        box.style.cursor = "pointer";
        box.innerText = "";
    }
}

const showWinner = (winner) => {
    msg.innerHTML = `Congratulation! Winner is '<b>${winner}<?b>'`;

    msgContainer.classList.remove("hide");
    disabledBoxes();

    mainDiv.classList.add("hide");
}

const matchDraw = () => {
    console.log("Match Draw!!!");
    
    msg.innerHTML = `Match is '<b>Draw</b>'. Play again...`;

    msgContainer.classList.remove("hide");
    disabledBoxes();

    mainDiv.classList.add("hide");
}

const checkWinner = () => {
    for(let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if(pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if(pos1Val === pos2Val && pos2Val === pos3Val) {
                console.log("Winner");
                showWinner(pos1Val);
                turnMsg.classList.add("hidden");
                return false;
            }
        }
    }
};

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);