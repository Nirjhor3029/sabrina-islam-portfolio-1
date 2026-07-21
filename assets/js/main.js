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

  document.querySelectorAll('nav a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  var themeIcon = document.querySelector('nav button .material-symbols-outlined');
  if (themeIcon) {
    var html = document.documentElement;
    if (localStorage.getItem('theme') === 'light') {
      html.classList.remove('dark');
      themeIcon.textContent = 'light_mode';
    }
    themeIcon.parentElement.addEventListener('click', function () {
      var isDark = html.classList.toggle('dark');
      themeIcon.textContent = isDark ? 'dark_mode' : 'light_mode';
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
  }
});
