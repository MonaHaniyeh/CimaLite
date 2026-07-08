document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.querySelector('.search input');
    const categoryButtons = document.querySelectorAll('.category-btn');
    const movieCards = document.querySelectorAll('.card');
    const header = document.querySelector('header');

    let currentCategory = 'all';
    let searchQuery = '';

    function filterMovies() {
        movieCards.forEach(card => {
            const movieTitle = card.querySelector('h3').textContent.toLowerCase();

            const movieCategories = (card.getAttribute('data-category') || '').toLowerCase(); 

            const matchesSearch = movieTitle.includes(searchQuery);
            const matchesCategory = currentCategory === 'all' || movieCategories.includes(currentCategory);

            if (matchesSearch && matchesCategory) {
                card.style.display = 'block';
               
                setTimeout(() => card.style.opacity = '1', 10);
            } else {
                card.style.opacity = '0';
                card.style.display = 'none';
            }
        });
    }

    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase().trim();
        filterMovies(); 
    });

    categoryButtons.forEach(button => {
        button.addEventListener('click', () => {
            document.querySelector('.category-btn.active').classList.remove('active');
            button.classList.add('active');
            currentCategory = button.getAttribute('data-category') || button.textContent.toLowerCase().trim();
            filterMovies();
        });
    });

    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            header.style.background = 'rgba(6, 9, 18, 0.9)';
            header.style.borderBottom = '1px solid rgba(255, 255, 255, 0.05)';
        } else {
            header.style.background = 'rgba(10, 15, 29, 0.25)';
            header.style.borderBottom = 'none';
        }
    });
});