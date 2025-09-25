document.addEventListener('DOMContentLoaded', function () {
    // Find all slider containers
    const sliderContainers = document.querySelectorAll('.slider-container');

    sliderContainers.forEach((container) => {
        let currentIndex = 0; // Index to keep track of the current slide
        const slider = container.querySelector('.slider');
        const prevButton = container.querySelector('.prev');
        const nextButton = container.querySelector('.next');
        const totalCards = slider.children.length;
        const cardWidth = slider.children[0].clientWidth + 30; // 30 is the margin between cards
        const visibleCards = Math.floor(container.clientWidth / cardWidth); // Jumlah kartu yang terlihat dalam satu layar

        prevButton.addEventListener('click', () => {
            if (currentIndex > 0) {
                currentIndex--;
                slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            }
        });

        nextButton.addEventListener('click', () => {
            if (currentIndex < totalCards - visibleCards) {
                currentIndex++;
                slider.style.transform = `translateX(-${currentIndex * cardWidth}px)`;
            }
        });
    });
});
