let score = 0;
let time = 10;
let timer;

const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const clickBtn = document.getElementById("clickBtn");

clickBtn.disabled = true;

clickBtn.onclick = () => {
    score++;
    scoreDisplay.textContent = score;
};

function startGame() {
    score = 0;
    time = 10;

    scoreDisplay.textContent = score;
    timeDisplay.textContent = time;

    clickBtn.disabled = false;

    timer = setInterval(() => {
        time--;
        timeDisplay.textContent = time;

        if (time === 0) {
            clearInterval(timer);
            clickBtn.disabled = true;
            alert("انتهى الوقت! نتيجتك: " + score);
        }
    }, 1000);
}