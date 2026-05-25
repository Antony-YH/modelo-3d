# Visualizador 3D con Realidad Virtual (WebXR)

Este proyecto consiste en una aplicación web interactiva que desarrollé para cargar, visualizar y recorrer un entorno 3D directamente en el navegador. Además, implementé soporte para Realidad Virtual utilizando la API de WebXR, lo que permite una experiencia inmersiva utilizando visores compatibles.

## 🛠️ Tecnologías Utilizadas

Para el desarrollo de este visualizador, utilicé las siguientes herramientas y librerías:

* **HTML5, CSS3 y JavaScript (ES6)**: Para la estructura, estilos y la lógica principal del proyecto.
* **Three.js (v0.160.0)**: Biblioteca de JavaScript para renderizar gráficos 3D en el navegador mediante WebGL.
* **WebXR API**: Integrada a través de Three.js para habilitar el botón "Enter VR" y manejar los sensores del visor de realidad virtual.
* **Bootstrap 5**: Utilizado mediante CDN para maquetar rápidamente la barra de navegación (Navbar) y el pie de página (Footer) de forma responsiva.
* **Formato GLTF/GLB**: El formato estándar web que elegí para exportar mi modelo 3D, ya que comprime geometrías y texturas en un solo archivo ligero.

## 📂 Estructura del Proyecto

Para mantener las buenas prácticas de desarrollo, he organizado los archivos del proyecto de la siguiente manera:

```text
modelo-3d/
├── assets/
│   ├── css/
│   │   └── styles.css
│   ├── img/
│   │   └── favicon.png
│   ├── js/
│   │   └── main.js
│   └── models/
│       └── aulay8.glb
├── index.html
└── README.md
```

## ⚙️ Detalles Técnicos de la Implementación
Posicionamiento de la cámara: Configuré la cámara para iniciar en las coordenadas (0, 1.6, 0). El eje Y = 1.6 simula la altura promedio de los ojos de una persona (1.60 metros), lo cual es fundamental para que la escala dentro de la Realidad Virtual se perciba de forma realista.

Iluminación: Implementé un sistema de luces combinadas (AmbientLight, DirectionalLight y HemisphereLight) junto con un renderizado de sombras suaves (PCFSoftShadowMap) para resaltar la profundidad del modelo.

Atmósfera: Agregué un fondo color azul claro y una neblina exponencial (FogExp2) del mismo tono para difuminar los bordes del modelo y mejorar la estética general.

## 👨‍💻 Información del Desarrollador
Nombre: Antonio Yáñez Hernández

Carrera: Ingeniería en Sistemas Computacionales (ISC)

Especialidad: Redes y Tecnología de Software

Institución: Tecnológico Nacional de México (TecNM) — Instituto Tecnológico de Pachuca (ITP)