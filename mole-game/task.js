// Получаем элементы из HTML
const killedElement = document.getElementById('killed');
const missedElement = document.getElementById('missed');

// Переменные для логики игры
let killed = 0;
let missed = 0;

// Функция для получения лунки по индексу
function getHole(index) {
    return document.getElementById(`hole${index}`);
}

// Функция для завершения игры
function endGame(isWin) {
    if (isWin) {
        alert('Победа! Вы убили 10 кротов!');
    } else {
        alert('Поражение! Вы промахнулись 5 раз.');
    }
    killed = 0;
    missed = 0;
    killedElement.textContent = killed;
    missedElement.textContent = missed;
}

// Функция для обработки клика по лунке
function handleHoleClick(event) {
    const hole = event.target;
    if (hole.classList.contains('hole_has-mole')) {
        // Убиваем крота
        killed++;
        killedElement.textContent = killed;
        if (killed === 10) {
            endGame(true);
        }
    } else {
        // Промах
        missed++;
        missedElement.textContent = missed;
        if (missed === 5) {
            endGame(false);
        }
    }
    hole.classList.remove('hole_has-mole');
}

// Регистрируем обработчики событий для всех лунок
for (let i = 1; i <= 9; i++) {
    const hole = getHole(i);
    hole.addEventListener('click', handleHoleClick);
}

// Функция для случайного появления крота
function showRandomMole() {
    const holes = document.querySelectorAll('.hole');
    const randomIndex = Math.floor(Math.random() * holes.length);
    const randomHole = holes[randomIndex];

    // Удаляем класс крота у всех лунок
    holes.forEach(hole => hole.classList.remove('hole_has-mole'));

    // Добавляем класс крота к случайной лунке
    randomHole.classList.add('hole_has-mole');
}

// Запускаем появление крота каждые 1000 мс
setInterval(showRandomMole, 1000);
