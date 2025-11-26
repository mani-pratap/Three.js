// scene
const scene = new THREE.Scene();

// box || cube
const geometry = new THREE.BoxGeometry(2,2,2);
const material = new THREE.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);



// camera
const Aspect_size = {
  width: 900,
  height: 500,
};

const camera = new THREE.PerspectiveCamera(
  80,
  Aspect_size.width / Aspect_size.height
);

camera.position.z = 4
camera.position.x = 2

scene.add(camera);


// director || editor
const target = document.querySelector(".wbgl");

const renderer = new THREE.WebGLRenderer({ canvas: target });
renderer.setSize(Aspect_size.width, Aspect_size.height);
renderer.render(scene, camera);
