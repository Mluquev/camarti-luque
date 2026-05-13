import * as THREE from 'three';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb); // Cielo azul

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 8;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Iluminación
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);

const pointLight = new THREE.PointLight(0xffffff, 0.8);
pointLight.position.set(5, 5, 5);
pointLight.castShadow = true;
scene.add(pointLight);

// Grupo para la caja de leche
const roseGroup = new THREE.Group();
scene.add(roseGroup);

// Grupo para la rosa
const roseGroup = new THREE.Group();
scene.add(roseGroup);

// Define la estructura de voxels de una rosa de Minecraft
// Usamos coordenadas (x, y, z) como claves y color como valor
const voxelSize = 0.3;
const voxelData = {};

// Colores de Minecraft
const rojoFlor = 0xff0000;    // Rojo puro para la flor
const verdeOscuro = 0x228B22; // Verde oscuro para el tallo
const verdeSemilla = 0x32CD32; // Verde lima para detalles

// Tallo (eje vertical verde)
for (let y = 0; y < 8; y++) {
  voxelData[`2,${y},2`] = verdeOscuro;
  voxelData[`2,${y},3`] = verdeOscuro;
}

// Base del tallo (hojas inferiores)
voxelData[`1,2,2`] = verdeSemilla;
voxelData[`1,2,3`] = verdeSemilla;
voxelData[`1,3,2`] = verdeSemilla;
voxelData[`1,3,3`] = verdeOscuro;
voxelData[`3,2,2`] = verdeSemilla;
voxelData[`3,2,3`] = verdeOscuro;
voxelData[`3,3,2`] = verdeSemilla;
voxelData[`3,3,3`] = verdeSemilla;

// Centro de la flor (parte roja superior)
const centerX = 2;
const centerY = 8;
const centerZ = 2.5;

// Estructura de la flor - pétalos en forma de cruz 3D
// Centro
voxelData[`${centerX},${centerY},${Math.floor(centerZ)}`] = rojoFlor;
voxelData[`${centerX},${centerY},${Math.ceil(centerZ)}`] = rojoFlor;

// Pétalos hacia los lados (X)
voxelData[`1,8,2`] = rojoFlor;
voxelData[`1,8,3`] = rojoFlor;
voxelData[`3,8,2`] = rojoFlor;
voxelData[`3,8,3`] = rojoFlor;

// Pétalos hacia adelante y atrás (Z)
voxelData[`2,8,1`] = rojoFlor;
voxelData[`2,8,4`] = rojoFlor;

// Segunda capa de pétalos (arriba)
voxelData[`2,9,2`] = rojoFlor;
voxelData[`2,9,3`] = rojoFlor;
voxelData[`1,9,2`] = rojoFlor;
voxelData[`1,9,3`] = rojoFlor;
voxelData[`3,9,2`] = rojoFlor;
voxelData[`3,9,3`] = rojoFlor;

// Tercera capa (tope de la flor)
voxelData[`2,10,2`] = rojoFlor;
voxelData[`2,10,3`] = rojoFlor;

// Puntas de los pétalos laterales
voxelData[`0,8,2`] = rojoFlor;
voxelData[`4,8,2`] = rojoFlor;
voxelData[`0,8,3`] = rojoFlor;
voxelData[`4,8,3`] = rojoFlor;

// Crear voxels en la escena
const geometry = new THREE.BoxGeometry(voxelSize, voxelSize, voxelSize);

Object.keys(voxelData).forEach(key => {
  const [x, y, z] = key.split(',').map(Number);
  const color = voxelData[key];
  
  const material = new THREE.MeshPhongMaterial({ 
    color: color,
    shininess: 30
  });
  
  const voxel = new THREE.Mesh(geometry, material);
  voxel.position.set(
    (x - 2.5) * voxelSize,
    (y - 6) * voxelSize,
    (z - 1) * voxelSize
  );
  
  voxel.castShadow = true;
  voxel.receiveShadow = true;
  
  roseGroup.add(voxel);
});

// Animar rotación
function animate(time) {
  roseGroup.rotation.x = Math.sin(time / 600) * 0.3;
  roseGroup.rotation.y = time / 600;
  
  renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

// Ajustar al redimensionar ventana
window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});