import * as THREE from "three";

const canvas = document.getElementById("canvas");

// create the scene

const scene = new THREE.Scene();
scene.background = new THREE.Color("#000000");


// add the camera

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

// add the object

const geometry = new THREE.DodecahedronGeometry();
const material = new THREE.MeshLambertMaterial({ color: "#4685F7", emissive: "#4685F7" });
const dodecahedron = new THREE.Mesh(geometry, material);
scene.add(dodecahedron);

const boxGeometry = new THREE.BoxGeometry(2, 0.1, 2);
const boxMaterial = new THREE.MeshLambertMaterial({ color: "#4685F7", emissive: "#4685F7" });
const box = new THREE.Mesh(boxGeometry, boxMaterial);
box.position.y = -1.5;
scene.add(box);

//light

const light = new THREE.DirectionalLight(0x9CDBA6, 1);
light.position.set(1, 1, 1);
scene.add(light);

// renderer

const renderer = new THREE.WebGLRenderer({ canvas: canvas });
renderer.setSize(window.innerWidth, window.innerHeight);

function animate() {
  requestAnimationFrame(animate);

  dodecahedron.rotation.x += 0.01;
  dodecahedron.rotation.y += 0.01;

  renderer.render(scene, camera);
}

animate();
