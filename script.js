document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Валидация и отправка формы контактов
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    contactForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Предотвращаем перезагрузку страницы

        const name = document.getElementById('userName').value.trim();
        const email = document.getElementById('userEmail').value.trim();
        const message = document.getElementById('userMessage').value.trim();

        // Простая проверка полей
        if (!name || !email || !message) {
            formMessage.style.color = '#fc8181'; // Красный цвет ошибки
            formMessage.textContent = 'Пожалуйста, заполните все поля формы.';
            return;
        }

        // Имитация успешной отправки
        formMessage.style.color = '#68d391'; // Зеленый цвет успеха
        formMessage.textContent = `Спасибо, ${name}! Ваше сообщение успешно "отправлено".`;
        
        // Очищаем форму
        contactForm.reset();
    });

    // 2. Анимация появления карточек услуг при прокрутке (Intersection Observer)
    const animItems = document.querySelectorAll('.anim-item');

    const observerOptions = {
        root: null, // отслеживаем относительно вьюпорта браузера
        threshold: 0.1 // анимация сработает, когда 10% карточки появится на экране
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('show');
                observer.unobserve(entry.target); // Отключаем слежку после показа
            }
        });
    }, observerOptions);

    animItems.forEach(item => {
        observer.observe(item);
    });
});
