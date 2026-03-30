document.addEventListener('DOMContentLoaded', () => {
    // Scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Run once
            }
        });
    }, observerOptions);

    // Get all elements with fade-up class and observe them
    const animatedElements = document.querySelectorAll('.fade-up');
    animatedElements.forEach((el) => {
        observer.observe(el);
    });



    // Set dynamic current year in footer
    const currentYearElem = document.getElementById('current-year');
    if(currentYearElem) {
        currentYearElem.textContent = new Date().getFullYear();
    }
});
