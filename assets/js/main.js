import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { VRButton } from 'three/addons/webxr/VRButton.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

// 1. Escena
const container = document.getElementById('canvas-container');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x54A2FF); 
scene.fog = new THREE.FogExp2(0x0f172a, 0.015);

// 2. Cámara (Posicionada en el centro, a 1.6m de altura)
const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 1.6, 0); 

// 3. Renderizador
const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.xr.enabled = true; 
container.appendChild(renderer.domElement);

// 4. Botón VR
document.body.appendChild(VRButton.createButton(renderer));

// 5. Controles de órbita
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true; 
controls.dampingFactor = 0.05;
// Mirando un poco hacia adelante para evitar colapso visual
controls.target.set(0, 1.6, -0.1); 

// 6. Iluminación
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); 
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0xffffff, 1);
dirLight.position.set(5, 10, 5);
dirLight.castShadow = true;
scene.add(dirLight);

const hemiLight = new THREE.HemisphereLight(0xffffff, 0x444444, 0.4);
hemiLight.position.set(0, 20, 0);
scene.add(hemiLight);

// 7. Cargar el modelo .glb
const loader = new GLTFLoader();

// RECUERDA: Verifica que 'tu_modelo.glb' se llame exactamente igual a tu archivo
loader.load(
    './assets/models/aulay8.glb',
    function (gltf) {
        const model = gltf.scene;
        
        model.traverse((node) => {
            if (node.isMesh) {
                node.castShadow = true;
                node.receiveShadow = true;
            }
        });

        scene.add(model);

        // Ocultar pantalla de carga
        const loaderScreen = document.getElementById('loader-wrapper');
        loaderScreen.style.opacity = '0';
        setTimeout(() => {
            loaderScreen.style.display = 'none';
        }, 800);
    },
    function (xhr) {
        console.log((xhr.loaded / xhr.total * 100) + '% cargado');
    },
    function (error) {
        console.error('Error cargando el modelo:', error);
        document.querySelector('#loader-wrapper h5').innerText = "Error al cargar el modelo";
        document.querySelector('.spinner-border').classList.replace('spinner-border', 'bi-exclamation-triangle-fill');
    }
);

// 8. Adaptabilidad al redimensionar la ventana
window.addEventListener('resize', onWindowResize, false);
function onWindowResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
}

// 9. Bucle de Renderizado
renderer.setAnimationLoop(function () {
    controls.update(); 
    renderer.render(scene, camera);
});