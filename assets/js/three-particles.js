(function () {
  var container = document.getElementById('threejs-container');
  if (!container) return;
  var devicePixelRatio = window.devicePixelRatio || 1;
  var width = container.clientWidth || window.innerWidth;
  var height = container.clientHeight || window.innerHeight;
  var scene = new THREE.Scene();
  var camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
  var renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setSize(width, height);
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);

  var particlesCount = 1500;
  var positions = new Float32Array(particlesCount * 3);
  for (var i = 0; i < particlesCount * 3; i++) {
    positions[i] = (Math.random() - 0.5) * 15;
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

  camera.position.z = 5;

  function animate() {
    requestAnimationFrame(animate);
    points.rotation.y += 0.001;
    points.rotation.x += 0.0005;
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
