var boxes = document.querySelectorAll(".play-box");
let msgContainer = document.querySelector(".msg-container");
var msg = document.querySelector("#msg");
var rstbtn = document.querySelector("#reset-btn");
var nwbtn = document.querySelector("#new-btn");
var p1 = document.querySelector("#player-1");
var p2 = document.querySelector("#player-2");


let turn0 = true;
let count = 0;

const winPattern = [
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
    p1.style.border = '4px solid red';
    p2.style.border = 'none';
    turn0 = true;
    count = 0;
    enableBoxes();
    msgContainer.classList.add("hide");
}

boxes.forEach(box => {
    box.addEventListener('click', function () {
        console.log("clicked");
        if (turn0) {
            box.innerText = '0'
            turn0 = false;
            p2.style.border = '4px solid red';
            p1.style.border = 'none';
        }
        else {
            box.innerText = 'X'
            turn0 = true;
            p1.style.border = '4px solid red';
            p2.style.border = 'none';
        }
        box.disabled = true;
        count++;
        let isWinner = checkWinner();

        if (count === 9 && !isWinner) {
            gamrDraw();
        }
    })
});


const gamrDraw = () => {
    msg.innerText = `Game was Draw `;
    msgContainer.classList.remove("hide");
    disableBoxes();
}

const disableBoxes = () => {
    for (const box of boxes) {
        box.disabled = true;
    }
}
const enableBoxes = () => {
    for (const box of boxes) {
        box.disabled = false;
        box.innerHTML = "";
    }
}
const showWinner = (winner) => {
    if (winner=="X") {
        msg.innerText = `Congratulations, ${document.getElementById("p2-play").value} you won the Game `;
        msgContainer.classList.remove("hide");
        disableBoxes();
    }
    else{
        msg.innerText = `Congratulations, ${document.getElementById("p1-play").value} you won the Game `;
        msgContainer.classList.remove("hide");
        disableBoxes();
    }
};


const checkWinner = () => {
    for (let pattern of winPattern) {
        let posVl1 = boxes[pattern[0]].innerText;
        let posVl2 = boxes[pattern[1]].innerText;
        let posVl3 = boxes[pattern[2]].innerText;

        if (posVl1 != "" && posVl2 != "" && posVl3 != "") {
            if (posVl1 === posVl2 && posVl2 === posVl3) {
                showWinner(posVl1);
                return true;
            }
        }

    }
}

rstbtn.addEventListener('click', resetGame);
nwbtn.addEventListener('click', resetGame);


