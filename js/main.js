document.addEventListener('DOMContentLoaded', () => {
    const burgerToggle = document.getElementById('burger-toggle');

    document.querySelectorAll('.header__link').forEach(link => {
        link.addEventListener('click', () => {
            burgerToggle.checked = false;
        });
    });
});