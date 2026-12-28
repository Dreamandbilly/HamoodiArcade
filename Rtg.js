
import { saveScore } from "./firebase.js";
import { getscores } from "./firebase.js";

let playername = "";

const popup = document.getElementById("username-popup");
const Submit = document.getElementById("subusername")
const usernameinput = document.getElementById("username-input");
const headingtext = document.getElementById("dialog-text");
popup.showModal();

const dbname1 = document.getElementById("dbname1")
const dbname2 = document.getElementById("dbname2")
const dbname3 = document.getElementById("dbname3")
const dbname4 = document.getElementById("dbname4")
const dbname5 = document.getElementById("dbname5")
const dbscore1 = document.getElementById("dbscore1")
const dbscore2 = document.getElementById("dbscore2")
const dbscore3 = document.getElementById("dbscore3")
const dbscore4 = document.getElementById("dbscore4")
const dbscore5 = document.getElementById("dbscore5")










const dbscore = document.getElementById("dbscore");





Submit.addEventListener("click", function()
{

    
    if (usernameinput.value.trim() == ""){
        headingtext.textContent = "Username!!!";
        
    }
    else{
        playername = usernameinput.value.trim();
        popup.close();
        UpdateLeaderBoard();
       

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
        UpdateLeaderBoard();
        clicker.textContent = "Click to start";
        clicker.style.background = "linear-gradient( #040007, #2d0b44, #572975)";
        starttime = 0;
        finaltime = 0;
        gamestarted = false;
        gameState = "waiting";
    }

    

});

async function UpdateLeaderBoard(){
    const {scores, names} = await getscores();
    scores.reverse();
    names.reverse();
    
    dbname1.textContent = names[0] 
    dbname2.textContent = names[1] 
    dbname3.textContent = names[2] 
    dbname4.textContent = names[3]
    dbname5.textContent = names[4]
    
    dbscore1.textContent = scores[0] + "ms";
    dbscore2.textContent = scores[1] + "ms";
    dbscore3.textContent = scores[2] + "ms";
    dbscore4.textContent = scores[3] + "ms";
    dbscore5.textContent = scores[4] + "ms";
    }
    



