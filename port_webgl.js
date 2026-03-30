const fs = require('fs');
const path = require('path');

const sourcePath = 'c:/Users/rajti/Downloads/website-b636f817-bd63-45f5-94ff-84e02666a216/index.html';
const targetPath = 'src/components/webgl/ShipEngine.ts';

try {
    const content = fs.readFileSync(sourcePath, 'utf8');

    // Find the start and end of the main script block
    // It starts with (function() { and ends with })();
    const startMarker = "(function() {";
    const endMarker = "})();";
    
    const startIndex = content.indexOf(startMarker);
    const endIndex = content.lastIndexOf(endMarker);

    if (startIndex === -1 || endIndex === -1) {
        console.error("Could not find IIFE markers in index.html");
        process.exit(1);
    }

    // Extract the JS content
    let jsCode = content.substring(startIndex + startMarker.length, endIndex);
    
    // Safety: strip 'use strict'; if present
    jsCode = jsCode.replace("'use strict';", "");

    // Modernization: Replace sRGBEncoding with SRGBColorSpace for newer Three.js versions
    jsCode = jsCode.replace(/THREE\.sRGBEncoding/g, 'THREE.SRGBColorSpace');
    jsCode = jsCode.replace(/outputEncoding/g, 'outputColorSpace');

    // We need to strip out the global event listener at the very end
    // It looks like: window.addEventListener('DOMContentLoaded', init);
    jsCode = jsCode.replace(/window\.addEventListener\('DOMContentLoaded', init\);/g, "// removed global init");

    // We also need to silence the DOM element checks that don't exist in our React environment yet
    // Or we map them to the engine logic.
    jsCode = jsCode.replace(/document\.getElementById\('canvas-container'\)/g, "container");
    jsCode = jsCode.replace(/document\.getElementById\('loading-screen'\)/g, "({classList:{add:x=>null,remove:x=>null}})");
    jsCode = jsCode.replace(/document\.getElementById\('loading-bar'\)/g, "({style:{width:0}})");
    jsCode = jsCode.replace(/document\.getElementById\('loading-text'\)/g, "({textContent:null})");
    jsCode = jsCode.replace(/document\.getElementById\('fps-counter'\)/g, "({textContent:null})");
    jsCode = jsCode.replace(/document\.getElementById\('nav-hint'\)/g, "({classList:{add:()=>null,remove:()=>null}})");
    jsCode = jsCode.replace(/document\.querySelectorAll\('\.section-content'\)/g, "([])");

    // The script also tries to bind buttons that aren't there
    jsCode = jsCode.replace(/document\.getElementById\('btn-auto'\)/g, "({classList:{add:()=>null,toggle:()=>null},addEventListener:()=>null})");
    jsCode = jsCode.replace(/document\.getElementById\('btn-wireframe'\)/g, "({classList:{add:()=>null,toggle:()=>null},addEventListener:()=>null})");
    jsCode = jsCode.replace(/document\.getElementById\('btn-env'\)/g, "({classList:{add:()=>null,toggle:()=>null},addEventListener:()=>null})");

    const template = `// @ts-nocheck
import * as THREE from 'three';

/**
 * SG GROUP - ShipEngine
 * Robust port of the vanilla WebGL cargo ship demo.
 * Encapsulated to run within React/Next.js and controlled by GSAP.
 */
export function createShipEngine(container: HTMLElement, onProgress?: (pct: number) => void) {
    // Inject the source code here
    ${jsCode}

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
`;

    fs.writeFileSync(targetPath, template);
    console.log("Successfully ported ShipEngine.ts");
} catch (error) {
    console.error("Porting failed:", error);
    process.exit(1);
}
