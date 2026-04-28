// ================= AUTH =================
function login() {
    let username = document.getElementById("username")?.value;

    if (!username) {
        alert("Enter username");
        return;
    }

    localStorage.setItem("currentUser", username);
    window.location.href = "game.html";
}

function register() {
    let username = document.getElementById("newUser")?.value;

    if (!username) {
        alert("Enter username");
        return;
    }

    localStorage.setItem("currentUser", username);
    alert("Registered successfully");
    window.location.href = "game.html";
}

function goToRegister() {
    window.location.href = "register.html";
}

function logout() {
    localStorage.removeItem("currentUser");
    window.location.href = "index.html";
}

// ================= LOGIN CHECK =================
let grid = document.getElementById("grid");
let user = localStorage.getItem("currentUser");

if (grid && !user) {
    alert("Please login first");
    window.location.href = "index.html";
}

// ================= GAME =================
let targetColor = "";
let score = 0;
let time = 30;
let timer;

let colors = [
    'red','orange','blue','green','black','grey','hotpink','purple',
    'white','yellow','lightgreen','maroon','khaki','brown','navy','indigo'
];

const targetColorDisplay = document.getElementById("target-color");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");

function shuffleArray(arr){
    for(let i = arr.length - 1; i > 0; i--){
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

function createGrid(){
    if(!grid) return;

    grid.innerHTML = "";
    colors = shuffleArray(colors);

    targetColor = colors[Math.floor(Math.random() * colors.length)];
    if(targetColorDisplay) targetColorDisplay.textContent = targetColor;

    colors.forEach((color)=>{
        const box = document.createElement("div");
        box.className = "color-box";
        box.style.backgroundColor = color;

        box.onclick = () => handleClick(color);

        grid.appendChild(box);
    });
}

function handleClick(clickedColor){
    if(clickedColor === targetColor){
        score++;
        if(scoreDisplay) scoreDisplay.textContent = score;
        createGrid();
    }
}

function startGame(){
    score = 0;
    time = 30;

    if(scoreDisplay) scoreDisplay.textContent = score;
    if(timeDisplay) timeDisplay.textContent = time;

    createGrid();

    clearInterval(timer);

    timer = setInterval(()=>{
        time--;
        if(timeDisplay) timeDisplay.textContent = time;

        if(time === 0){
            clearInterval(timer);
            alert("⏳Time's up! Score: " + score);
            saveScore(score);
            showLeaderboard();
        }
    },1000);
}

// ================= SCORE =================
function saveScore(score){
    let user = localStorage.getItem("currentUser");
    if(!user) return;

    let scores = JSON.parse(localStorage.getItem("scores")) || [];
    scores.push({user, score});

    localStorage.setItem("scores", JSON.stringify(scores));
}

// ================= LEADERBOARD =================
function showLeaderboard(){
    let scores = JSON.parse(localStorage.getItem("scores")) || [];

    scores.sort((a,b)=>b.score-a.score);

    let board = document.getElementById("leaderboard");
    if(!board) return;

    board.innerHTML = "<h3>🏆 Leaderboard</h3>";

    scores.slice(0,5).forEach(s=>{
        board.innerHTML += `<p>${s.user}: ${s.score}</p>`;
    });
}

showLeaderboard();

// ================= THEME =================
let darkButton = document.getElementById("dark");
let lightButton = document.getElementById("light");

let savedTheme = localStorage.getItem("theme");

if(savedTheme === "dark") darkMode();
else lightMode();

if(lightButton){
    lightButton.onclick = () => {
        localStorage.setItem("theme","light");
        lightMode();
    };
}

if(darkButton){
    darkButton.onclick = () => {
        localStorage.setItem("theme","dark");
        darkMode();
    };
}

function lightMode(){
    document.body.style.backgroundColor = "#f0f0f0";

    let gc = document.querySelector(".game-container");
    if(gc){
        gc.style.backgroundColor = "white";
        gc.style.color = "black";
    }
}

function darkMode(){
    document.body.style.backgroundColor = "#333";

    let gc = document.querySelector(".game-container");
    if(gc){
        gc.style.backgroundColor = "black";
        gc.style.color = "white";
    }
}