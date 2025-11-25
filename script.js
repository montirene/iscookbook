document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('nav');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            menuToggle.innerHTML = navMenu.classList.contains('open') ? '✕' : '☰';
        });
    }

    const book = document.querySelector('.book');
    if (!book) return;

    const pages = Array.from(document.querySelectorAll('.page'));
    const prevButton = document.querySelector('.prev-button');
    const nextButton = document.querySelector('.next-button');

    let currentPageIndex = 0;
    const totalPages = pages.length / 2;

    function updateBookState() {
        pages.forEach((page, index) => {
            if (index < currentPageIndex * 2) {
                page.classList.add('flipped');
            } else {
                page.classList.remove('flipped');
            }

            if (index >= currentPageIndex * 2 && index < (currentPageIndex + 1) * 2) {
                 page.style.zIndex = 50;
            } else {
                 page.style.zIndex = 40;
            }
        });

        book.classList.toggle('can-flip-prev', currentPageIndex > 0);
        book.classList.toggle('can-flip-next', currentPageIndex < totalPages - 1);
    }

    function flipNext() {
        if (currentPageIndex < totalPages - 1) {
            currentPageIndex++;
            updateBookState();
        }
    }

    function flipPrev() {
        if (currentPageIndex > 0) {
            currentPageIndex--;
            updateBookState();
        }
    }

    prevButton.addEventListener('click', flipPrev);
    nextButton.addEventListener('click', flipNext);

    updateBookState();
});