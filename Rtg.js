
import { saveScore } from "./firebase.js";


let playername = "";

const popup = document.getElementById("username-popup");
const Submit = document.getElementById("subusername")
const usernameinput = document.getElementById("username-input");
const headingtext = document.getElementById("dialog-text");
popup.showModal();

Submit.addEventListener("click", function()
{

    
    if (usernameinput.value.trim() == ""){
        headingtext.textContent = "Username!!!";
        
    }
    else{
        playername = usernameinput.value.trim();
        popup.close();
       

    }
    

    
    


});



let gamestarted = false;
const score = document.getElementById("your-score")
const hscore = document.getElementById("highest-score")
let starttime;
let finaltime;
let gameState = "waiting";
let besttime = null;
let yourscore = 0;
let dnf = false;
let gametimer;

clicker.addEventListener("click", function () {
    let random = Math.floor(Math.random() * 8) + 3;

    if (gameState === "waiting") {
        dnf = false;


        clicker.textContent = "Click when the colour changes";
        clicker.style.background = "linear-gradient(to right, #ff1744, #a855f7)";

        gamestarted = true;
        gameState = "started";





        gametimer = setTimeout(function () {
            if (gameState === "started") {
                clicker.style.background = "linear-gradient(to right, #73249a, #a855f7)";
                starttime = Date.now();
                gameState = "green";
            }
        }, random * 1000);
    }
    else if (gameState === "started") {
        dnf = true;
        clearTimeout(gametimer);
        random = null;
        gameState = "finished"
        gamestarted = false;
        clicker.textContent = "dnf";
        clicker.style.background = "linear-gradient( #040007, #2d0b44, #572975)";


    }






    else if (gameState === "green") {
        finaltime = Date.now() - starttime;

        clicker.textContent = "Click to restart";
        clicker.style.background = "linear-gradient(to right, #0f7189, #a855f7)";
        score.textContent = finaltime + "ms";
        yourscore = finaltime;

        if (besttime == null) {
            besttime = yourscore
            hscore.textContent = besttime + "ms"
            saveScore(playername, besttime);
        }


        else if (yourscore < besttime) {
            besttime = yourscore;
            hscore.textContent = besttime + "ms"
            saveScore(playername, besttime);


        }

        gamestarted = false;
        gameState = "finished";
    }

    else if (gameState === "finished") {
        clicker.textContent = "Click to start";
        clicker.style.background = "linear-gradient( #040007, #2d0b44, #572975)";
        starttime = 0;
        finaltime = 0;
        gamestarted = false;
        gameState = "waiting";
    }

    

});
