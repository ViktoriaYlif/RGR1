document.addEventListener('DOMContentLoaded', () => {
    
    // 5.1 Переключатель темы
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Проверка сохраненной темы
    if (localStorage.getItem('theme') === 'dark') {
        body.classList.add('dark-theme');
        themeToggle.textContent = '☀️ Тема';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('dark-theme');
            if (body.classList.contains('dark-theme')) {
                localStorage.setItem('theme', 'dark');
                themeToggle.textContent = '☀️ Тема';
            } else {
                localStorage.setItem('theme', 'light');
                themeToggle.textContent = '🌙 Тема';
            }
        });
    }

    // 5.2 Модальное окно (только на странице каталога)
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close-modal');
    const buyButtons = document.querySelectorAll('.buy-btn');
    const modalDogName = document.getElementById('modal-dog-name');

    if (buyButtons.length > 0) {
        buyButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const dogName = btn.getAttribute('data-name');
                modalDogName.textContent = dogName;
                modal.style.display = 'block';
            });
        });

        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.style.display = 'none';
            }
        });
        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }

    // 5.3 Валидация формы (только на странице контактов)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        const nameInput = document.getElementById('name');
        const emailInput = document.getElementById('email');
        const phoneInput = document.getElementById('phone');
        const messageInput = document.getElementById('message');
        const agreeCheckbox = document.getElementById('agree');
        
        // Range output update
        const budgetRange = document.getElementById('budget');
        const budgetOutput = document.getElementById('budget-output');
        if(budgetRange) {
            budgetRange.addEventListener('input', () => {
                budgetOutput.value = budgetRange.value;
            });
        }

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;

            // Сброс ошибок
            document.querySelectorAll('.error-msg').forEach(el => el.style.display = 'none');
            document.querySelectorAll('input, textarea').forEach(el => el.classList.remove('input-error'));

            // Имя
            if (nameInput.value.trim().length < 2) {
                showError('name-error', nameInput);
                isValid = false;
            }

            // Email
            const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRe.test(emailInput.value)) {
                showError('email-error', emailInput);
                isValid = false;
            }

            // Телефон (простая проверка на цифры и длину)
            const phoneRe = /^\+?[0-9]{10,15}$/;
            if (!phoneRe.test(phoneInput.value.replace(/[\s()-]/g, ''))) {
                showError('phone-error', phoneInput);
                isValid = false;
            }

            // Сообщение
            if (messageInput.value.trim().length < 10) {
                showError('message-error', messageInput);
                isValid = false;
            }

            // Согласие
            if (!agreeCheckbox.checked) {
                document.getElementById('agree-error').textContent = 'Необходимо согласие';
                document.getElementById('agree-error').style.display = 'block';
                isValid = false;
            }

            if (isValid) {
                alert('Заявка успешно отправлена! Мы свяжемся с вами.');
                contactForm.reset();
            }
        });

        function showError(errorId, inputElement) {
            const errorEl = document.getElementById(errorId);
            errorEl.textContent = 'Заполните корректно';
            errorEl.style.display = 'block';
            inputElement.classList.add('input-error');
        }
    }

    // 5.4 Слайдер галереи
    const track = document.getElementById('slider-track');
    if (track) {
        const slides = track.querySelectorAll('img');
        let index = 0;
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');

        function updateSlider() {
            track.style.transform = `translateX(-${index * 100}%)`;
        }

        nextBtn.addEventListener('click', () => {
            index = (index + 1) % slides.length;
            updateSlider();
        });

        prevBtn.addEventListener('click', () => {
            index = (index - 1 + slides.length) % slides.length;
            updateSlider();
        });

        // Автопрокрутка
        setInterval(() => {
            index = (index + 1) % slides.length;
            updateSlider();
        }, 5000);
    }

    // 5.5 Фильтрация каталога
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            const cards = document.querySelectorAll('.dog-card');
            
            cards.forEach(card => {
                const title = card.querySelector('h3').textContent.toLowerCase();
                if (title.includes(term)) {
                    card.style.display = 'flex';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    }

    // 5.6 Калькулятор (на главной)
    const calcBtn = document.getElementById('calc-btn');
    if (calcBtn) {
        calcBtn.addEventListener('click', () => {
            const size = document.getElementById('dog-size').value;
            const food = document.getElementById('food-type').value;
            let baseCost = 0;

            // Базовая стоимость еды
            if (food === 'dry') baseCost = 3000;
            else baseCost = 6000;

            // Коэффициент размера
            let multiplier = 1;
            if (size === 'medium') multiplier = 1.5;
            if (size === 'large') multiplier = 2.5;

            const total = Math.round(baseCost * multiplier);
            document.getElementById('calc-result').textContent = `Примерная стоимость: ${total.toLocaleString('ru-RU')} ₽/мес`;
        });
    }
});