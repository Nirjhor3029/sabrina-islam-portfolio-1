document.addEventListener('DOMContentLoaded', function () {
  const preloader = document.getElementById('preloader');
  preloader.style.opacity = '0';
  setTimeout(function () {
    preloader.style.visibility = 'hidden';
  }, 800);

  AOS.init({
    duration: 1000,
    once: true,
    offset: 100,
    easing: 'ease-out-cubic'
  });

  new Typed('#typed-roles', {
    strings: ['Software Engineer', 'Full Stack Developer', 'Problem Solver', 'Tech Enthusiast'],
    typeSpeed: 50,
    backSpeed: 30,
    loop: true,
    backDelay: 2000
  });

  window.addEventListener('scroll', function () {
    var nav = document.querySelector('nav');
    if (window.scrollY > 50) {
      nav.classList.add('h-16', 'bg-surface/95');
      nav.classList.remove('h-20');
    } else {
      nav.classList.add('h-20');
      nav.classList.remove('h-16', 'bg-surface/95');
    }
  });
});
