let start = document.getElementById("start");
let places = document.getElementById("divs");
let playerO = document.getElementById("player-o")
let playerX = document.getElementById("player-x")
let gameStart = false;
let fade = false;


let idArr = [ "1", "2", "3", "4", "5", "6", "7", "8", "9"]

document.addEventListener("click", (e)=>{
    if(e.target.id == "start") {
        startBtn();
        firstPlyr();
    }


    if (idArr.includes(e.target.id)) {

        if(fade == true) {
            e.target.id.innerText = "O"
        } else {
            e.target.id.innerText = "X"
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
    start.classList.remove("red");
    start.classList.add("green");
    places.innerText = "";
}



function firstPlyr() {
    playerO.classList.add("opacity")
    fade = true;

}





