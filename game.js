
let scene, camera, renderer;
let player;
let started = false;
let velocityY = 0;
let jumping = false;
let moveX = 0;
let moveZ = 0;

const clock = new THREE.Clock();

function init() {
  if (!window.THREE) {
    document.getElementById("loading").innerHTML =
      "<h1>Erreur de chargement</h1><p>Impossible de charger le moteur 3D. Vérifie ta connexion Internet.</p>";
    return;
  }

  scene = new THREE.Scene();
  scene.background = new THREE.Color(0x87ceeb);
  scene.fog = new THREE.Fog(0x87ceeb, 30, 120);

  camera = new THREE.PerspectiveCamera(
    70,
    window.innerWidth / window.innerHeight,
    0.1,
    500
  );

  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  document.body.appendChild(renderer.domElement);

  scene.add(new THREE.HemisphereLight(0xffffff, 0x526b45, 2));

  const sun = new THREE.DirectionalLight(0xffffff, 2);
  sun.position.set(20, 40, 20);
  scene.add(sun);

  createWorld();
  createPlayer();
  createControls();

  camera.position.set(0, 5, 9);
  camera.lookAt(player.position);

  document.getElementById("loading").style.display = "none";
  document.getElementById("game").style.display = "block";

  animate();
}

function createWorld() {
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(300, 300),
    new THREE.MeshStandardMaterial({ color: 0x4b8b3b })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const road = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 300),
    new THREE.MeshStandardMaterial({ color: 0x555555 })
  );
  road.rotation.x = -Math.PI / 2;
  road.position.y = 0.02;
  scene.add(road);

  for (let i = 0; i < 50; i++) {
    const x = (Math.random() - 0.5) * 100;
    const z = (Math.random() - 0.5) * 200;

    if (Math.abs(x) < 9) continue;

    const trunk = new THREE.Mesh(
      new THREE.CylinderGeometry(0.3, 0.4, 2, 8),
      new THREE.MeshStandardMaterial({ color: 0x704020 })
    );
    trunk.position.set(x, 1, z);
    scene.add(trunk);

    const leaves = new THREE.Mesh(
      new THREE.SphereGeometry(1.7, 8, 8),
      new THREE.MeshStandardMaterial({ color: 0x176b32 })
    );
    leaves.position.set(x, 3, z);
    scene.add(leaves);
  }

  for (let i = 0; i < 12; i++) {
    const building = new THREE.Mesh(
      new THREE.BoxGeometry(5, 6, 5),
      new THREE.MeshStandardMaterial({ color: 0xc69b68 })
    );

    building.position.set(
      i % 2 === 0 ? -18 : 18,
      3,
      -20 - i * 12
    );
    scene.add(building);
  }
}


function createPlayer() {
  player = new THREE.Group();

  const skin = new THREE.MeshStandardMaterial({ color: 0x713f25 });
  const shirt = new THREE.MeshStandardMaterial({ color: 0x111111 });
  const jeans = new THREE.MeshStandardMaterial({ color: 0x244c91 });
  const shoes = new THREE.MeshStandardMaterial({ color: 0xffffff });
  const black = new THREE.MeshStandardMaterial({ color: 0x080808 });

  function part(geometry, material, x, y, z) {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    player.add(mesh);
    return mesh;
  }

  // Tête
  part(new THREE.SphereGeometry(0.38, 24, 24), skin, 0, 2.2, 0);

  // Cheveux
  part(new THREE.SphereGeometry(0.39, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), black, 0, 2.34, 0);

  // Yeux
  part(new THREE.SphereGeometry(0.045, 12, 12), black, -0.14, 2.23, -0.34);
  part(new THREE.SphereGeometry(0.045, 12, 12), black, 0.14, 2.23, -0.34);

  // Corps : t-shirt noir
  part(new THREE.BoxGeometry(0.85, 1, 0.48), shirt, 0, 1.35, 0);

  // Logo HASTA
  const logo = part(
    new THREE.BoxGeometry(0.32, 0.12, 0.015),
    new THREE.MeshStandardMaterial({ color: 0x00e676 }),
    0, 1.5, -0.25
  );

  // Bras
  part(new THREE.CylinderGeometry(0.13, 0.14, 0.8, 12), shirt, -0.55, 1.4, 0);
  part(new THREE.CylinderGeometry(0.13, 0.14, 0.8, 12), shirt, 0.55, 1.4, 0);

  // Mains
  part(new THREE.SphereGeometry(0.13, 12, 12), skin, -0.55, 0.95, 0);
  part(new THREE.SphereGeometry(0.13, 12, 12), skin, 0.55, 0.95, 0);

  // Jambes : jean bleu
  part(new THREE.BoxGeometry(0.32, 0.85, 0.38), jeans, -0.22, 0.42, 0);
  part(new THREE.BoxGeometry(0.32, 0.85, 0.38), jeans, 0.22, 0.42, 0);

  // Baskets
  part(new THREE.BoxGeometry(0.38, 0.18, 0.58), shoes, -0.22, 0.08, -0.08);
  part(new THREE.BoxGeometry(0.38, 0.18, 0.58), shoes, 0.22, 0.08, -0.08);

  scene.add(player);
}

}

