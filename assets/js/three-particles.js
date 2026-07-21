(function () {
  var container = document.getElementById('threejs-container');
  if (!container) return;

  var width = container.clientWidth || window.innerWidth;
  var height = container.clientHeight || window.innerHeight;
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  container.appendChild(renderer.domElement);

  var count = 1500;
  var spread = 12;
  var positions = new Float32Array(count * 3);
  var orig = new Float32Array(count * 3);
  var phases = new Float32Array(count);

  for (var i = 0; i < count; i++) {
    var i3 = i * 3;
    var x = (Math.random() - 0.5) * spread;
    var y = (Math.random() - 0.5) * spread;
    var z = (Math.random() - 0.5) * spread * 0.5;
    positions[i3] = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = z;
    orig[i3] = x;
    orig[i3 + 1] = y;
    orig[i3 + 2] = z;
    phases[i] = Math.random() * Math.PI * 2;
  }

  var geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  var material = new THREE.PointsMaterial({
    color: 0xA855F7,
    size: 0.05,
    transparent: true,
    opacity: 0.8
  });
  var points = new THREE.Points(geometry, material);
  scene.add(points);

  camera.position.z = 6;

  var mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', function (e) {
    mouseX = (e.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
  });
  document.addEventListener('touchmove', function (e) {
    var t = e.touches[0];
    mouseX = (t.clientX / window.innerWidth) * 2 - 1;
    mouseY = -(t.clientY / window.innerHeight) * 2 + 1;
  }, { passive: true });

  var posAttr = geometry.attributes.position;

  function animate() {
    requestAnimationFrame(animate);

    var mx = mouseX * 5;
    var my = mouseY * 4;
    var t = Date.now() * 0.001;

    for (var i = 0; i < count; i++) {
      var i3 = i * 3;
      var p = phases[i];

      var floatX = Math.sin(t * 0.8 + p) * 0.12;
      var floatY = Math.cos(t * 0.6 + p * 1.3) * 0.12;
      var floatZ = Math.sin(t * 0.4 + p * 0.7) * 0.08;

      var tx = orig[i3] + floatX;
      var ty = orig[i3 + 1] + floatY;
      var tz = orig[i3 + 2] + floatZ;

      var dx = mx - tx;
      var dy = my - ty;
      var dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < 3) {
        var strength = (1 - dist / 3) * 0.4;
        tx += dx * strength;
        ty += dy * strength;
      }

      positions[i3] += (tx - positions[i3]) * 0.04;
      positions[i3 + 1] += (ty - positions[i3 + 1]) * 0.04;
      positions[i3 + 2] += (tz - positions[i3 + 2]) * 0.02;
    }

    posAttr.needsUpdate = true;
    renderer.render(scene, camera);
  }

  window.addEventListener('resize', function () {
    var w = container.clientWidth || window.innerWidth;
    var h = container.clientHeight || window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  animate();
})();
