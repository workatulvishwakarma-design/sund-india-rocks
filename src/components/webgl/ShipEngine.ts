// @ts-nocheck
import * as THREE from 'three';

/**
 * SG GROUP - ShipEngine
 * Robust port of the vanilla WebGL cargo ship demo.
 * Encapsulated to run within React/Next.js and controlled by GSAP.
 */
export function createShipEngine(container: HTMLElement, onProgress?: (pct: number) => void) {
    // Inject the source code here
    
    

    // ============================================================
    // GLOBALS
    // ============================================================
    let scene, camera, renderer, composer;
    let shipGroup, waterMesh, skyMesh;
    let scrollProgress = 0;
    let targetScrollProgress = 0;
    let autoRotate = true;
    let wireframeMode = false;
    let envMode = 0;
    let clock = new THREE.Clock();
    let materials = {};
    let loadingProgress = 0;
    let isLoaded = false;
    let mouseX = 0, mouseY = 0;
    let targetMouseX = 0, targetMouseY = 0;
    let allMeshes = [];
    let frameCount = 0;
    let lastFpsTime = 0;

    const containerColors = [
        0xC62828, 0x1565C0, 0x2E7D32, 0xF9A825, 0x4527A0,
        0xE65100, 0x00838F, 0x6A1B9A, 0x283593, 0xAD1457,
        0x1B5E20, 0xBF360C, 0x0D47A1, 0x827717, 0x4E342E,
        0x37474F, 0x880E4F, 0x311B92, 0x01579B, 0x33691E
    ];

    // ============================================================
    // INITIALIZATION
    // ============================================================
    function init() {
        updateLoading(5, 'Creating scene...');

        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0a1628, 0.0008);

        camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 2000);
        camera.position.set(80, 30, 120);
        camera.lookAt(0, 5, 0);

        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: false,
            powerPreference: 'high-performance',
            stencil: false
        });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        renderer.shadowMap.enabled = true;
        renderer.shadowMap.type = THREE.PCFSoftShadowMap;
        renderer.toneMapping = THREE.ACESFilmicToneMapping;
        renderer.toneMappingExposure = 1.2;
        renderer.outputColorSpace = THREE.SRGBColorSpace;
        renderer.physicallyCorrectLights = true;

        container.appendChild(renderer.domElement);

        updateLoading(10, 'Setting up lighting...');
        setupLighting();

        updateLoading(15, 'Creating materials...');
        createMaterials();

        updateLoading(20, 'Building environment...');
        createEnvironment();

        updateLoading(30, 'Constructing vessel...');
        buildShip();

        updateLoading(90, 'Finalizing...');
        setupEvents();
        setupControls();

        updateLoading(100, 'Ready');
        setTimeout(() => {
            isLoaded = true;
            ({classList:{add:x=>null,remove:x=>null}}).classList.add('hidden');
        }, 500);

        animate();
    }

    function updateLoading(progress, text) {
        loadingProgress = progress;
        ({style:{width:0}}).style.width = progress + '%';
        ({textContent:null}).textContent = text;
    }

    // ============================================================
    // TEXTURE GENERATION
    // ============================================================
    function createNoiseTexture(width, height, scale, contrast) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        const imageData = ctx.createImageData(width, height);
        const data = imageData.data;

        for (let i = 0; i < data.length; i += 4) {
            const px = (i / 4) % width;
            const py = Math.floor((i / 4) / width);
            let val = fbmNoise(px * scale, py * scale, 4);
            val = val * contrast + 128;
            val = Math.max(0, Math.min(255, val));
            data[i] = val;
            data[i+1] = val;
            data[i+2] = val;
            data[i+3] = 255;
        }

        ctx.putImageData(imageData, 0, 0);
        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        return tex;
    }

    function fbmNoise(x, y, octaves) {
        let val = 0, amp = 1, freq = 1, max = 0;
        for (let i = 0; i < octaves; i++) {
            val += simpleNoise(x * freq, y * freq) * amp;
            max += amp;
            amp *= 0.5;
            freq *= 2.0;
        }
        return (val / max) * 128;
    }

    function simpleNoise(x, y) {
        const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
        return (n - Math.floor(n)) * 2 - 1;
    }

    function createMetalRoughnessMap(width, height, baseRoughness) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = `rgb(${Math.floor(baseRoughness * 255)},${Math.floor(baseRoughness * 255)},${Math.floor(baseRoughness * 255)})`;
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < 200; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const w = Math.random() * 40 + 5;
            const h = Math.random() * 3 + 1;
            const val = Math.floor((baseRoughness + (Math.random() - 0.5) * 0.3) * 255);
            ctx.fillStyle = `rgb(${val},${val},${val})`;
            ctx.fillRect(x, y, w, h);
        }

        for (let i = 0; i < 50; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const r = Math.random() * 15 + 3;
            const val = Math.floor(Math.min(1, baseRoughness + 0.2) * 255);
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${val},${val},${val},0.5)`;
            ctx.fill();
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        return tex;
    }

    function createPanelNormalMap(width, height) {
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#8080ff';
        ctx.fillRect(0, 0, width, height);

        // Panel lines
        ctx.strokeStyle = '#7070ff';
        ctx.lineWidth = 2;
        for (let y = 0; y < height; y += Math.floor(height / 8)) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }
        for (let x = 0; x < width; x += Math.floor(width / 4)) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
        }

        // Rivets
        for (let y = 0; y < height; y += Math.floor(height / 8)) {
            for (let x = 20; x < width; x += 40) {
                ctx.beginPath();
                ctx.arc(x, y, 3, 0, Math.PI * 2);
                ctx.fillStyle = '#9090ff';
                ctx.fill();
                ctx.beginPath();
                ctx.arc(x - 1, y - 1, 2, 0, Math.PI * 2);
                ctx.fillStyle = '#7070ee';
                ctx.fill();
            }
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        return tex;
    }

    function createContainerTexture(color, width, height) {
        const canvas = document.createElement('canvas');
        canvas.width = width || 512;
        canvas.height = height || 256;
        const ctx = canvas.getContext('2d');

        const r = (color >> 16) & 255;
        const g = (color >> 8) & 255;
        const b = color & 255;

        // Base color with slight variation
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, `rgb(${Math.min(255, r + 15)},${Math.min(255, g + 15)},${Math.min(255, b + 15)})`);
        gradient.addColorStop(0.5, `rgb(${r},${g},${b})`);
        gradient.addColorStop(1, `rgb(${Math.max(0, r - 20)},${Math.max(0, g - 20)},${Math.max(0, b - 20)})`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Corrugation ridges
        const ridgeCount = 12;
        const ridgeWidth = canvas.width / ridgeCount;
        for (let i = 0; i < ridgeCount; i++) {
            const x = i * ridgeWidth;
            const lighter = `rgba(255,255,255,${0.03 + Math.random() * 0.04})`;
            const darker = `rgba(0,0,0,${0.03 + Math.random() * 0.04})`;

            ctx.fillStyle = lighter;
            ctx.fillRect(x, 0, ridgeWidth * 0.5, canvas.height);
            ctx.fillStyle = darker;
            ctx.fillRect(x + ridgeWidth * 0.5, 0, ridgeWidth * 0.5, canvas.height);
        }

        // Weathering and dirt
        for (let i = 0; i < 400; i++) {
            const sx = Math.random() * canvas.width;
            const sy = Math.random() * canvas.height;
            const sw = Math.random() * 30 + 2;
            const sh = Math.random() * 2 + 0.5;
            ctx.fillStyle = `rgba(${Math.random() > 0.5 ? 0 : 255},${Math.random() > 0.5 ? 0 : 255},${Math.random() > 0.5 ? 0 : 255},${Math.random() * 0.05})`;
            ctx.fillRect(sx, sy, sw, sh);
        }

        // Rust streaks
        for (let i = 0; i < 8; i++) {
            const sx = Math.random() * canvas.width;
            const sy = Math.random() * canvas.height * 0.3;
            const streak_length = Math.random() * 80 + 20;
            ctx.beginPath();
            ctx.moveTo(sx, sy);
            ctx.lineTo(sx + (Math.random() - 0.5) * 10, sy + streak_length);
            ctx.strokeStyle = `rgba(139,90,43,${Math.random() * 0.15 + 0.05})`;
            ctx.lineWidth = Math.random() * 4 + 1;
            ctx.stroke();
        }

        // Edge wear at top and bottom
        ctx.fillStyle = `rgba(200,200,200,0.08)`;
        ctx.fillRect(0, 0, canvas.width, 4);
        ctx.fillRect(0, canvas.height - 4, canvas.width, 4);

        // Dirt accumulation at bottom
        const dirtGrad = ctx.createLinearGradient(0, canvas.height - 40, 0, canvas.height);
        dirtGrad.addColorStop(0, 'rgba(50,40,30,0)');
        dirtGrad.addColorStop(1, 'rgba(50,40,30,0.2)');
        ctx.fillStyle = dirtGrad;
        ctx.fillRect(0, canvas.height - 40, canvas.width, 40);

        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        return tex;
    }

    function createWaterNormalMap() {
        const size = 512;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');

        ctx.fillStyle = '#8080ff';
        ctx.fillRect(0, 0, size, size);

        for (let i = 0; i < 20; i++) {
            for (let y = 0; y < size; y += 2) {
                for (let x = 0; x < size; x += 2) {
                    const wave1 = Math.sin(x * 0.02 + i * 0.3) * Math.cos(y * 0.015) * 20;
                    const wave2 = Math.sin((x + y) * 0.01 + i * 0.2) * 15;
                    const nx = 128 + wave1;
                    const ny = 128 + wave2;
                    ctx.fillStyle = `rgb(${Math.floor(nx)},${Math.floor(ny)},255)`;
                    ctx.fillRect(x, y, 2, 2);
                }
            }
        }

        const tex = new THREE.CanvasTexture(canvas);
        tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
        return tex;
    }

    // ============================================================
    // MATERIALS
    // ============================================================
    function createMaterials() {
        const hullNormal = createPanelNormalMap(1024, 512);
        const hullRoughness = createMetalRoughnessMap(512, 512, 0.6);

        materials.hull = new THREE.MeshStandardMaterial({
            color: 0x1a1a2e,
            roughness: 0.65,
            metalness: 0.3,
            normalMap: hullNormal,
            normalScale: new THREE.Vector2(0.5, 0.5),
            roughnessMap: hullRoughness,
            envMapIntensity: 0.8
        });

        materials.hullBottom = new THREE.MeshStandardMaterial({
            color: 0x8B0000,
            roughness: 0.75,
            metalness: 0.2,
            roughnessMap: createMetalRoughnessMap(256, 256, 0.75),
            envMapIntensity: 0.5
        });

        materials.deck = new THREE.MeshStandardMaterial({
            color: 0x2a2a3a,
            roughness: 0.8,
            metalness: 0.2,
            normalMap: createPanelNormalMap(512, 512),
            normalScale: new THREE.Vector2(0.3, 0.3),
            envMapIntensity: 0.6
        });

        materials.superstructure = new THREE.MeshStandardMaterial({
            color: 0xe8e8e8,
            roughness: 0.4,
            metalness: 0.3,
            normalMap: createPanelNormalMap(512, 512),
            normalScale: new THREE.Vector2(0.4, 0.4),
            envMapIntensity: 1.0
        });

        materials.glass = new THREE.MeshStandardMaterial({
            color: 0x88bbee,
            roughness: 0.05,
            metalness: 0.9,
            transparent: true,
            opacity: 0.6,
            envMapIntensity: 2.0
        });

        materials.metal = new THREE.MeshStandardMaterial({
            color: 0x888888,
            roughness: 0.35,
            metalness: 0.85,
            roughnessMap: createMetalRoughnessMap(256, 256, 0.35),
            envMapIntensity: 1.2
        });

        materials.darkMetal = new THREE.MeshStandardMaterial({
            color: 0x333340,
            roughness: 0.5,
            metalness: 0.7,
            envMapIntensity: 0.8
        });

        materials.crane = new THREE.MeshStandardMaterial({
            color: 0xd4a017,
            roughness: 0.5,
            metalness: 0.4,
            envMapIntensity: 0.9
        });

        materials.railing = new THREE.MeshStandardMaterial({
            color: 0xcccccc,
            roughness: 0.3,
            metalness: 0.8,
            envMapIntensity: 1.0
        });

        materials.exhaust = new THREE.MeshStandardMaterial({
            color: 0x222222,
            roughness: 0.8,
            metalness: 0.3,
            envMapIntensity: 0.4
        });

        materials.waterline = new THREE.MeshStandardMaterial({
            color: 0xCC0000,
            roughness: 0.6,
            metalness: 0.2
        });

        materials.antenna = new THREE.MeshStandardMaterial({
            color: 0xaaaaaa,
            roughness: 0.25,
            metalness: 0.9,
            envMapIntensity: 1.5
        });

        materials.light = new THREE.MeshStandardMaterial({
            color: 0xffcc00,
            emissive: 0xffcc00,
            emissiveIntensity: 0.5,
            roughness: 0.3,
            metalness: 0.1
        });
    }

    function createContainerMaterial(colorHex) {
        const tex = createContainerTexture(colorHex, 512, 256);
        const roughMap = createMetalRoughnessMap(256, 256, 0.55);

        return new THREE.MeshStandardMaterial({
            map: tex,
            roughness: 0.55,
            metalness: 0.4,
            roughnessMap: roughMap,
            envMapIntensity: 0.8
        });
    }

    // ============================================================
    // LIGHTING
    // ============================================================
    function setupLighting() {
        // Main directional (sun)
        const sun = new THREE.DirectionalLight(0xffeedd, 3);
        sun.position.set(60, 80, 40);
        sun.castShadow = true;
        sun.shadow.mapSize.width = 4096;
        sun.shadow.mapSize.height = 4096;
        sun.shadow.camera.near = 0.5;
        sun.shadow.camera.far = 300;
        sun.shadow.camera.left = -100;
        sun.shadow.camera.right = 100;
        sun.shadow.camera.top = 60;
        sun.shadow.camera.bottom = -60;
        sun.shadow.bias = -0.0005;
        sun.shadow.normalBias = 0.02;
        scene.add(sun);

        // Warm fill
        const fillLight = new THREE.DirectionalLight(0xffa366, 0.8);
        fillLight.position.set(-40, 30, -30);
        scene.add(fillLight);

        // Cool rim
        const rimLight = new THREE.DirectionalLight(0x4488ff, 1.2);
        rimLight.position.set(-20, 50, -60);
        scene.add(rimLight);

        // Top ambient
        const hemiLight = new THREE.HemisphereLight(0x6688cc, 0x1a1a2e, 0.6);
        scene.add(hemiLight);

        // Ambient
        const ambientLight = new THREE.AmbientLight(0x223344, 0.3);
        scene.add(ambientLight);

        // Point lights on ship
        const deckLight1 = new THREE.PointLight(0xffeedd, 2, 50);
        deckLight1.position.set(0, 25, -30);
        scene.add(deckLight1);

        const deckLight2 = new THREE.PointLight(0xff8844, 1, 30);
        deckLight2.position.set(-5, 20, 35);
        scene.add(deckLight2);
    }

    // ============================================================
    // ENVIRONMENT
    // ============================================================
    function createEnvironment() {
        // Ocean
        const waterGeo = new THREE.PlaneGeometry(2000, 2000, 128, 128);
        const waterNormal = createWaterNormalMap();
        waterNormal.repeat.set(20, 20);

        const waterMat = new THREE.MeshStandardMaterial({
            color: 0x0a2a4a,
            roughness: 0.15,
            metalness: 0.8,
            normalMap: waterNormal,
            normalScale: new THREE.Vector2(0.8, 0.8),
            transparent: true,
            opacity: 0.9,
            envMapIntensity: 1.5
        });

        waterMesh = new THREE.Mesh(waterGeo, waterMat);
        waterMesh.rotation.x = -Math.PI / 2;
        waterMesh.position.y = -0.5;
        waterMesh.receiveShadow = true;
        scene.add(waterMesh);

        // Sky dome
        const skyGeo = new THREE.SphereGeometry(800, 32, 32);
        const skyMat = new THREE.ShaderMaterial({
            uniforms: {
                topColor: { value: new THREE.Color(0x0a1628) },
                bottomColor: { value: new THREE.Color(0x1a3050) },
                offset: { value: 20 },
                exponent: { value: 0.5 }
            },
            vertexShader: `
                varying vec3 vWorldPosition;
                void main() {
                    vec4 worldPos = modelMatrix * vec4(position, 1.0);
                    vWorldPosition = worldPos.xyz;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            `,
            fragmentShader: `
                uniform vec3 topColor;
                uniform vec3 bottomColor;
                uniform float offset;
                uniform float exponent;
                varying vec3 vWorldPosition;
                void main() {
                    float h = normalize(vWorldPosition + offset).y;
                    gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
                }
            `,
            side: THREE.BackSide
        });

        skyMesh = new THREE.Mesh(skyGeo, skyMat);
        scene.add(skyMesh);

        // Stars
        const starCount = 2000;
        const starGeo = new THREE.BufferGeometry();
        const starPos = new Float32Array(starCount * 3);
        for (let i = 0; i < starCount; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.random() * Math.PI * 0.4;
            const r = 700;
            starPos[i * 3] = r * Math.sin(phi) * Math.cos(theta);
            starPos[i * 3 + 1] = r * Math.cos(phi) + 50;
            starPos[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);
        }
        starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
        const starMat = new THREE.PointsMaterial({
            color: 0xffffff,
            size: 1.5,
            transparent: true,
            opacity: 0.6
        });
        scene.add(new THREE.Points(starGeo, starMat));
    }

    // ============================================================
    // SHIP CONSTRUCTION
    // ============================================================
    function buildShip() {
        shipGroup = new THREE.Group();

        buildHull();
        buildDeck();
        buildContainers();
        buildSuperstructure();
        buildCranes();
        buildRailings();
        buildAntennas();
        buildExhaust();
        buildDeckMachinery();
        buildMooringEquipment();
        buildPropulsion();

        shipGroup.position.y = 2;
        shipGroup.castShadow = true;
        scene.add(shipGroup);
    }

    function buildHull() {
        // Main hull shape using extruded profile
        const hullLength = 120;
        const hullWidth = 20;
        const hullHeight = 12;

        const hullShape = new THREE.Shape();
        // Cross section of the hull - viewed from front
        hullShape.moveTo(-hullWidth / 2, 0);
        hullShape.quadraticCurveTo(-hullWidth / 2 - 1, -hullHeight * 0.4, -hullWidth * 0.3, -hullHeight);
        hullShape.quadraticCurveTo(0, -hullHeight - 2, hullWidth * 0.3, -hullHeight);
        hullShape.quadraticCurveTo(hullWidth / 2 + 1, -hullHeight * 0.4, hullWidth / 2, 0);
        hullShape.lineTo(-hullWidth / 2, 0);

        const extrudeSettings = {
            steps: 60,
            depth: hullLength,
            bevelEnabled: false
        };

        const hullGeo = new THREE.ExtrudeGeometry(hullShape, extrudeSettings);
        hullGeo.translate(0, 0, -hullLength / 2);

        const hull = new THREE.Mesh(hullGeo, materials.hull);
        hull.castShadow = true;
        hull.receiveShadow = true;
        shipGroup.add(hull);
        allMeshes.push(hull);

        // Hull bottom (red antifouling paint)
        const bottomGeo = new THREE.BoxGeometry(hullWidth * 0.8, 2, hullLength * 0.95);
        bottomGeo.translate(0, -hullHeight + 1, 0);
        const bottom = new THREE.Mesh(bottomGeo, materials.hullBottom);
        bottom.castShadow = true;
        shipGroup.add(bottom);
        allMeshes.push(bottom);

        // Bow section - more pointed
        const bowGeo = new THREE.ConeGeometry(hullWidth / 2, 18, 8, 1, false, 0, Math.PI);
        bowGeo.rotateX(Math.PI / 2);
        bowGeo.translate(0, -4, -hullLength / 2 - 6);
        const bow = new THREE.Mesh(bowGeo, materials.hull);
        bow.castShadow = true;
        shipGroup.add(bow);
        allMeshes.push(bow);

        // Bulbous bow
        const bulbGeo = new THREE.SphereGeometry(3, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2);
        bulbGeo.rotateX(-Math.PI / 2);
        const bulbStretch = new THREE.Matrix4().makeScale(1, 0.8, 2);
        bulbGeo.applyMatrix4(bulbStretch);
        bulbGeo.translate(0, -hullHeight + 2, -hullLength / 2 - 10);
        const bulb = new THREE.Mesh(bulbGeo, materials.hullBottom);
        shipGroup.add(bulb);
        allMeshes.push(bulb);

        // Stern transom
        const sternGeo = new THREE.BoxGeometry(hullWidth * 0.9, hullHeight * 0.8, 3);
        sternGeo.translate(0, -hullHeight * 0.3, hullLength / 2 + 1);
        const stern = new THREE.Mesh(sternGeo, materials.hull);
        stern.castShadow = true;
        shipGroup.add(stern);
        allMeshes.push(stern);

        // Waterline stripe
        const waterlineGeo = new THREE.BoxGeometry(hullWidth + 0.5, 0.3, hullLength + 5);
        waterlineGeo.translate(0, -1, -2);
        const waterline = new THREE.Mesh(waterlineGeo, materials.waterline);
        shipGroup.add(waterline);
        allMeshes.push(waterline);

        // Hull panel details
        for (let z = -hullLength / 2 + 10; z < hullLength / 2 - 10; z += 15) {
            for (let side = -1; side <= 1; side += 2) {
                const panelGeo = new THREE.BoxGeometry(0.15, 6, 12);
                panelGeo.translate(side * (hullWidth / 2 + 0.08), -4, z);
                const panel = new THREE.Mesh(panelGeo, materials.darkMetal);
                shipGroup.add(panel);
                allMeshes.push(panel);
            }
        }
    }

    function buildDeck() {
        const deckGeo = new THREE.BoxGeometry(19.5, 0.5, 118);
        deckGeo.translate(0, 0.25, 0);
        const deck = new THREE.Mesh(deckGeo, materials.deck);
        deck.receiveShadow = true;
        deck.castShadow = true;
        shipGroup.add(deck);
        allMeshes.push(deck);

        // Hatch covers
        for (let z = -45; z < 30; z += 15) {
            const hatchGeo = new THREE.BoxGeometry(16, 0.3, 13);
            hatchGeo.translate(0, 0.65, z);
            const hatch = new THREE.Mesh(hatchGeo, materials.darkMetal);
            hatch.receiveShadow = true;
            hatch.castShadow = true;
            shipGroup.add(hatch);
            allMeshes.push(hatch);

            // Hatch coaming
            const coamGeo = new THREE.BoxGeometry(16.5, 0.8, 0.3);
            for (let side of [-6.5, 6.5]) {
                const coam = new THREE.Mesh(coamGeo.clone().translate(0, 0.4, z + side), materials.metal);
                shipGroup.add(coam);
                allMeshes.push(coam);
            }
            const sideCoamGeo = new THREE.BoxGeometry(0.3, 0.8, 13.3);
            for (let side of [-8.25, 8.25]) {
                const coam = new THREE.Mesh(sideCoamGeo.clone().translate(side, 0.4, z), materials.metal);
                shipGroup.add(coam);
                allMeshes.push(coam);
            }
        }

        // Cell guides (vertical guides for containers)
        for (let z = -45; z < 30; z += 15) {
            for (let x = -6; x <= 6; x += 3) {
                const guideGeo = new THREE.BoxGeometry(0.15, 1.5, 0.15);
                guideGeo.translate(x, 1.25, z - 5.5);
                const guide = new THREE.Mesh(guideGeo, materials.metal);
                shipGroup.add(guide);
                allMeshes.push(guide);

                const guide2 = guide.clone();
                guide2.position.z = z + 5.5;
                shipGroup.add(guide2);
                allMeshes.push(guide2);
            }
        }
    }

    function buildContainers() {
        // Container dimensions: 20ft = ~6m long, 2.4m wide, 2.6m high (scaled)
        const cW = 2.8;
        const cH = 2.8;
        const cL = 6.5;

        const containerGeoBase = new THREE.BoxGeometry(cW, cH, cL);

        // Add container frame edges
        function createContainer(x, y, z, colorIdx) {
            const color = containerColors[colorIdx % containerColors.length];
            // Slight color variation
            const varied = new THREE.Color(color);
            varied.offsetHSL(
                (Math.random() - 0.5) * 0.03,
                (Math.random() - 0.5) * 0.1,
                (Math.random() - 0.5) * 0.08
            );

            const mat = createContainerMaterial(varied.getHex());
            const container = new THREE.Mesh(containerGeoBase.clone(), mat);

            // Slight random offset for realism
            container.position.set(
                x + (Math.random() - 0.5) * 0.05,
                y,
                z + (Math.random() - 0.5) * 0.05
            );

            // Very slight rotation imperfection
            container.rotation.y = (Math.random() - 0.5) * 0.003;
            container.castShadow = true;
            container.receiveShadow = true;
            shipGroup.add(container);
            allMeshes.push(container);

            // Corner castings (the metal corners of containers)
            const castingGeo = new THREE.BoxGeometry(0.3, 0.15, 0.3);
            const corners = [
                [-cW/2, cH/2, -cL/2], [cW/2, cH/2, -cL/2],
                [-cW/2, cH/2, cL/2], [cW/2, cH/2, cL/2],
                [-cW/2, -cH/2, -cL/2], [cW/2, -cH/2, -cL/2],
                [-cW/2, -cH/2, cL/2], [cW/2, -cH/2, cL/2]
            ];
            corners.forEach(([cx, cy, cz]) => {
                const casting = new THREE.Mesh(castingGeo, materials.darkMetal);
                casting.position.set(x + cx, y + cy, z + cz);
                shipGroup.add(casting);
                allMeshes.push(casting);
            });

            // Frame ridges on sides
            const ridgeGeo = new THREE.BoxGeometry(0.05, cH, 0.05);
            for (let rz = -cL/2 + 0.8; rz < cL/2; rz += 0.9) {
                for (let side of [-1, 1]) {
                    const ridge = new THREE.Mesh(ridgeGeo, mat);
                    ridge.position.set(x + side * (cW / 2 + 0.025), y, z + rz);
                    shipGroup.add(ridge);
                    allMeshes.push(ridge);
                }
            }
        }

        let colorCounter = 0;

        // Forward container stacks
        for (let row = 0; row < 5; row++) {
            const zBase = -45 + row * 15;
            const maxStack = row < 2 ? 5 : (row < 4 ? 4 : 3);

            for (let col = -2; col <= 2; col++) {
                const stackHeight = maxStack - Math.floor(Math.random() * 2);
                for (let h = 0; h < stackHeight; h++) {
                    const x = col * (cW + 0.3);
                    const y = 1.5 + h * (cH + 0.1);
                    const z = zBase;
                    createContainer(x, y, z, colorCounter++);
                }
            }
        }

        // Some 40ft containers (double length)
        const longGeo = new THREE.BoxGeometry(cW, cH, cL * 2);
        for (let col = -1; col <= 1; col += 2) {
            for (let h = 0; h < 2; h++) {
                const varied = new THREE.Color(containerColors[colorCounter % containerColors.length]);
                varied.offsetHSL(0, -0.1, -0.05);
                const mat = createContainerMaterial(varied.getHex());
                const container = new THREE.Mesh(longGeo, mat);
                container.position.set(col * (cW + 0.3), 1.5 + h * (cH + 0.1), 38);
                container.castShadow = true;
                container.receiveShadow = true;
                shipGroup.add(container);
                allMeshes.push(container);
                colorCounter++;
            }
        }
    }

    function buildSuperstructure() {
        const bridgeX = 0;
        const bridgeZ = 48;
        const bridgeY = 1;

        // Main accommodation block
        const levels = 6;
        for (let i = 0; i < levels; i++) {
            const width = 14 - i * 0.5;
            const depth = 10 - i * 0.3;
            const height = 3.2;
            const y = bridgeY + i * height;

            const blockGeo = new THREE.BoxGeometry(width, height, depth);
            blockGeo.translate(bridgeX, y + height / 2, bridgeZ);
            const block = new THREE.Mesh(blockGeo, materials.superstructure);
            block.castShadow = true;
            block.receiveShadow = true;
            shipGroup.add(block);
            allMeshes.push(block);

            // Windows on each level
            const windowGeo = new THREE.BoxGeometry(1.2, 0.8, 0.1);
            for (let wx = -width / 2 + 1.5; wx < width / 2 - 0.5; wx += 2) {
                // Front windows
                const winFront = new THREE.Mesh(windowGeo, materials.glass);
                winFront.position.set(bridgeX + wx, y + height * 0.6, bridgeZ - depth / 2 - 0.05);
                shipGroup.add(winFront);
                allMeshes.push(winFront);
            }

            // Side windows
            const sideWindowGeo = new THREE.BoxGeometry(0.1, 0.8, 1.2);
            for (let wz = bridgeZ - depth / 2 + 2; wz < bridgeZ + depth / 2 - 1; wz += 2.5) {
                for (let side of [-1, 1]) {
                    const winSide = new THREE.Mesh(sideWindowGeo, materials.glass);
                    winSide.position.set(bridgeX + side * (width / 2 + 0.05), y + height * 0.6, wz);
                    shipGroup.add(winSide);
                    allMeshes.push(winSide);
                }
            }

            // Level separator
            const separatorGeo = new THREE.BoxGeometry(width + 0.4, 0.15, depth + 0.4);
            separatorGeo.translate(bridgeX, y, bridgeZ);
            const separator = new THREE.Mesh(separatorGeo, materials.metal);
            shipGroup.add(separator);
            allMeshes.push(separator);
        }

        // Navigation bridge (top level - wider windows)
        const bridgeTopY = bridgeY + levels * 3.2;
        const bridgeTopGeo = new THREE.BoxGeometry(15, 3, 8);
        bridgeTopGeo.translate(bridgeX, bridgeTopY + 1.5, bridgeZ);
        const bridgeTop = new THREE.Mesh(bridgeTopGeo, materials.superstructure);
        bridgeTop.castShadow = true;
        shipGroup.add(bridgeTop);
        allMeshes.push(bridgeTop);

        // Bridge windows (panoramic)
        const bridgeWindowGeo = new THREE.BoxGeometry(14, 1.8, 0.1);
        const bridgeWindow = new THREE.Mesh(bridgeWindowGeo, materials.glass);
        bridgeWindow.position.set(bridgeX, bridgeTopY + 1.8, bridgeZ - 4.05);
        shipGroup.add(bridgeWindow);
        allMeshes.push(bridgeWindow);

        // Bridge wing extensions
        for (let side of [-1, 1]) {
            const wingGeo = new THREE.BoxGeometry(4, 2.5, 3);
            wingGeo.translate(bridgeX + side * 9, bridgeTopY + 1.2, bridgeZ);
            const wing = new THREE.Mesh(wingGeo, materials.superstructure);
            wing.castShadow = true;
            shipGroup.add(wing);
            allMeshes.push(wing);

            // Wing window
            const wingWindowGeo = new THREE.BoxGeometry(3.5, 1.2, 0.1);
            const wingWin = new THREE.Mesh(wingWindowGeo, materials.glass);
            wingWin.position.set(bridgeX + side * 9, bridgeTopY + 1.5, bridgeZ - 1.55);
            shipGroup.add(wingWin);
            allMeshes.push(wingWin);
        }

        // Mast on top
        const mastGeo = new THREE.CylinderGeometry(0.15, 0.2, 8, 8);
        mastGeo.translate(bridgeX, bridgeTopY + 7, bridgeZ);
        const mast = new THREE.Mesh(mastGeo, materials.metal);
        mast.castShadow = true;
        shipGroup.add(mast);
        allMeshes.push(mast);

        // Radar platform
        const radarPlatformGeo = new THREE.CylinderGeometry(2, 2, 0.3, 16);
        radarPlatformGeo.translate(bridgeX, bridgeTopY + 5, bridgeZ);
        const radarPlatform = new THREE.Mesh(radarPlatformGeo, materials.metal);
        shipGroup.add(radarPlatform);
        allMeshes.push(radarPlatform);

        // Radar scanner
        const radarGeo = new THREE.BoxGeometry(5, 0.2, 0.5);
        radarGeo.translate(bridgeX, bridgeTopY + 5.5, bridgeZ);
        const radar = new THREE.Mesh(radarGeo, materials.antenna);
        radar.userData.isRadar = true;
        radar.userData.radarCenter = new THREE.Vector3(bridgeX, bridgeTopY + 5.5, bridgeZ);
        shipGroup.add(radar);
        allMeshes.push(radar);

        // Second radar (smaller)
        const radar2Geo = new THREE.BoxGeometry(3, 0.15, 0.3);
        radar2Geo.translate(bridgeX, bridgeTopY + 8, bridgeZ);
        const radar2 = new THREE.Mesh(radar2Geo, materials.antenna);
        radar2.userData.isRadar2 = true;
        radar2.userData.radarCenter = new THREE.Vector3(bridgeX, bridgeTopY + 8, bridgeZ);
        shipGroup.add(radar2);
        allMeshes.push(radar2);

        // Navigation lights
        const navLightGeo = new THREE.SphereGeometry(0.2, 8, 8);
        const greenLight = new THREE.MeshStandardMaterial({ color: 0x00ff00, emissive: 0x00ff00, emissiveIntensity: 0.5 });
        const redLight = new THREE.MeshStandardMaterial({ color: 0xff0000, emissive: 0xff0000, emissiveIntensity: 0.5 });

        const navGreen = new THREE.Mesh(navLightGeo, greenLight);
        navGreen.position.set(bridgeX + 8, bridgeTopY + 2, bridgeZ);
        shipGroup.add(navGreen);
        allMeshes.push(navGreen);

        const navRed = new THREE.Mesh(navLightGeo, redLight);
        navRed.position.set(bridgeX - 8, bridgeTopY + 2, bridgeZ);
        shipGroup.add(navRed);
        allMeshes.push(navRed);

        // Masthead light
        const mastheadLight = new THREE.Mesh(navLightGeo, materials.light);
        mastheadLight.position.set(bridgeX, bridgeTopY + 11, bridgeZ);
        shipGroup.add(mastheadLight);
        allMeshes.push(mastheadLight);
    }

    function buildCranes() {
        function createCrane(x, z, height, rotation) {
            const craneGroup = new THREE.Group();

            // Pedestal
            const pedestalGeo = new THREE.CylinderGeometry(1.2, 1.5, 3, 12);
            const pedestal = new THREE.Mesh(pedestalGeo, materials.crane);
            pedestal.position.y = 1.5;
            pedestal.castShadow = true;
            craneGroup.add(pedestal);
            allMeshes.push(pedestal);

            // Main column
            const columnGeo = new THREE.BoxGeometry(1.5, height, 1.5);
            const column = new THREE.Mesh(columnGeo, materials.crane);
            column.position.y = 3 + height / 2;
            column.castShadow = true;
            craneGroup.add(column);
            allMeshes.push(column);

            // Boom
            const boomGeo = new THREE.BoxGeometry(0.6, 0.8, 18);
            const boom = new THREE.Mesh(boomGeo, materials.crane);
            boom.position.set(0, 3 + height, 7);
            boom.rotation.x = -0.05;
            boom.castShadow = true;
            craneGroup.add(boom);
            allMeshes.push(boom);

            // Counter boom
            const counterBoomGeo = new THREE.BoxGeometry(0.5, 0.6, 6);
            const counterBoom = new THREE.Mesh(counterBoomGeo, materials.crane);
            counterBoom.position.set(0, 3 + height, -4);
            counterBoom.castShadow = true;
            craneGroup.add(counterBoom);
            allMeshes.push(counterBoom);

            // Counterweight
            const cwGeo = new THREE.BoxGeometry(1.5, 2, 2);
            const cw = new THREE.Mesh(cwGeo, materials.darkMetal);
            cw.position.set(0, 2 + height, -6.5);
            craneGroup.add(cw);
            allMeshes.push(cw);

            // Cables
            const cableGeo = new THREE.CylinderGeometry(0.03, 0.03, height + 5, 4);
            for (let cx of [-0.3, 0.3]) {
                const cable = new THREE.Mesh(cableGeo, materials.darkMetal);
                cable.position.set(cx, (height + 5) / 2 + 3, 15);
                craneGroup.add(cable);
                allMeshes.push(cable);
            }

            // Hook
            const hookGeo = new THREE.TorusGeometry(0.3, 0.08, 8, 12, Math.PI);
            const hook = new THREE.Mesh(hookGeo, materials.metal);
            hook.position.set(0, 1, 15);
            hook.rotation.z = Math.PI;
            craneGroup.add(hook);
            allMeshes.push(hook);

            // A-frame support
            for (let side of [-1, 1]) {
                const supportGeo = new THREE.CylinderGeometry(0.15, 0.15, height * 1.2, 6);
                supportGeo.translate(side * 1.2, height * 0.6 + 3, 0);
                supportGeo.rotateZ(side * 0.15);
                const support = new THREE.Mesh(supportGeo, materials.crane);
                craneGroup.add(support);
                allMeshes.push(support);
            }

            craneGroup.position.set(x, 0, z);
            craneGroup.rotation.y = rotation || 0;
            shipGroup.add(craneGroup);
        }

        createCrane(-8, 20, 12, 0.3);
        createCrane(8, 20, 12, -0.3);
        createCrane(-8, -5, 14, -0.1);
        createCrane(8, -5, 14, 0.1);
    }

    function buildRailings() {
        const railMat = materials.railing;

        function addRailingSegment(x1, z1, x2, z2, y) {
            const dx = x2 - x1;
            const dz = z2 - z1;
            const length = Math.sqrt(dx * dx + dz * dz);
            const angle = Math.atan2(dx, dz);

            // Top rail
            const topRailGeo = new THREE.CylinderGeometry(0.04, 0.04, length, 4);
            topRailGeo.rotateX(Math.PI / 2);
            const topRail = new THREE.Mesh(topRailGeo, railMat);
            topRail.position.set((x1 + x2) / 2, y + 1.2, (z1 + z2) / 2);
            topRail.rotation.y = angle;
            shipGroup.add(topRail);
            allMeshes.push(topRail);

            // Middle rail
            const midRailGeo = new THREE.CylinderGeometry(0.03, 0.03, length, 4);
            midRailGeo.rotateX(Math.PI / 2);
            const midRail = new THREE.Mesh(midRailGeo, railMat);
            midRail.position.set((x1 + x2) / 2, y + 0.6, (z1 + z2) / 2);
            midRail.rotation.y = angle;
            shipGroup.add(midRail);
            allMeshes.push(midRail);

            // Posts
            const postCount = Math.max(2, Math.floor(length / 3));
            for (let i = 0; i <= postCount; i++) {
                const t = i / postCount;
                const px = x1 + dx * t;
                const pz = z1 + dz * t;
                const postGeo = new THREE.CylinderGeometry(0.04, 0.04, 1.2, 4);
                const post = new THREE.Mesh(postGeo, railMat);
                post.position.set(px, y + 0.6, pz);
                shipGroup.add(post);
                allMeshes.push(post);
            }
        }

        // Port side railings
        for (let z = -55; z < 55; z += 8) {
            addRailingSegment(-9.7, z, -9.7, z + 8, 0.5);
        }
        // Starboard side railings
        for (let z = -55; z < 55; z += 8) {
            addRailingSegment(9.7, z, 9.7, z + 8, 0.5);
        }
        // Bow railings
        addRailingSegment(-8, -58, 0, -62, 0.5);
        addRailingSegment(0, -62, 8, -58, 0.5);
        // Stern railings
        addRailingSegment(-9, 58, 9, 58, 0.5);
    }

    function buildAntennas() {
        const bridgeZ = 48;
        const topY = 28;

        // Main communication mast
        const mastGeo = new THREE.CylinderGeometry(0.08, 0.1, 6, 6);
        const mast = new THREE.Mesh(mastGeo, materials.antenna);
        mast.position.set(2, topY + 3, bridgeZ + 2);
        shipGroup.add(mast);
        allMeshes.push(mast);

        // VHF Antenna
        const vhfGeo = new THREE.CylinderGeometry(0.02, 0.04, 3, 4);
        const vhf = new THREE.Mesh(vhfGeo, materials.antenna);
        vhf.position.set(2, topY + 7.5, bridgeZ + 2);
        shipGroup.add(vhf);
        allMeshes.push(vhf);

        // Satellite dome
        const satGeo = new THREE.SphereGeometry(1.2, 16, 12, 0, Math.PI * 2, 0, Math.PI / 2);
        const satMat = new THREE.MeshStandardMaterial({
            color: 0xffffff,
            roughness: 0.3,
            metalness: 0.1
        });
        const sat = new THREE.Mesh(satGeo, satMat);
        sat.position.set(-3, topY + 2, bridgeZ + 3);
        shipGroup.add(sat);
        allMeshes.push(sat);

        // Satellite dome base
        const satBaseGeo = new THREE.CylinderGeometry(1.3, 1.3, 0.3, 16);
        const satBase = new THREE.Mesh(satBaseGeo, materials.metal);
        satBase.position.set(-3, topY + 1.85, bridgeZ + 3);
        shipGroup.add(satBase);
        allMeshes.push(satBase);

        // Horn/Whistle
        const hornGeo = new THREE.CylinderGeometry(0.15, 0.25, 0.8, 8);
        hornGeo.rotateX(Math.PI / 2);
        const horn = new THREE.Mesh(hornGeo, materials.metal);
        horn.position.set(0, topY + 1, bridgeZ - 5);
        shipGroup.add(horn);
        allMeshes.push(horn);

        // Flag pole at stern
        const flagPoleGeo = new THREE.CylinderGeometry(0.03, 0.05, 5, 4);
        const flagPole = new THREE.Mesh(flagPoleGeo, materials.antenna);
        flagPole.position.set(0, 3.5, 58);
        shipGroup.add(flagPole);
        allMeshes.push(flagPole);

        // Fore mast
        const foreMastGeo = new THREE.CylinderGeometry(0.1, 0.15, 10, 6);
        const foreMast = new THREE.Mesh(foreMastGeo, materials.metal);
        foreMast.position.set(0, 6, -50);
        shipGroup.add(foreMast);
        allMeshes.push(foreMast);

        // Fore radar
        const foreRadarGeo = new THREE.BoxGeometry(3, 0.15, 0.3);
        const foreRadar = new THREE.Mesh(foreRadarGeo, materials.antenna);
        foreRadar.position.set(0, 11, -50);
        foreRadar.userData.isRadar3 = true;
        foreRadar.userData.radarCenter = new THREE.Vector3(0, 11, -50);
        shipGroup.add(foreRadar);
        allMeshes.push(foreRadar);
    }

    function buildExhaust() {
        const bridgeZ = 48;

        // Main funnel
        const funnelShape = new THREE.Shape();
        funnelShape.moveTo(-2.5, 0);
        funnelShape.lineTo(-2.2, 8);
        funnelShape.lineTo(2.2, 8);
        funnelShape.lineTo(2.5, 0);
        funnelShape.lineTo(-2.5, 0);

        const funnelGeo = new THREE.ExtrudeGeometry(funnelShape, {
            steps: 1,
            depth: 4,
            bevelEnabled: false
        });
        funnelGeo.translate(0, 20, bridgeZ + 1);
        const funnel = new THREE.Mesh(funnelGeo, materials.exhaust);
        funnel.castShadow = true;
        shipGroup.add(funnel);
        allMeshes.push(funnel);

        // Funnel stripe (company colors)
        const stripeGeo = new THREE.BoxGeometry(5.2, 1.5, 4.2);
        const stripeMat = new THREE.MeshStandardMaterial({
            color: 0x1565C0,
            roughness: 0.5,
            metalness: 0.3
        });
        stripeGeo.translate(0, 25, bridgeZ + 3);
        const stripe = new THREE.Mesh(stripeGeo, stripeMat);
        shipGroup.add(stripe);
        allMeshes.push(stripe);

        // Exhaust pipe
        const exhaustPipeGeo = new THREE.CylinderGeometry(0.8, 0.8, 2, 12);
        exhaustPipeGeo.translate(0, 29, bridgeZ + 3);
        const exhaustPipe = new THREE.Mesh(exhaustPipeGeo, materials.darkMetal);
        exhaustPipe.castShadow = true;
        shipGroup.add(exhaustPipe);
        allMeshes.push(exhaustPipe);

        // Second smaller exhaust
        const exhaust2Geo = new THREE.CylinderGeometry(0.4, 0.4, 1.5, 8);
        exhaust2Geo.translate(1.5, 28.5, bridgeZ + 3);
        const exhaust2 = new THREE.Mesh(exhaust2Geo, materials.darkMetal);
        shipGroup.add(exhaust2);
        allMeshes.push(exhaust2);

        // Ventilation ducts on funnel
        for (let i = 0; i < 4; i++) {
            const ventGeo = new THREE.BoxGeometry(0.4, 0.4, 0.6);
            ventGeo.translate(-1 + i * 0.7, 27.5, bridgeZ - 0.3);
            const vent = new THREE.Mesh(ventGeo, materials.metal);
            shipGroup.add(vent);
            allMeshes.push(vent);
        }
    }

    function buildDeckMachinery() {
        // Winches
        function createWinch(x, z) {
            const winchGroup = new THREE.Group();

            const baseGeo = new THREE.BoxGeometry(1.5, 0.8, 2);
            const base = new THREE.Mesh(baseGeo, materials.darkMetal);
            base.position.y = 0.9;
            base.castShadow = true;
            winchGroup.add(base);
            allMeshes.push(base);

            const drumGeo = new THREE.CylinderGeometry(0.6, 0.6, 1.8, 12);
            drumGeo.rotateZ(Math.PI / 2);
            const drum = new THREE.Mesh(drumGeo, materials.metal);
            drum.position.y = 1.6;
            drum.castShadow = true;
            winchGroup.add(drum);
            allMeshes.push(drum);

            // Motor housing
            const motorGeo = new THREE.BoxGeometry(0.8, 0.6, 1);
            const motor = new THREE.Mesh(motorGeo, materials.darkMetal);
            motor.position.set(0, 1.2, 1.2);
            winchGroup.add(motor);
            allMeshes.push(motor);

            winchGroup.position.set(x, 0.5, z);
            shipGroup.add(winchGroup);
        }

        createWinch(-7, 35);
        createWinch(7, 35);
        createWinch(-7, -40);
        createWinch(7, -40);

        // Ventilators (mushroom type)
        function createVentilator(x, z) {
            const pipeGeo = new THREE.CylinderGeometry(0.3, 0.3, 2.5, 8);
            const pipe = new THREE.Mesh(pipeGeo, materials.metal);
            pipe.position.set(x, 2, z);
            pipe.castShadow = true;
            shipGroup.add(pipe);
            allMeshes.push(pipe);

            const capGeo = new THREE.SphereGeometry(0.5, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2);
            const cap = new THREE.Mesh(capGeo, materials.metal);
            cap.position.set(x, 3.2, z);
            shipGroup.add(cap);
            allMeshes.push(cap);
        }

        createVentilator(-8, 10);
        createVentilator(8, 10);
        createVentilator(-8, -20);
        createVentilator(8, -20);
        createVentilator(-8, -35);
        createVentilator(8, -35);

        // Deck lights
        for (let z = -50; z < 55; z += 20) {
            for (let side of [-1, 1]) {
                const poleGeo = new THREE.CylinderGeometry(0.05, 0.05, 4, 4);
                const pole = new THREE.Mesh(poleGeo, materials.metal);
                pole.position.set(side * 9, 2.5, z);
                shipGroup.add(pole);
                allMeshes.push(pole);

                const lightGeo = new THREE.BoxGeometry(0.4, 0.3, 0.3);
                const light = new THREE.Mesh(lightGeo, materials.light);
                light.position.set(side * 9, 4.5, z);
                shipGroup.add(light);
                allMeshes.push(light);
            }
        }

        // Lashing bridges (walkways between container stacks)
        for (let z = -37; z < 30; z += 15) {
            const walkwayGeo = new THREE.BoxGeometry(18, 0.15, 1.5);
            const walkway = new THREE.Mesh(walkwayGeo, materials.metal);
            walkway.position.set(0, 15, z);
            walkway.receiveShadow = true;
            shipGroup.add(walkway);
            allMeshes.push(walkway);

            // Walkway grating pattern hint
            const grateGeo = new THREE.BoxGeometry(17.5, 0.05, 0.05);
            for (let gz = -0.6; gz < 0.7; gz += 0.3) {
                const grate = new THREE.Mesh(grateGeo, materials.darkMetal);
                grate.position.set(0, 15.1, z + gz);
                shipGroup.add(grate);
                allMeshes.push(grate);
            }
        }
    }

    function buildMooringEquipment() {
        // Bollards
        function createBollard(x, z) {
            const baseGeo = new THREE.CylinderGeometry(0.3, 0.4, 0.5, 8);
            const base = new THREE.Mesh(baseGeo, materials.darkMetal);
            base.position.set(x, 0.75, z);
            base.castShadow = true;
            shipGroup.add(base);
            allMeshes.push(base);

            const topGeo = new THREE.CylinderGeometry(0.35, 0.3, 0.3, 8);
            const top = new THREE.Mesh(topGeo, materials.darkMetal);
            top.position.set(x, 1.15, z);
            shipGroup.add(top);
            allMeshes.push(top);
        }

        // Bow bollards
        createBollard(-5, -52);
        createBollard(5, -52);
        createBollard(-7, -48);
        createBollard(7, -48);

        // Stern bollards
        createBollard(-7, 55);
        createBollard(7, 55);
        createBollard(-5, 57);
        createBollard(5, 57);

        // Midship bollards
        for (let z = -30; z <= 30; z += 20) {
            createBollard(-9.2, z);
            createBollard(9.2, z);
        }

        // Anchor windlass
        const windlassGeo = new THREE.BoxGeometry(3, 1.5, 2);
        const windlass = new THREE.Mesh(windlassGeo, materials.darkMetal);
        windlass.position.set(0, 1.25, -52);
        windlass.castShadow = true;
        shipGroup.add(windlass);
        allMeshes.push(windlass);

        // Anchor chain pipes
        for (let side of [-1, 1]) {
            const chainPipeGeo = new THREE.CylinderGeometry(0.3, 0.3, 1, 8);
            chainPipeGeo.rotateX(Math.PI / 4);
            const chainPipe = new THREE.Mesh(chainPipeGeo, materials.darkMetal);
            chainPipe.position.set(side * 5, 0.5, -55);
            shipGroup.add(chainPipe);
            allMeshes.push(chainPipe);

            // Anchor
            const anchorShankGeo = new THREE.BoxGeometry(0.2, 2.5, 0.15);
            const anchorShank = new THREE.Mesh(anchorShankGeo, materials.darkMetal);
            anchorShank.position.set(side * 9.5, -2, -54);
            shipGroup.add(anchorShank);
            allMeshes.push(anchorShank);

            const flukeGeo = new THREE.BoxGeometry(0.15, 1.5, 0.8);
            flukeGeo.rotateZ(Math.PI / 6 * side);
            const fluke = new THREE.Mesh(flukeGeo, materials.darkMetal);
            fluke.position.set(side * 9.5, -3.5, -54);
            shipGroup.add(fluke);
            allMeshes.push(fluke);
        }

        // Capstans at stern
        for (let side of [-1, 1]) {
            const capstanGeo = new THREE.CylinderGeometry(0.4, 0.5, 1, 12);
            const capstan = new THREE.Mesh(capstanGeo, materials.metal);
            capstan.position.set(side * 6, 1, 56);
            capstan.castShadow = true;
            shipGroup.add(capstan);
            allMeshes.push(capstan);
        }
    }

    function buildPropulsion() {
        // Rudder
        const rudderGeo = new THREE.BoxGeometry(0.3, 6, 3);
        const rudder = new THREE.Mesh(rudderGeo, materials.hullBottom);
        rudder.position.set(0, -8, 58);
        shipGroup.add(rudder);
        allMeshes.push(rudder);

        // Propeller shaft
        const shaftGeo = new THREE.CylinderGeometry(0.4, 0.4, 5, 8);
        shaftGeo.rotateX(Math.PI / 2);
        const shaft = new THREE.Mesh(shaftGeo, materials.metal);
        shaft.position.set(0, -9, 57);
        shipGroup.add(shaft);
        allMeshes.push(shaft);

        // Propeller blades
        for (let i = 0; i < 4; i++) {
            const bladeGeo = new THREE.BoxGeometry(0.15, 2.5, 1);
            const blade = new THREE.Mesh(bladeGeo, materials.metal);
            const angle = (i / 4) * Math.PI * 2;
            blade.position.set(
                Math.cos(angle) * 1.5,
                -9 + Math.sin(angle) * 1.5,
                59
            );
            blade.rotation.z = angle;
            blade.rotation.y = 0.3;
            shipGroup.add(blade);
            allMeshes.push(blade);
        }

        // Stern thruster tunnel
        const thrusterGeo = new THREE.CylinderGeometry(0.8, 0.8, 3, 12);
        thrusterGeo.rotateZ(Math.PI / 2);
        const thrusterMat = new THREE.MeshStandardMaterial({
            color: 0x222222,
            roughness: 0.7,
            metalness: 0.5,
            side: THREE.DoubleSide
        });
        const thruster = new THREE.Mesh(thrusterGeo, thrusterMat);
        thruster.position.set(0, -6, -50);
        shipGroup.add(thruster);
        allMeshes.push(thruster);

        // Bilge keels
        for (let side of [-1, 1]) {
            const keelGeo = new THREE.BoxGeometry(0.1, 1, 40);
            const keel = new THREE.Mesh(keelGeo, materials.hullBottom);
            keel.position.set(side * 8, -8, 0);
            keel.rotation.z = side * 0.3;
            shipGroup.add(keel);
            allMeshes.push(keel);
        }
    }

    // ============================================================
    // CAMERA ANIMATION (7 STORIES)
    // ============================================================
    const cameraPositions = [
        { pos: new THREE.Vector3(120, 45, 120), target: new THREE.Vector3(0, 5, 0) },      // 1. Hero Overview
        { pos: new THREE.Vector3(-45, 12, -75), target: new THREE.Vector3(-2, 4, -45) },     // 2. Heritage (Hull)
        { pos: new THREE.Vector3(55, 15, -65), target: new THREE.Vector3(0, 3, -55) },       // 3. Quarry (Bow)
        { pos: new THREE.Vector3(-25, 45, 35), target: new THREE.Vector3(0, 15, 25) },      // 4. Processing (Bridge)
        { pos: new THREE.Vector3(90, 20, 30), target: new THREE.Vector3(0, 8, -10) },       // 5. Global Reach (Cinematic)
        { pos: new THREE.Vector3(-55, 35, -20), target: new THREE.Vector3(0, 12, 0) },      // 6. Infrastructure (Cranes)
        { pos: new THREE.Vector3(-30, 15, 95), target: new THREE.Vector3(0, 5, 45) },       // 7. Partnership (Stern)
    ];

    let isFullView = false;
    const fullViewPos = new THREE.Vector3(180, 60, 180);
    const fullViewTarget = new THREE.Vector3(0, 0, 0);

    function getCameraState(progress) {
        const totalSections = cameraPositions.length - 1;
        const rawIndex = progress * totalSections;
        const index = Math.min(Math.floor(rawIndex), totalSections - 1);
        const t = rawIndex - index;

        const smoothT = t * t * (3 - 2 * t); // smoothstep

        const from = cameraPositions[index];
        const to = cameraPositions[Math.min(index + 1, cameraPositions.length - 1)];

        return {
            pos: new THREE.Vector3().lerpVectors(from.pos, to.pos, smoothT),
            target: new THREE.Vector3().lerpVectors(from.target, to.target, smoothT)
        };
    }

    // ============================================================
    // EVENTS & CONTROLS
    // ============================================================
    function setupEvents() {
        window.addEventListener('resize', onResize);
        window.addEventListener('scroll', onScroll);
        window.addEventListener('mousemove', onMouseMove);
        document.addEventListener('touchmove', onTouchMove, { passive: true });
    }

    function onResize() {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    }

    function onScroll() {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        targetScrollProgress = Math.max(0, Math.min(1, window.scrollY / scrollHeight));

        // Hide scroll hint after scrolling
        if (targetScrollProgress > 0.05) {
            ({classList:{add:()=>null,remove:()=>null}}).classList.add('hidden');
        }

        // Show/hide section content
        ([]).forEach((el, i) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.8 && rect.bottom > 0) {
                el.classList.add('visible');
            } else {
                el.classList.remove('visible');
            }
        });
    }

    function onMouseMove(e) {
        targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
        targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    }

    function onTouchMove(e) {
        if (e.touches.length > 0) {
            targetMouseX = (e.touches[0].clientX / window.innerWidth - 0.5) * 2;
            targetMouseY = (e.touches[0].clientY / window.innerHeight - 0.5) * 2;
        }
    }

    function setupControls() {
        const btnAuto = ({classList:{add:()=>null,toggle:()=>null},addEventListener:()=>null});
        const btnWireframe = ({classList:{add:()=>null,toggle:()=>null},addEventListener:()=>null});
        const btnEnv = ({classList:{add:()=>null,toggle:()=>null},addEventListener:()=>null});

        btnAuto.classList.add('active');

        btnAuto.addEventListener('click', () => {
            autoRotate = !autoRotate;
            btnAuto.classList.toggle('active');
        });

        btnWireframe.addEventListener('click', () => {
            wireframeMode = !wireframeMode;
            btnWireframe.classList.toggle('active');
            allMeshes.forEach(mesh => {
                if (mesh.material && !mesh.material.isShaderMaterial) {
                    mesh.material.wireframe = wireframeMode;
                }
            });
        });

        btnEnv.addEventListener('click', () => {
            envMode = (envMode + 1) % 3;
            const lights = scene.children.filter(c => c.isLight || c.isDirectionalLight || c.isHemisphereLight);

            switch (envMode) {
                case 0: // Night
                    renderer.toneMappingExposure = 1.2;
                    scene.fog.color.set(0x0a1628);
                    break;
                case 1: // Day
                    renderer.toneMappingExposure = 2.0;
                    scene.fog.color.set(0x4488bb);
                    if (skyMesh && skyMesh.material.uniforms) {
                        skyMesh.material.uniforms.topColor.value.set(0x3388cc);
                        skyMesh.material.uniforms.bottomColor.value.set(0x88bbdd);
                    }
                    break;
                case 2: // Sunset
                    renderer.toneMappingExposure = 1.5;
                    scene.fog.color.set(0x2a1a10);
                    if (skyMesh && skyMesh.material.uniforms) {
                        skyMesh.material.uniforms.topColor.value.set(0x1a1040);
                        skyMesh.material.uniforms.bottomColor.value.set(0x884422);
                    }
                    break;
            }
        });
    }

    // ============================================================
    // ANIMATION LOOP
    // ============================================================
    function animate() {
        requestAnimationFrame(animate);

        const delta = clock.getDelta();
        const time = clock.getElapsedTime();

        // FPS counter
        frameCount++;
        if (time - lastFpsTime > 0.5) {
            const fps = Math.round(frameCount / (time - lastFpsTime));
            ({textContent:null}).textContent = fps + ' FPS';
            frameCount = 0;
            lastFpsTime = time;
        }

        // Smooth scroll progress — very slow for cinematic weight
        scrollProgress += (targetScrollProgress - scrollProgress) * 0.02;

        // Smooth mouse
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        // Camera
        let camState;
        if (isFullView) {
            camState = { pos: fullViewPos, target: fullViewTarget };
        } else {
            camState = getCameraState(scrollProgress);
        }

        const mouseOffsetX = mouseX * 5;
        const mouseOffsetY = mouseY * 3;

        let finalPos = camState.pos.clone();
        finalPos.x += mouseOffsetX;
        finalPos.y += mouseOffsetY;

        if (autoRotate || isFullView) {
            const rotSpeed = isFullView ? 0.03 : 0.05;
            const rotAngle = time * rotSpeed;
            const radius = finalPos.length();
            const currentAngle = Math.atan2(finalPos.z, finalPos.x) + rotAngle * 0.1;
            finalPos.x = Math.cos(currentAngle) * radius * 0.7;
            finalPos.z = Math.sin(currentAngle) * radius * 0.7;
        }

        camera.position.lerp(finalPos, 0.015);
        const currentTarget = new THREE.Vector3();
        camera.getWorldDirection(currentTarget);
        camera.lookAt(camState.target);

        // Ship gentle rocking
        if (shipGroup) {
            shipGroup.rotation.x = Math.sin(time * 0.3) * 0.008;
            shipGroup.rotation.z = Math.sin(time * 0.2) * 0.005;
            shipGroup.position.y = 2 + Math.sin(time * 0.4) * 0.3;
        }

        // Rotate radars
        allMeshes.forEach(mesh => {
            if (mesh.userData.isRadar) {
                const center = mesh.userData.radarCenter;
                mesh.rotation.y = time * 1.5;
            }
            if (mesh.userData.isRadar2) {
                mesh.rotation.y = -time * 2;
            }
            if (mesh.userData.isRadar3) {
                mesh.rotation.y = time * 1.2;
            }
        });

        // Animate water
        if (waterMesh) {
            waterMesh.material.normalMap.offset.x = time * 0.005;
            waterMesh.material.normalMap.offset.y = time * 0.003;

            const waterGeo = waterMesh.geometry;
            const positions = waterGeo.attributes.position;
            for (let i = 0; i < positions.count; i++) {
                const x = positions.getX(i);
                const y = positions.getY(i);
                const wave = Math.sin(x * 0.02 + time * 0.5) * 0.5 +
                             Math.sin(y * 0.015 + time * 0.3) * 0.3 +
                             Math.sin((x + y) * 0.01 + time * 0.7) * 0.2;
                positions.setZ(i, wave);
            }
            positions.needsUpdate = true;
        }

        renderer.render(scene, camera);
    }

    // ============================================================
    // START
    // ============================================================
    // removed global init


    // --- OVERRIDES FOR INTEGRATION ---
    
    // Hijack setupEvents to remove the window scroll listener (GSAP handles scroll)
    const originalSetupEvents = setupEvents;
    setupEvents = function() {
        window.addEventListener('resize', onResize);
        window.addEventListener('mousemove', onMouseMove);
        document.addEventListener('touchmove', onTouchMove, { passive: true });
        // window.removeEventListener('scroll', onScroll); // explicitly ignore scroll
    };

    // Hijack updateLoading to send progress to React
    const originalUpdateLoading = updateLoading;
    updateLoading = function(progress, text) {
        if (onProgress) onProgress(progress);
        // Silently fail if DOM elements aren't there
        try { originalUpdateLoading(progress, text); } catch(e) {}
    };

    // Hijack init to use the passed container
    const originalInit = init;
    init = function() {
        // We override init to ensure it uses the 'container' argument
        // (The source code already uses document.getElementById('canvas-container'), but our regex above replaced it with 'container')
        originalInit();
    };

    // Hijack animate loop to use targetScrollProgress set by GSAP
    // (The source code already has scrollProgress and targetScrollProgress globals)
    
    // Finalization
    init();

    // Return the API for React to control the engine
    return {
        updateScroll: (progress: number) => {
            // progress is 0 to 1
            targetScrollProgress = progress;
        },
        toggleAutoRotate: () => {
            autoRotate = !autoRotate;
            return autoRotate;
        },
        toggleWireframe: () => {
            wireframeMode = !wireframeMode;
            allMeshes.forEach(mesh => {
                if (mesh.material && !mesh.material.isShaderMaterial) {
                    mesh.material.wireframe = wireframeMode;
                }
            });
            return wireframeMode;
        },
        cycleEnvironment: () => {
            envMode = (envMode + 1) % 3;
            switch (envMode) {
                case 0: // Night
                    renderer.toneMappingExposure = 1.2;
                    scene.fog.color.set(0x0a1628);
                    if (skyMesh && skyMesh.material.uniforms) {
                        skyMesh.material.uniforms.topColor.value.set(0x0a1628);
                        skyMesh.material.uniforms.bottomColor.value.set(0x1a3050);
                    }
                    break;
                case 1: // Beautiful Day
                    renderer.toneMappingExposure = 2.2;
                    scene.fog.color.set(0x5599cc);
                    if (skyMesh && skyMesh.material.uniforms) {
                        skyMesh.material.uniforms.topColor.value.set(0x3388ee);
                        skyMesh.material.uniforms.bottomColor.value.set(0x88ccff);
                    }
                    break;
                case 2: // Sunset
                    renderer.toneMappingExposure = 1.8;
                    scene.fog.color.set(0x2a1a10);
                    if (skyMesh && skyMesh.material.uniforms) {
                        skyMesh.material.uniforms.topColor.value.set(0x1a1040);
                        skyMesh.material.uniforms.bottomColor.value.set(0x884422);
                    }
                    break;
            }
            return envMode;
        },
        toggleFullView: () => {
            isFullView = !isFullView;
            return isFullView;
        },
        resetCamera: () => {
            isFullView = false;
            return false;
        },
        destroy: () => {
            window.removeEventListener('resize', onResize);
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('touchmove', onTouchMove);
            if (renderer) {
                renderer.dispose();
                if (container && container.contains(renderer.domElement)) {
                    container.removeChild(renderer.domElement);
                }
            }
            if (scene) {
                scene.traverse((child) => {
                    if (child instanceof THREE.Mesh) {
                        child.geometry.dispose();
                        if (Array.isArray(child.material)) {
                            child.material.forEach(m => m.dispose());
                        } else {
                            child.material.dispose();
                        }
                    }
                });
            }
        }
    };
}
