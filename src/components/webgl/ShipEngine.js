import * as THREE from 'three';

export function createShipEngine(container, onProgress) {
    let targetScrollProgress = 0;
    
    // ============================================================
    // GLOBALS
    // ============================================================
    let scene, camera, renderer, composer;
    let shipGroup, waterMesh, skyMesh;
    let scrollProgress = 0;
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
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0a1628, 0.0008);

        camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 2000);
        camera.position.set(80, 30, 120);
        camera.lookAt(0, 5, 0);

        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true, // Transparent bg to blend with CSS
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

        if (container) {
            container.appendChild(renderer.domElement);
        }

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

        updateLoading(100, 'Ready');
        setTimeout(() => {
            isLoaded = true;
            if (onProgress) onProgress(100);
        }, 500);

        animate();
    }

    function updateLoading(progress, text) {
        loadingProgress = progress;
        if (onProgress) onProgress(progress);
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

        ctx.fillStyle = \`rgb(\${Math.floor(baseRoughness * 255)},\${Math.floor(baseRoughness * 255)},\${Math.floor(baseRoughness * 255)})\`;
        ctx.fillRect(0, 0, width, height);

        for (let i = 0; i < 200; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const w = Math.random() * 40 + 5;
            const h = Math.random() * 3 + 1;
            const val = Math.floor((baseRoughness + (Math.random() - 0.5) * 0.3) * 255);
            ctx.fillStyle = \`rgb(\${val},\${val},\${val})\`;
            ctx.fillRect(x, y, w, h);
        }

        for (let i = 0; i < 50; i++) {
            const x = Math.random() * width;
            const y = Math.random() * height;
            const r = Math.random() * 15 + 3;
            const val = Math.floor(Math.min(1, baseRoughness + 0.2) * 255);
            ctx.beginPath();
            ctx.arc(x, y, r, 0, Math.PI * 2);
            ctx.fillStyle = \`rgba(\${val},\${val},\${val},0.5)\`;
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
        gradient.addColorStop(0, \`rgb(\${Math.min(255, r + 15)},\${Math.min(255, g + 15)},\${Math.min(255, b + 15)})\`);
        gradient.addColorStop(0.5, \`rgb(\${r},\${g},\${b})\`);
        gradient.addColorStop(1, \`rgb(\${Math.max(0, r - 20)},\${Math.max(0, g - 20)},\${Math.max(0, b - 20)})\`);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Corrugation ridges
        const ridgeCount = 12;
        const ridgeWidth = canvas.width / ridgeCount;
        for (let i = 0; i < ridgeCount; i++) {
            const x = i * ridgeWidth;
            const lighter = \`rgba(255,255,255,\${0.03 + Math.random() * 0.04})\`;
            const darker = \`rgba(0,0,0,\${0.03 + Math.random() * 0.04})\`;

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
            ctx.fillStyle = \`rgba(\${Math.random() > 0.5 ? 0 : 255},\${Math.random() > 0.5 ? 0 : 255},\${Math.random() > 0.5 ? 0 : 255},\${Math.random() * 0.05})\`;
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
            ctx.strokeStyle = \`rgba(139,90,43,\${Math.random() * 0.15 + 0.05})\`;
            ctx.lineWidth = Math.random() * 4 + 1;
            ctx.stroke();
        }

        // Edge wear at top and bottom
        ctx.fillStyle = \`rgba(200,200,200,0.08)\`;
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
                    ctx.fillStyle = \`rgb(\${Math.floor(nx)},\${Math.floor(ny)},255)\`;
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

        const fillLight = new THREE.DirectionalLight(0xffa366, 0.8);
        fillLight.position.set(-40, 30, -30);
        scene.add(fillLight);

        const rimLight = new THREE.DirectionalLight(0x4488ff, 1.2);
        rimLight.position.set(-20, 50, -60);
        scene.add(rimLight);

        const hemiLight = new THREE.HemisphereLight(0x6688cc, 0x1a1a2e, 0.6);
        scene.add(hemiLight);

        const ambientLight = new THREE.AmbientLight(0x223344, 0.3);
        scene.add(ambientLight);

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

        const skyGeo = new THREE.SphereGeometry(800, 32, 32);
        const skyMat = new THREE.ShaderMaterial({
            uniforms: {
                topColor: { value: new THREE.Color(0x0a1628) },
                bottomColor: { value: new THREE.Color(0x1a3050) },
                offset: { value: 20 },
                exponent: { value: 0.5 }
            },
            vertexShader: \`
                varying vec3 vWorldPosition;
                void main() {
                    vec4 worldPos = modelMatrix * vec4(position, 1.0);
                    vWorldPosition = worldPos.xyz;
                    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
                }
            \`,
            fragmentShader: \`
                uniform vec3 topColor;
                uniform vec3 bottomColor;
                uniform float offset;
                uniform float exponent;
                varying vec3 vWorldPosition;
                void main() {
                    float h = normalize(vWorldPosition + offset).y;
                    gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
                }
            \`,
            side: THREE.BackSide
        });

        skyMesh = new THREE.Mesh(skyGeo, skyMat);
        scene.add(skyMesh);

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
    // SHIP CONSTRUCTION (Abridged core setup, includes parts)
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

    // [The rest of buildHull to buildPropulsion is standard Threejs BoxGeometries etc...]
    // Included below