function createControls() {
  const joystick = document.getElementById("joystick");
  const stick = document.getElementById("stick");

  let active = false;

  joystick.addEventListener("pointerdown", e => {
    active = true;
    joystick.setPointerCapture(e.pointerId);
    updateJoystick(e);
  });

  joystick.addEventListener("pointermove", e => {
    if (active) updateJoystick(e);
  });

  function updateJoystick(e) {
    const rect = joystick.getBoundingClientRect();
    let dx = e.clientX - (rect.left + rect.width / 2);
    let dy = e.clientY - (rect.top + rect.height / 2);

    const distance = Math.min(35, Math.hypot(dx, dy));
    const angle = Math.atan2(dy, dx);

    dx = Math.cos(angle) * distance;
    dy = Math.sin(angle) * distance;

    stick.style.transform = `translate(${dx}px, ${dy}px)`;
    moveX = dx / 35;
    moveZ = dy / 35;
  }

  function stopJoystick() {
    active = false;
    moveX = 0;
    moveZ = 0;
    stick.style.transform = "translate(0,0)";
  }

  joystick.addEventListener("pointerup", stopJoystick);
  joystick.addEventListener("pointercancel", stopJoystick);

  document.getElementById("jumpButton").addEventListener("click", jump);

  document.getElementById("startButton").addEventListener("click", () => {
    started = true;
    document.getElementById("mission").style.display = "none";
    document.getElementById("status").textContent = "Mission active";
  });
}

function jump() {
  if (!jumping && started) {
    velocityY = 8;
    jumping = true;
  }
}

function animate() {
  requestAnimationFrame(animate);

  const delta = Math.min(clock.getDelta(), 0.05);

  if (started) {
    player.position.x += moveX * 7 * delta;
    player.position.z += moveZ * 7 * delta;

    player.position.x = THREE.MathUtils.clamp(player.position.x, -140, 140);
    player.position.z = THREE.MathUtils.clamp(player.position.z, -140, 140);

    if (moveX !== 0 || moveZ !== 0) {
      player.rotation.y = Math.atan2(moveX, moveZ);
    }

    if (jumping) {
      player.position.y += velocityY * delta;
      velocityY -= 20 * delta;

      if (player.position.y <= 0) {
        player.position.y = 0;
        velocityY = 0;
        jumping = false;
      }
    }
  }

  const target = new THREE.Vector3(
    player.position.x,
    player.position.y + 5,
    player.position.z + 9
  );

  camera.position.lerp(target, 0.08);
  camera.lookAt(
    player.position.x,
    player.position.y + 1,
    player.position.z
  );

  renderer.render(scene, camera);
}

window.addEventListener("resize", () => {
  if (!camera || !renderer) return;

  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

init();
          
