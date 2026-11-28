let homeScore = document.getElementById("home-score")
let awayScore = document.getElementById("away-score")

let homePoints = 0;
let awayPoints = 0;

function hPlusOne(){
    homePoints +=1;
    homeScore.textContent = homePoints
}
function hPlusTwo(){
    homePoints +=2;
    homeScore.textContent = homePoints
}
function hPlusThree(){
    homePoints +=3;
    homeScore.textContent = homePoints
}

function aPlusOne(){
    awayPoints +=1;
    awayScore.textContent = awayPoints
}
function aPlusTwo(){
    awayPoints +=2;
    awayScore.textContent = awayPoints
}
function aPlusThree(){
    awayPoints +=3;
    awayScore.textContent = awayPoints
}

function resetGame(){
    awayPoints=0;
    homePoints = 0;
    homeScore.textContent=0;
    awayScore.textContent=0;   
}