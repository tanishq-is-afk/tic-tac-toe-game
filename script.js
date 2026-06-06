document.addEventListener("DOMContentLoaded", () => {
    const cell = document.querySelectorAll(".cell");
    const info = document.querySelector(".info-box");
    let player = 1;
    let nextGame = true;
    let round = 1;
    //buttons


    info.textContent = "player " + player + "'s turn";
    cell.forEach((ele, i) => {
        const image = ele.querySelector("img")
        image.src = "";
        ele.addEventListener("click", (event) => {
            if (board[Math.floor(i / 3)][i % 3] != 0) return;

            image.src = tokens[player];
            updateBoard(i, player);


            player = (player == 1) ? 2 : 1;
        })
    })

    document.getElementById("start-btn")
    .addEventListener("click", () => {
            
            if (round > 2) {
                if (luffyScore.textContent > usoppScore.textContent)
                    info.textContent = "LUFFY WINS THE GAME";
                else if (luffyScore.textContent < usoppScore.textContent)
                    info.textContent = "USOPP WINS THE GAME";
                else
                    info.textContent = "its a draw";

                luffyScore.textContent=0;
                usoppScore.textContent=0;
                round=0;
            }
            cell.forEach((ele, i) => {
                const image = ele.querySelector("img")
                image.src = "";
                updateBoard(i, 0);
            })
            
        })

    document.getElementById("reset-btn")
        .addEventListener("click", ()=>{
            reset();
        });
        
        function reset(){
            cell.forEach((ele, i) => {
                const image = ele.querySelector("img")
                image.src = "";
                updateBoard(i, 0);
            })
            luffyScore.textContent=0;
            usoppScore.textContent=0;
            round=0;
            
        }





    //fuctions

    function updateBoard(index, player) {
        const row = Math.floor(index / 3);
        const col = index % 3;
        board[row][col] = player;

        if (player != 0) {
            const win = judge(row, col, player);
            if (win) winner(player);

            else info.textContent = "player " + ((player == 1) ? 2 : 1) + "'s turn";
        }
    }

    function judge(row, col, player) {
        for (let i = 0; i < 3; i++) {
            if (board[i][col] != player) break;
            if (i == 2) return true;
        }

        for (let j = 0; j < 3; j++) {
            if (board[row][j] != player) break;
            if (j == 2) return true;
        }

        let count = 0, i = row - 1, j = col - 1;
        while (i >= 0 && j >= 0) {
            if (board[i][j] == player) count++;
            i--; j--;
        }
        i = row + 1; j = col + 1;
        while (i < 3 && j < 3) {
            if (board[i][j] == player) count++;
            i++; j++;
        }
        if (count == 2) return true;

        count = 0, i = row + 1, j = col - 1;

        while (i < 3 && i >= 0) {
            if (board[i][j] == player) count++;
            i++; j--;
        }

        i = row - 1, j = col + 1
        while (i >= 0 && j < 3) {
            if (board[i][j] == player) count++;
            i--; j++;
        }
        if (count == 2) return true;

        return false;
    }

    const usoppScore = document.querySelector("#usopp-score span");
    const luffyScore = document.querySelector("#luffy-score span");

    function winner(player) {
        if (player == 1) luffyScore.textContent = Number(luffyScore.textContent) + 1;
        else usoppScore.textContent = Number(usoppScore.textContent) + 1;

        info.textContent = "player:" + player + " wins the round";
        round++;
    }
    //database
    let board = [
        [0, 0, 0],
        [0, 0, 0],
        [0, 0, 0]
    ]

    const tokens = [
        "",
        "assets/luffy-token.png",
        "assets/usopp-token.png"
    ]
})