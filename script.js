

const typingText = document.querySelector(".typing-text");
const wpmEl = document.getElementById("wpm");
const accuracyEl = document.getElementById("accuracy");
const timeEl = document.getElementById("time");
const restartBtn = document.querySelector(".restart-btn");

let timer = 60;
let interval;
let started = false;




let text = typingText.innerText;
console.log(text);
let characters = text.split("");

typingText.innerHTML = characters.map(char => `<span>${char}</span>`).join("");

const spans = document.querySelectorAll(".typing-text span");

let currentIndex = 0;
let correct = 0;
let totalTyped = 0;

document.addEventListener("keydown", handleTyping);

function handleTyping(e){

if(!started){
startTimer();
started = true;
}

let key = e.key;

let currentChar = spans[currentIndex].innerText;


if(key.length === 1){

totalTyped++;


if(key === currentChar){
spans[currentIndex].style.color = "hsl(140,63%,57%)";
correct++;
console.log(correct);
}else{
spans[currentIndex].style.color = "hsl(354,63%,57%)";
}

currentIndex++;

updateStats();

if(currentIndex >= spans.length){
endTest();
}

}

}

function startTimer(){

interval = setInterval(()=>{

timer--;
timeEl.innerText = timer;

if(timer === 0){
endTest();
}

},1000)

}

function updateStats(){

let minutes = (60 - timer) / 60;

let wpm = Math.round((correct / 5) / minutes);

if(!isFinite(wpm)) wpm = 0;

wpmEl.innerText = wpm;

let accuracy = Math.round((correct / totalTyped) * 100);

accuracyEl.innerText = accuracy + "%";

}

function endTest(){

clearInterval(interval);
document.removeEventListener("keydown", handleTyping);

}

restartBtn.addEventListener("click", ()=>{

location.reload();
console.log(location.reload());

});








