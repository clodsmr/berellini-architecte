document.addEventListener('DOMContentLoaded', function () {
  function initSwiper() {
    if (typeof Swiper === 'undefined') {
      setTimeout(initSwiper, 100); 
      return;
    }

    new Swiper('.hero-slider', {
      loop: true,
      autoplay: {
        delay: 4000,
        disableOnInteraction: false,
      },
      navigation: {
        nextEl: '.swiper-button-next', 
        prevEl: '.swiper-button-prev', 
      },
      effect: 'fade',
      speed: 800,
    });
  }

  initSwiper();
});

document.addEventListener('DOMContentLoaded', () => {
    // Swiper
    function initSwiper() {
        if (typeof Swiper === 'undefined') {
            setTimeout(initSwiper, 100);
            return;
        }
        new Swiper('.hero-slider', {
            loop: true,
            autoplay: { delay: 4000, disableOnInteraction: false },
            navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
            effect: 'fade',
            speed: 800,
        });
    }
    initSwiper();

    // Portfolio hover (escludendo .empty)
    const portfolioItems = document.querySelectorAll('.portfolio-item:not(.empty)');

    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', () => {
            portfolioItems.forEach(i => { if (i !== item) i.style.opacity = '0.4'; });
        });
        item.addEventListener('mouseleave', () => {
            portfolioItems.forEach(i => i.style.opacity = '1');
        });
    });
});


document.addEventListener('DOMContentLoaded', function() {
    new Swiper('.more-projects-swiper', {
        slidesPerView: 3,
        spaceBetween: 30,
        navigation: {
            nextEl: '.more-projects-next',
            prevEl: '.more-projects-prev',
        },
        loop: true,
        breakpoints: {
            0: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 }
        }
    });
});



document.querySelectorAll('.back-to-top a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        target.scrollIntoView({ behavior: 'smooth' });
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const swiperModal = document.querySelector('.swiper-modal');
    let swiperInstance;

    document.querySelectorAll('.project-gallery-item img').forEach((img, index) => {
        img.dataset.index = index; // assegna l'indice per initialSlide

        img.addEventListener('click', function() {
            swiperModal.style.display = 'flex';
            document.body.classList.add('modal-open');

            const startIndex = parseInt(this.dataset.index);

            if(swiperInstance) swiperInstance.destroy(true,true);

            swiperInstance = new Swiper('.swiper-container', {
                initialSlide: startIndex,
                navigation: {
                    nextEl: '.swiper-button-next',
                    prevEl: '.swiper-button-prev',
                },
                pagination: {
                    el: '.swiper-pagination',
                    type: 'bullets',
                    clickable: true
                },
                loop: true
            });
        });
    });

    // Chiudi modal al click fuori
    swiperModal.addEventListener('click', function(e){
        if(e.target === this){
            swiperModal.style.display = 'none';
            document.body.classList.remove('modal-open');
        }
    });

    // Frecce tastiera
    document.addEventListener('keydown', function(e) {
        if(!swiperModal.style.display || swiperModal.style.display === 'none') return;

        if(swiperInstance) {
            if(e.key === 'ArrowLeft') swiperInstance.slidePrev();
            if(e.key === 'ArrowRight') swiperInstance.slideNext();
            if(e.key === 'Escape') {
                swiperModal.style.display = 'none';
                document.body.classList.remove('modal-open');
            }
        }
    });
});




