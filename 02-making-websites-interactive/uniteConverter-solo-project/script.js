
/*
1 meter = 3.281 feet
1 liter = 0.264 gallon
1 kilogram = 2.204 pound
*/

let inputNumber = document.getElementById("input");
const convertBtn = document.getElementById("convert-btn");
let lengthResult = document.getElementById("lengthResult");
let volumeResult = document.getElementById("volumeResult");
let massResult = document.getElementById("massResult");



function lengthCalculator() {
    lengthResult.textContent = `${inputNumber} meters = ${(3.281 * inputNumber).toFixed(3)} feet | ${inputNumber} feet = ${(inputNumber / 3.281).toFixed(3)} meters`
}

function volumeCalculator() {
    volumeResult.textContent = `${inputNumber} liter = ${(0.264 * inputNumber).toFixed(3)} gallon | ${inputNumber} gallon = ${(inputNumber / 0.264).toFixed(3)} liter`
}

function massCalculator() {
    massResult.textContent = `${inputNumber} kilogram = ${(2.204 * inputNumber).toFixed(3)} pound | ${inputNumber} pound = ${(inputNumber / 2.204).toFixed(3)} kilogram`
}




convertBtn.addEventListener("click", function () {
    inputNumber = Number(document.getElementById("input").value);
    lengthCalculator()
    volumeCalculator()
    massCalculator()
    console.log(inputNumber)
})