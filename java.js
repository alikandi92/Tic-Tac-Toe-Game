let boxes = document.querySelectorAll(".box");
let newgamebtn= document.querySelector("#reset-button");

let msgContainer = document.querySelector(".msg-container");


let turnO = true;

const winPattern = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

// RESET GAME
const resetGame = () => {
    turnO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
};

// CLICK HANDLER
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (box.innerText !== "") return;

        if (turnO) {
            box.innerText = "O";
            turnO = false;
        } else {
            box.innerText = "X";
            turnO = true;
        }

        checkWinner();
    });
});

// SHOW WINNER
const showWinner = (winner) => {
    msgContainer.innerText = `The Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();
};

// DISABLE BOXES
const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};

// ENABLE BOXES
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
    }
};

// CHECK WINNER
const checkWinner = () => {
    for (let pattern of winPattern) {
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val);
            }
        }
    }
};

// NEW GAME BUTTON
newgamebtn.addEventListener("click", resetGame);
