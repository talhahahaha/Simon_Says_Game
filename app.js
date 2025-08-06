let gameSeq=[];
let userSeq=[];
let level=0;
let started=false;
let h2 = document.querySelector("h2");
let btns = ["yellow", "red", "purple", "green"];

document.addEventListener("keydown", function(){
    if (started === false) {
        console.log("Game started");
        started = true;

        levelUp();
    }
        
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function() {
        btn.classList.remove("flash");
    }, 200); // Remove the flash class after 500ms
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function() {
        btn.classList.remove("userflash");
    }, 200); // Remove the flash class after 400ms
}

function levelUp() {
    userSeq = []; // Reset the user's sequence for the new level
    level++;
    h2.innerText =`Level ${level}`; // Update the heading with the current level
    let rndInx = Math.floor(Math.random() * 3); // Generate a random index between 0 and 3
    let rndColor = btns[rndInx]; // Get a random color from the btns array
    let rndBtn = document.querySelector(`.${rndColor}`); // Select the button based on the random color
    console.log(rndBtn);
    console.log(rndInx);
    console.log(rndColor);
    gameSeq.push(rndColor); // Add the random color to the game sequence

    gameFlash(rndBtn);// Flash the button
}

function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) { 
        if(userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000); // If the user sequence matches the game sequence, proceed to the next level after 1 second
        }
    }
    else {
        console.log("Wrong answer");
        h2.innerHTML = `Game Over! YOUR SCORE WAS <b>${level}</b> <br> Press Any Key to Restart`; // Update the heading to indicate game over
        document.querySelector("body").style.backgroundColor = "red"; // Change the background color to red
        setTimeout(function() {
            document.querySelector("body").style.backgroundColor = "#E27A53"; 
        },300); // Change the background color to red after 300ms
        reset(); // Reset the game
    }
}

    

function btnPress(){ // Function to handle button press
    let btn = this; // 'this' refers to the button that was clicked
    userFlash(btn); // Flash the button when pressed
    userColor = btn.getAttribute("id"); // Get the id of the button pressed
    userSeq.push(userColor); // Add the pressed button's color to the user's sequence
    checkAns(userSeq.length - 1); // Check the answer for the last pressed button
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    gameSeq = []; // Reset the game sequence
    userSeq = []; // Reset the user's sequence
    level = 0; // Reset the level
    started = false; // Set started to false to allow the game to start again
}