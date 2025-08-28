let pl1Turn = 0;
let pl2Turn = 0;
let option = 0;
let player1Score = 0;
let player2Score = 0;

let btn = document.getElementById('game-btn');
let cells = document.querySelectorAll('.cell');
let gameMessage = document.querySelector('.game-message');
let messageText = document.getElementById('message-text');
let playAgainBtn = document.getElementById('play-again');
let score1 = document.querySelector('.player1 .score');
let score2 = document.querySelector('.player2 .score');

window.onload = function() {
    let oWindow = document.createElement("div");
    oWindow.className = "select-player";
    oWindow.innerHTML = `
        <div class="selection">
            <h2>Choose Your Player</h2>
            <div class="options">
                <div class="option"><i class="fa-solid fa-x"></i></div>
                <div class="option"><i class="fa-solid fa-o"></i></div>
            </div>
        </div>
    `;
    document.body.appendChild(oWindow);

    let icons = oWindow.querySelectorAll('i');
    icons.forEach(el => {
        el.parentElement.onclick = function() {
            option = el.classList.contains('fa-x') ? 1 : 2;
            document.body.removeChild(oWindow);
        }
    })
}

btn.addEventListener('click', function() {
    location.reload();
});

cells.forEach((cell) => {
    cell.onclick = function() {
        if (cell.classList.contains('filled') || gameMessage.style.display === 'flex') return;

        if (option === 1) {
            if (pl1Turn === pl2Turn) {
                placeMove(cell, 'x');
                pl1Turn++;
            } else {
                placeMove(cell, 'o');
                pl2Turn++;
            }
        } else if (option === 2) {
            if (pl2Turn === pl1Turn) {
                placeMove(cell, 'o');
                pl2Turn++;
            } else {
                placeMove(cell, 'x');
                pl1Turn++;
            }
        }

        if (checkWinner()) return;
        if ([...cells].every(c => c.classList.contains('filled'))) {
            endGame("Draw");
        }
    }
});

function placeMove(cell, mark) {
    cell.innerHTML = `<i class="fa-solid fa-${mark}"></i>`;
    cell.classList.add('filled');
}

function checkWinner() {
    let winningCombos = [
        [0,1,2],[3,4,5],[6,7,8], // rows
        [0,3,6],[1,4,7],[2,5,8], // cols
        [0,4,8],[2,4,6]          // diags
    ];
    for (let combo of winningCombos) {
        let [a,b,c] = combo;
        if (
            cells[a].innerHTML !== "" &&
            cells[a].innerHTML === cells[b].innerHTML &&
            cells[a].innerHTML === cells[c].innerHTML
        ) {
            combo.forEach(i => cells[i].classList.add('winning-cell'));
            let winner = cells[a].innerHTML;
            // console.log();

            if ((option == 1 && winner.includes('fa-x')) || (option == 2 && winner.includes('fa-o'))) {
                player1Score++;
                score1.innerText = player1Score;
                endGame("Player 1 Wins");
            } else {
                player2Score++;
                score2.innerText = player2Score;
                endGame("Player 2 Wins");
            }
            return true;
        }
    }
    return false;
}

function endGame(msg) {
    messageText.innerText = msg;
    gameMessage.style.display = 'flex';
}

playAgainBtn.addEventListener('click', function() {
    resetBoard();
    gameMessage.style.display = 'none';
});

function resetBoard() {
    cells.forEach(c => {
        c.innerHTML = "";
        c.classList.remove('filled','winning-cell');
    });
    pl1Turn = 0;
    pl2Turn = 0;
}