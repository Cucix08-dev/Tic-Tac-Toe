let matrixGame = [
    ["", "", ""],
    ["", "", ""],
    ["", "", ""]
]

let isBluPlaying = Math.random() < 0.5;

let p1Points = 0;
let p2Points = 0;

const player1Points = document.getElementById("player1-points");
const player2Points = document.getElementById("player2-points");

player1Points.textContent = p1Points;
player2Points.textContent = p2Points;


const resetButton = document.getElementById("btn-reset");

function resetFun() {
    matrixGame = [
        ["", "", ""],
        ["", "", ""],
        ["", "", ""]
    ];

    const containers = document.querySelectorAll('.xo-container');
    containers.forEach(cell => {
        cell.textContent = "";
    });

    isBluPlaying = Math.random() < 0.5;
}

function checkDraw(matrixGame) {
    return matrixGame.flat().every(cell => cell !== "");
}

resetButton.addEventListener('click', function() {
    resetFun();
});


function checkWin(matrixGame, player) {
    for (let i = 0; i < 3; i++) {
        if (
            matrixGame[i][0] === player &&
            matrixGame[i][1] === player &&
            matrixGame[i][2] === player
        ) {
            return true;
        }

        if (
            matrixGame[0][i] === player &&
            matrixGame[1][i] === player &&
            matrixGame[2][i] === player
        ) {
            return true;
        }
    }

    if (
        matrixGame[0][0] === player &&
        matrixGame[1][1] === player &&
        matrixGame[2][2] === player
    ) {
        return true;
    }

    if (
        matrixGame[0][2] === player &&
        matrixGame[1][1] === player &&
        matrixGame[2][0] === player
    ) {
        return true;
    }

    return false;
}

const containers = document.querySelectorAll('.xo-container');

containers.forEach(container => {
    container.addEventListener('click', function() {
        const elementId = this.id; 
        const col = elementId[0];
        const row = elementId[2];

        if (matrixGame[col][row] === "") {
            const currentSymbol = isBluPlaying ? "X" : "O";
            matrixGame[col][row] = currentSymbol;
            container.textContent = currentSymbol;

            if (checkWin(matrixGame, "X")) {
                player1Points.textContent = ++p1Points;
                setTimeout(() => {
                    resetFun();
                }, 500);
                return;
            } 
            else if (checkWin(matrixGame, "O")) {
                player2Points.textContent = ++p2Points;
                setTimeout(() => {
                    resetFun();
                }, 500);
                return;
            } 
            else if (checkDraw(matrixGame)) {
                setTimeout(() => {
                    resetFun();
                }, 500);
                return;
            }

            isBluPlaying = !isBluPlaying;
        }
    });
});

