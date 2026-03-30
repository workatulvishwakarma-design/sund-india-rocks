const fs = require('fs');

try {
    let content = fs.readFileSync('C:/Users/rajti/Downloads/website-b636f817-bd63-45f5-94ff-84e02666a216/index.html', 'utf8');

    // Find script tags
    const scriptStart = content.indexOf('<script>');
    const scriptEnd = content.indexOf('</script>');
    if (scriptStart === -1 || scriptEnd === -1) {
        throw new Error('No script tags found');
    }
    
    let jsCode = content.substring(scriptStart + 8, scriptEnd);

    // Strip out the IIFE wrapper
    jsCode = jsCode.replace(/^\s*\(\s*function\(\)\s*\{[\s\S]*?'use strict';/, '');
    jsCode = jsCode.replace(/\}\)\(\);\s*$/, '');
    
    // Replace THREE.sRGBEncoding -> THREE.SRGBColorSpace
    jsCode = jsCode.replace(/THREE\.sRGBEncoding/g, 'THREE.SRGBColorSpace');

    // Remove `let targetScrollProgress = 0;` because we'll inject it.
    jsCode = jsCode.replace(/let targetScrollProgress = 0;/g, '');
    
    // Silence missing DOM element errors so WebGL can render without the demo UI components
    jsCode = jsCode.replace(/document\.querySelectorAll\('.section-content'\)/g, '([])');
    jsCode = jsCode.replace(/document\.getElementById\('btn-auto'\)/g, '({classList:{add:()=>null,toggle:()=>null},addEventListener:()=>null})');
    jsCode = jsCode.replace(/document\.getElementById\('btn-wireframe'\)/g, '({classList:{add:()=>null,toggle:()=>null},addEventListener:()=>null})');
    jsCode = jsCode.replace(/document\.getElementById\('btn-env'\)/g, '({classList:{add:()=>null,toggle:()=>null},addEventListener:()=>null})');
    jsCode = jsCode.replace(/document\.getElementById\('nav-hint'\)/g, '({classList:{add:()=>null,remove:()=>null},addEventListener:()=>null})');
    jsCode = jsCode.replace(/document\.getElementById\('canvas-container'\)/g, 'container');
    jsCode = jsCode.replace(/document\.getElementById\('loading-screen'\)/g, '({classList:{add:x=>null,remove:x=>null}})');
    jsCode = jsCode.replace(/document\.getElementById\('loading-bar'\)/g, '({style:{width:0}})');
    jsCode = jsCode.replace(/document\.getElementById\('loading-text'\)/g, '({textContent:null, innerHTML:null})');
    jsCode = jsCode.replace(/document\.getElementById\('fps-counter'\)/g, '({textContent:null})');

    const wrapper = `import * as THREE from 'three';

export function createShipEngine(container, onProgress) {
    let targetScrollProgress = 0;
    
    ${jsCode}

    // OVERRIDES FOR INTEGRATION

    // Expose control API
    const engineAPI = {
        updateScroll: function(progress) {
            targetScrollProgress = progress;
        },
        destroy: function() {
            window.removeEventListener('resize', onResize);
            window.removeEventListener('mousemove', onMouseMove);
            document.removeEventListener('touchmove', onTouchMove);
            if(typeof renderer !== 'undefined' && renderer) {
                renderer.dispose();
                if(container && container.contains(renderer.domElement)) {
                    container.removeChild(renderer.domElement);
                }
            }
            if(typeof scene !== 'undefined' && scene) {
                scene.traverse((child) => {
                    if(child.geometry) child.geometry.dispose();
                    if(child.material) {
                        if(Array.isArray(child.material)) child.material.forEach(m => m.dispose());
                        else child.material.dispose();
                    }
                });
            }
        }
    };

    // Replace the default event setup to prevent window scroll hijacking
    setupEvents = function() {
        window.addEventListener('resize', onResize);
        window.addEventListener('mousemove', onMouseMove);
        document.addEventListener('touchmove', onTouchMove, { passive: true });
    };

    // Replace the default init completely to bind to our container
    init = function() {
        scene = new THREE.Scene();
        scene.fog = new THREE.FogExp2(0x0a1628, 0.0008);

        camera = new THREE.PerspectiveCamera(35, window.innerWidth / window.innerHeight, 0.1, 2000);
        camera.position.set(80, 30, 120);
        camera.lookAt(0, 5, 0);

        renderer = new THREE.WebGLRenderer({
            antialias: true,
            alpha: true, // Transparent bg to blend with CSS cleanly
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
    };

    // Override internal progress updates
    updateLoading = function(perf, text) {
        if (onProgress) onProgress(perf);
    };

    // Bypass fps/stat counters in production
    const originalAnimate = animate;
    animate = function() {
        requestAnimationFrame(animate);

        const delta = clock.getDelta();
        const time = clock.getElapsedTime();

        // Smooth scroll progress
        scrollProgress += (targetScrollProgress - scrollProgress) * 0.05;

        // Smooth mouse
        mouseX += (targetMouseX - mouseX) * 0.05;
        mouseY += (targetMouseY - mouseY) * 0.05;

        // Camera
        if(typeof getCameraState === 'function') {
            const camState = getCameraState(scrollProgress);
            const mouseOffsetX = mouseX * 5;
            const mouseOffsetY = mouseY * 3;

            let finalPos = camState.pos.clone();
            finalPos.x += mouseOffsetX;
            finalPos.y += mouseOffsetY;

            if (autoRotate) {
                const rotAngle = time * 0.05;
                const radius = finalPos.length();
                const currentAngle = Math.atan2(finalPos.z, finalPos.x) + rotAngle * 0.1;
                finalPos.x = Math.cos(currentAngle) * radius * 0.7;
                finalPos.z = Math.sin(currentAngle) * radius * 0.7;
            }

            camera.position.lerp(finalPos, 0.03);
            const currentTarget = new THREE.Vector3();
            camera.getWorldDirection(currentTarget);
            camera.lookAt(camState.target);
        }

        // Ship gentle rocking
        if (typeof shipGroup !== 'undefined' && shipGroup) {
             shipGroup.rotation.x = Math.sin(time * 0.3) * 0.008;
             shipGroup.rotation.z = Math.sin(time * 0.2) * 0.005;
             shipGroup.position.y = 2 + Math.sin(time * 0.4) * 0.3;
        }

        // Rotate radars
        if(typeof allMeshes !== 'undefined') {
            allMeshes.forEach(mesh => {
                if (mesh.userData.isRadar) mesh.rotation.y = time * 1.5;
                if (mesh.userData.isRadar2) mesh.rotation.y = -time * 2;
                if (mesh.userData.isRadar3) mesh.rotation.y = time * 1.2;
            });
        }

        // Animate water
        if (typeof waterMesh !== 'undefined' && waterMesh) {
             waterMesh.material.normalMap.offset.x = time * 0.005;
             waterMesh.material.normalMap.offset.y = time * 0.003;

             if(waterMesh.geometry && waterMesh.geometry.attributes && waterMesh.geometry.attributes.position) {
                 const positions = waterMesh.geometry.attributes.position;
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
        }

        renderer.render(scene, camera);
    };

    // Init and Return API
    init();

    return engineAPI;
}
`;

    fs.mkdirSync('src/components/webgl', { recursive: true });
    // Write out ShipEngine.js
    // I am suppressing linter errors since this is ported code
    fs.writeFileSync('src/components/webgl/ShipEngine.ts', '// @ts-nocheck\n' + wrapper);
    console.log('Successfully generated ShipEngine.ts');

} catch(e) {
    console.error(e);
}
