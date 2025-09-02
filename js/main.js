'use strict';

{
/*==========================
menu
==========================*/
    $(function(){
        $('.header__btn').on('click', function(){
            $('.nav').toggleClass('active');
        });

        $('.nav__btn, .nav__item a').on('click', function(){
            $('.nav').removeClass('active');
        });
    });

/*==========================
slideshow
==========================*/
    document.addEventListener('DOMContentLoaded', () => {
        const slides = document.querySelectorAll('.slide');
        let currentSlide = 0;

        function showNextSlide() {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }

        // 5秒ごとに切り替え
        setInterval(showNextSlide, 5000);
    });

/*==========================
star
==========================*/
      const starsContainer = document.querySelector('.stars');
      const starCount = 1000;

      for (let i = 0; i < starCount; i++) {
      const star = document.createElement('span');
      star.style.top = Math.random() * document.body.scrollHeight + 'px';
      star.style.left = Math.random() * window.innerWidth + 'px';
      const size = Math.random() * 2 + 1;
      star.style.width = size + 'px';
      star.style.height = size + 'px';
      star.style.background = 'white';
      star.style.borderRadius = '50%';
      const duration = Math.random() * 2 + 1;
      star.style.animation = `twinkle ${duration}s infinite alternate`;
      star.style.position = 'absolute';
      starsContainer.appendChild(star);
  }
}