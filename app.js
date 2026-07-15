document.addEventListener('DOMContentLoaded', function() {
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -30px 0px'
    });
    reveals.forEach(el => observer.observe(el));
    document.querySelector('.hero')?.classList.add('visible');

    const modalOverlay = document.getElementById('modal-overlay');
    const modalImage = document.getElementById('modal-image');
    const modalClose = document.getElementById('modal-close');
    const openModalLinks = document.querySelectorAll('.open-modal');

    function openModal(src) {
        modalImage.src = src;
        modalOverlay.classList.add('active');
        modalOverlay.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        modalOverlay.classList.remove('active');
        modalOverlay.style.display = 'none';
        document.body.style.overflow = '';
        modalImage.src = '';
    }

    openModalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const imgSrc = this.getAttribute('href');
            openModal(imgSrc);
        });
    });

    modalOverlay.addEventListener('click', function(e) {
        if (e.target === modalOverlay || e.target === modalClose) {
            closeModal();
        }
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal();
        }
    });
});