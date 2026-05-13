import * as THREE from 'three';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera( 75, window.innerWidth / window.innerHeight, 0.1, 1000 );

const renderer = new THREE.WebGLRenderer();
renderer.setSize( window.innerWidth, window.innerHeight );
renderer.setAnimationLoop( animate );
document.body.appendChild( renderer.domElement );

const geometry = new THREE.BoxGeometry( 1, 1, 1 );
const loader= new THREE.TextureLoader();
const texture=loader.load("OIP.jfif");
const material = new THREE.MeshBasicMaterial( { map:texture, color: 0xffffff } );
const cube = new THREE.Mesh( geometry, material );
scene.add( cube );

//crear cubito

const geometrycube1 = new THREE.BoxGeometry( 1, 1, 1 );
const materialcube1 = new THREE.MeshBasicMaterial( {  map:texture, color: 0xffffff } );
const cube1 = new THREE.Mesh( geometrycube1, materialcube1 );
scene.add( cube1 );
cube1.position.x = 1;

camera.position.z = 5;

function animate( time ) {

  cube.rotation.x = time / 300;
  cube.rotation.y = time / 300;

  cube1.rotation.x = time / 600;
  cube1.rotation.y = time / 600;


  renderer.render( scene, camera );

}