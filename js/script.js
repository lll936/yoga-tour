document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Анимация появления блоков при скролле (Intersection Observer)
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeInOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };
    
    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Отключаем наблюдение после появления, чтобы не тратить ресурсы
                observer.unobserve(entry.target);
            }
        });
    }, fadeInOptions);
    
    fadeElements.forEach(element => {
        fadeInObserver.observe(element);
    });

    // 2. Логика работы Аккордеона
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    accordionHeaders.forEach(header => {
        header.addEventListener('click', function() {
            const parentItem = this.parentElement;
            const content = this.nextElementSibling;
            
            // Переключаем класс активного состояния для иконки
            parentItem.classList.toggle('active');
            
            if (parentItem.classList.contains('active')) {
                // Плавное раскрытие
                content.style.maxHeight = content.scrollHeight + "px";
            } else {
                // Плавное закрытие
                content.style.maxHeight = null;
            }
        });
    });
    
});