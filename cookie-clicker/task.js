// Получаем элементы из HTML
const cookie = document.getElementById('cookie');
const counter = document.getElementById('counter');
const clickSpeedElement = document.getElementById('clickSpeed');

// Переменные для логики
let clickCount = 0;
let lastClickTime = null;
let clickSpeed = 0;

// Функция для обработки клика
cookie.addEventListener('click', () => {
    // Увеличиваем счётчик кликов
    clickCount++;
    counter.textContent = `Всего кликов: ${clickCount}`;

    // Меняем размер печеньки
    cookie.style.transform = 'scale(0.9)';
    setTimeout(() => {
        cookie.style.transform = 'scale(1)';
    }, 100);

    // Рассчитываем скорость клика
    const currentTime = new Date();
    if (lastClickTime) {
        const timeDiff = (currentTime - lastClickTime) / 1000; // Разница в секундах
        clickSpeed = 1 / timeDiff;
        clickSpeedElement.textContent = `Скорость клика: ${clickSpeed.toFixed(2)}`;
    }
    lastClickTime = currentTime;
});
