(function () {

  /* ---- 1. Cursor Glow (inside hero section) ---- */
  var hero = document.querySelector('section');
  if (hero) {
    var glow = document.createElement('div');
    glow.style.cssText = 'position:absolute;pointer-events:none;inset:0;z-index:1;background:radial-gradient(600px circle at 50% 50%,rgba(168,85,247,0.15) 0%,transparent 70%);transition:opacity 0.4s';
    glow.style.background = 'radial-gradient(600px circle at 50% 50%,rgba(168,85,247,0.15) 0%,transparent 70%)';
    hero.appendChild(glow);

    var cx = window.innerWidth / 2, cy = window.innerHeight / 2;
    var gx = cx, gy = cy;

    document.addEventListener('mousemove', function (e) {
      cx = e.clientX;
      cy = e.clientY;
    });

    function animateGlow() {
      gx += (cx - gx) * 0.08;
      gy += (cy - gy) * 0.08;
      var r = hero.getBoundingClientRect();
      glow.style.background = 'radial-gradient(600px circle at ' + (gx - r.left) + 'px ' + (gy - r.top) + 'px,rgba(168,85,247,0.15) 0%,transparent 70%)';
      requestAnimationFrame(animateGlow);
    }
    animateGlow();
  }

  /* ---- 2. 3D Tilt on glass cards ---- */
  var cards = document.querySelectorAll('.glass-card');
  cards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      var x = e.clientX - r.left;
      var y = e.clientY - r.top;
      var mx = (x / r.width - 0.5) * 2;
      var my = (y / r.height - 0.5) * -2;
      var deg = Math.min(12, Math.sqrt(mx * mx + my * my) * 8);
      card.style.transform = 'perspective(800px) rotateX(' + (my * deg) + 'deg) rotateY(' + (mx * deg) + 'deg) scale3d(1.02,1.02,1.02)';
    });
    card.addEventListener('mouseleave', function () {
      card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) scale3d(1,1,1)';
      card.style.transition = 'transform 0.5s ease';
      setTimeout(function () { card.style.transition = ''; }, 500);
    });
  });

})();
