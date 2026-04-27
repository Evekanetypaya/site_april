window.addEventListener('scroll', () => {
    const awards = document.querySelectorAll('.award_item');
    awards.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        if (rect.top < window.innerHeight) {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
            item.style.transition = `all 0.5s ease ${index * 0.1}s`;
        }
    });
});
