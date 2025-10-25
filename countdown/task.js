let secondsLeft = parseInt(document.getElementById('timer').textContent);

function updateTimer() {
    if (secondsLeft > 0) {
        secondsLeft--;
        document.getElementById('timer').textContent = secondsLeft;
    } else {
        clearInterval(timerInterval);
        alert("Вы выиграли в конкурсе!");
    }
}


let timerInterval = setInterval(updateTimer, 1000);
