let boxes = document.querySelectorAll(".box");
let winMsg = document.querySelector("#msg");
let reset = document.querySelector("#resetBtn");

let turnO = true;
let count = 0;

// Winning Patterns
const winPatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [3, 4, 5],
    [6, 7, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Accessing all the buttons
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        box.style.background = "lightgray";
        if (turnO) {
            box.innerText = "O";
            box.style.color = "red";
            turnO = false;
        } else {
            box.innerText = "X";
            box.style.color = "black";
            turnO = true;
        }
        box.disabled = true;

        // GameDraw Logic
        count++;
        playGame();
    })
})

// Game Logic
function playGame() {
    for (let pattern of winPatterns) {
        let pos1Val = boxes[pattern[0]].innerText;
        let pos2Val = boxes[pattern[1]].innerText;
        let pos3Val = boxes[pattern[2]].innerText;

        if (pos1Val != "" && pos2Val != "" && pos3Val != "") {
            if (pos1Val === pos2Val && pos2Val === pos3Val) {
                winBox(pos1Val);
            }
        }

        // To check the draw condition
        if (count === 9) {
            gameDraw();
        }
    }
}

// Show Winner Logic
function winBox(winner) {
    winMsg.innerText = `🥇 Congratulations! "${winner}" is Winner 🥇`;
    disableBoxes();
}

// Disable boxes
function disableBoxes() {
    for (let box of boxes) {
        box.disabled = true;
    }
    resetBtn();
}

// Reset Function
function resetBtn() {
    count = 0;
    reset.addEventListener("click", () => {
        winMsg.innerText = "Play to Find Who is WINNER!";
        for (let box of boxes) {
            box.style.background = "white";
        }
        enableBoxes();
    })
}

// Enable boxes
function enableBoxes() {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
}

// Game Draw
function gameDraw() {
    winMsg.innerText = "Game is Draw! Play Again";
    resetBtn();
}