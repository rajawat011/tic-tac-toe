let start = document.getElementById("start");
let allDivs = document.getElementsByClassName("divs");
let playerO = document.getElementById("player-o")
let playerX = document.getElementById("player-x")
let p1 = document.getElementById("1")
let p2 = document.getElementById("2")
let p3 = document.getElementById("3")
let p4 = document.getElementById("4")
let p5 = document.getElementById("5")
let p6 = document.getElementById("6")
let p7 = document.getElementById("7")
let p8 = document.getElementById("8")
let p9 = document.getElementById("9")


let gameStart = false;
let fadeO = false;
let fadeX = false;


let idArr = [ "1", "2", "3", "4", "5", "6", "7", "8", "9"]


document.addEventListener("click", (e)=>{

    if(e.target.id == "start") {
        startBtn();
        firstPlyr();
    }

  
    
    if(gameStart == true) {


        if (idArr.includes(e.target.id)) {
            id = e.target.id


            if(fadeO == true) {
                document.getElementById(id).innerText = "O";
                playerO.classList.remove("opacity")
                fadeO = false
                setTimeout(()=>{
                    secondPlyr()
                },1000)
               

            } 

            if(fadeX == true){
                document.getElementById(id).innerText = "X";
                playerX.classList.remove("opacity");
                fadeX = false
                setTimeout(()=>{
                    firstPlyr()
                },800)
            }

        }

    }

})

function startBtn() {
    gameStart = true;
    start.classList.remove("green")
    start.classList.add("red");
    start.innerText = "reset";
}

function resetBtn() {
    gameStart = false;
    start.innerText = "start";
    start.classList.remove("red");
    start.classList.add("green");
    
}

function firstPlyr() {
    playerO.classList.add("opacity")
    fadeO = true;
    varify()
}

function secondPlyr() {
    playerX.classList.add("opacity")
    fadeX = true;
    varify()
}

function afterWon() {
    console.log(winner,"is winner")
    gameStart = false
    playerO.classList.remove("opacity")
    playerX.classList.remove("opacity")
    resetBtn()

}

function varify() {

    let count = 0

    if(p1.innerText === p2.innerText && p2.innerText === p3.innerText && p1.innerText != "") {
        winner = p1.innerText
        afterWon()

    } else if(p1.innerText === p4.innerText && p4.innerText === p7.innerText && p1.innerText != "") {
        winner = p1.innerText
        afterWon()

    } else if(p1.innerText === p5.innerText && p5.innerText === p9.innerText && p1.innerText != "") {
        winner = p1.innerText
        afterWon()

    } else if(p4.innerText === p5.innerText && p5.innerText === p6.innerText && p5.innerText != "") {
        winner = p5.innerText
        afterWon()


    } else if(p7.innerText === p8.innerText && p8.innerText === p9.innerText && p7.innerText != "") {
        winner = p7.innerText
        afterWon()

    } else if(p2.innerText === p5.innerText && p5.innerText === p8.innerText && p2.innerText != "") {
        winner = p2.innerText
        afterWon()


    } else if(p3.innerText === p6.innerText && p6.innerText === p9.innerText && p3.innerText != "") {
        winner = p3.innerText
       afterWon()

    } else if(p3.innerText === p5.innerText && p5.innerText === p7.innerText && p3.innerText != "") {
        winner = p3.innerText
        afterWon()

    } else {

        for(let i= 0 ; i < allDivs.length; i++) {

            if(allDivs[i].innerText != "") {
                count++
            }

            if(count === 9) {
                console.log("match draw")
            }
        }
    }

  

}



