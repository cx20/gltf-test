function getInitialModelInfo() {
    let modelInfo = ModelIndex.getCurrentModel();
    if (!modelInfo) {
        modelInfo = TutorialModelIndex.getCurrentModel();
    }
    if (!modelInfo) {
        modelInfo = TutorialPbrModelIndex.getCurrentModel();
    }
    if (!modelInfo) {
        modelInfo = TutorialFurtherPbrModelIndex.getCurrentModel();
    }
    if (!modelInfo) {
        modelInfo = TutorialFeatureTestModelIndex.getCurrentModel();
    }
    if (!modelInfo) {
        modelInfo = TutorialComparePbrModelIndex.getCurrentModel();
    }
    if (!modelInfo) {
        modelInfo = TutorialExtensionTestModelIndex.getCurrentModel();
    }
    if (!modelInfo) {
        modelInfo = TutorialWipExtensionTestModelIndex.getCurrentModel();
    }
    return modelInfo;
}

import { GltfView } from "gltf-viewer";
import * as dat from 'dat.gui';

// Absolute URL: the 1.2.0 resource loader normalizes away leading "../" segments of relative paths.
const LIB_ROOT = new URL("../../libs/khronos-gltf-rv/1.2.0/", location.href).href;

// glTF Sample Renderer 1.2.0 hardcodes the PhysX WASM location as "./libs/physx-js-webidl.wasm",
// which resolves against the page URL. Redirect that request to the bundled copy.
const PHYSX_WASM_URL = LIB_ROOT + "libs/physx-js-webidl.wasm";
const originalFetch = window.fetch.bind(window);
window.fetch = function (input, init) {
    if (typeof input === 'string' && input.endsWith('libs/physx-js-webidl.wasm')) {
        input = PHYSX_WASM_URL;
    }
    return originalFetch(input, init);
};

// ---- Physics (KHR_physics_rigid_bodies, built-in NVIDIA PhysX) ----
// The PhysX WASM is about 5 MB, so it is only loaded for models that use physics.
let physicsEnginePromise = null;
function usesPhysics(gltf) {
    return gltf?.extensionsUsed?.includes('KHR_physics_rigid_bodies') ?? false;
}
function ensurePhysicsEngine() {
    if (!physicsEnginePromise) {
        physicsEnginePromise = state.physicsController.initializeEngine('NvidiaPhysX').then(function() {
            console.log('PhysX ' + state.physicsController.getEngineVersion() + ' initialized');
        });
    }
    return physicsEnginePromise;
}
function applyPhysicsDebug() {
    if (!state.physicsController.engine) return;
    state.physicsController.enableDebugColliders(obj.PHYSICS_DEBUG);
    state.physicsController.enableDebugJoints(obj.PHYSICS_DEBUG);
}

// GUI
let gui = new dat.GUI();

var obj = {
	ROTATE: false,
	CAMERA: "",
	IBL: true,
	PHYSICS_DEBUG: true,
	VARIANT: ""
}
let guiRotate = gui.add(obj, 'ROTATE').name('Rotate');
let guiIBL    = gui.add(obj, 'IBL').name('IBL');
let guiPhysicsDebug = gui.add(obj, 'PHYSICS_DEBUG').name('Physics Debug');
let guiCameras = null;
let guiVariantNames = null;
const initialModelInfo = getInitialModelInfo();
const dropZone = document.getElementById('dropZone');
const dropZoneMessage = document.getElementById('dropZoneMessage');
const fileInput = document.getElementById('fileInput');
let currentObjectUrls = [];

function setDropZoneMessage(message, isError) {
    dropZoneMessage.textContent = message;
    dropZone.classList.toggle('error', !!isError);
}

function showDropZone(message, isError) {
    if (message) {
        setDropZoneMessage(message, isError);
    }
    dropZone.classList.remove('hidden');
}

function hideDropZone() {
    dropZone.classList.add('hidden');
    dropZone.classList.remove('dragover');
    dropZone.classList.remove('error');
}

function revokeCurrentObjectUrls() {
    currentObjectUrls.forEach(function(url) {
        URL.revokeObjectURL(url);
    });
    currentObjectUrls = [];
}

function getFileExtension(name) {
    const lastDot = name.lastIndexOf('.');
    return lastDot >= 0 ? name.slice(lastDot).toLowerCase() : '';
}

function isExternalUri(uri) {
    return uri
        && !uri.startsWith('data:')
        && !uri.startsWith('blob:')
        && !/^[a-z]+:/i.test(uri);
}

function getBasename(path) {
    return path.split('/').pop();
}

function createTrackedObjectUrl(fileOrBlob, objectUrls) {
    const url = URL.createObjectURL(fileOrBlob);
    objectUrls.push(url);
    return url;
}

async function createDroppedModelSource(fileList) {
    const files = Array.from(fileList);
    const modelFile = files.find(function(file) {
        const extension = getFileExtension(file.name);
        return extension === '.glb' || extension === '.gltf';
    });

    if (!modelFile) {
        throw new Error('Please drop a .glb or .gltf file.');
    }

    const fileMap = new Map();
    files.forEach(function(file) {
        fileMap.set(file.name, file);
        fileMap.set(getBasename(file.name), file);
        if (file.webkitRelativePath) {
            fileMap.set(file.webkitRelativePath, file);
            fileMap.set(getBasename(file.webkitRelativePath), file);
        }
    });

    const objectUrls = [];
    const resourceUrls = new Map();

    if (getFileExtension(modelFile.name) === '.glb') {
        return {
            url: createTrackedObjectUrl(modelFile, objectUrls),
            displayName: modelFile.name,
            objectUrls: objectUrls,
        };
    }

    const gltfJson = JSON.parse(await modelFile.text());

    function resolveObjectUrl(uri) {
        if (!isExternalUri(uri)) {
            return uri;
        }
        const decodedUri = decodeURIComponent(uri);
        const file = fileMap.get(decodedUri) || fileMap.get(getBasename(decodedUri));
        if (!file) {
            return uri;
        }
        if (!resourceUrls.has(file)) {
            resourceUrls.set(file, createTrackedObjectUrl(file, objectUrls));
        }
        return resourceUrls.get(file);
    }

    if (Array.isArray(gltfJson.buffers)) {
        gltfJson.buffers.forEach(function(buffer) {
            if (buffer.uri) buffer.uri = resolveObjectUrl(buffer.uri);
        });
    }
    if (Array.isArray(gltfJson.images)) {
        gltfJson.images.forEach(function(image) {
            if (image.uri) image.uri = resolveObjectUrl(image.uri);
        });
    }

    const gltfBlob = new Blob([JSON.stringify(gltfJson)], { type: 'model/gltf+json' });
    return {
        url: createTrackedObjectUrl(gltfBlob, objectUrls),
        displayName: modelFile.name,
        objectUrls: objectUrls,
    };
}

function buildModelSourceFromInfo(modelInfo) {
    let url = "../../" + modelInfo.category + "/" + modelInfo.path;
    if (modelInfo.url) {
        url = modelInfo.url;
    }
    return {
        modelInfo: modelInfo,
        // Absolute URL: the 1.2.0 resource loader normalizes away leading "../" segments.
        url: new URL(url, location.href).href,
    };
}

function clearModelControls() {
    obj.CAMERA = "";
    obj.VARIANT = "";
    if (guiCameras) {
        gui.remove(guiCameras);
        guiCameras = null;
    }
    if (guiVariantNames) {
        gui.remove(guiVariantNames);
        guiVariantNames = null;
    }
}

async function applyLoadedGltf(gltf) {
    if (usesPhysics(gltf)) {
        await ensurePhysicsEngine();
    }
    // Tear down the physics simulation of the previous model before replacing it.
    state.physicsController.pauseSimulation();
    if (state.gltf) {
        state.physicsController.resetScene(state.gltf);
    }

    resizeCanvas();
    console.log('model loaded');
    state.gltf = gltf;
    const defaultScene = state.gltf.scene;
    state.sceneIndex = defaultScene === undefined ? 0 : defaultScene;
    state.cameraNodeIndex = undefined;

    // Since 1.2.0 the renderer selects cameras by node index (state.cameraNodeIndex).
    const cameraNodeIndices = [];
    state.gltf.nodes.forEach(function(node, index) {
        if (node.camera !== undefined) cameraNodeIndices.push(index);
    });
    if (cameraNodeIndices.length > 0) {
        let cameraNames = ["User Camera"].concat(cameraNodeIndices.map((nodeIndex, index) => "camera" + index));
        obj.CAMERA = cameraNames[0];
        guiCameras = gui.add(obj, 'CAMERA', cameraNames).name("Camera");
        guiCameras.onChange(function(value) {
            const selectedIndex = cameraNames.indexOf(value) - 1;
            state.cameraNodeIndex = selectedIndex < 0 ? undefined : cameraNodeIndices[selectedIndex];
        });
    }

    if (state.gltf.scenes.length !== 0) {
        if (state.sceneIndex > state.gltf.scenes.length - 1) {
            state.sceneIndex = 0;
        }
        const scene = state.gltf.scenes[state.sceneIndex];
        scene.applyTransformHierarchy(state.gltf);
        state.userCamera.perspective.aspectRatio = canvas.width / canvas.height;
        state.userCamera.fitViewToScene(state.gltf, state.sceneIndex);

        state.animationIndices = [];
        for (let i = 0; i < gltf.animations.length; i++) {
            if (!gltf.nonDisjointAnimations(state.animationIndices).includes(i)) {
                state.animationIndices.push(i);
            }
        }
        state.animationTimer.start();

        // Builds the PhysX actors (no-op for models without KHR_physics_rigid_bodies).
        // GltfView.renderFrame() then steps the simulation every frame.
        state.physicsController.loadScene(state, state.sceneIndex);
        applyPhysicsDebug();
        state.physicsController.resumeSimulation();
    }
    hideDropZone();
}

async function loadModelSource(modelSource) {
    clearModelControls();
    revokeCurrentObjectUrls();
    currentObjectUrls = modelSource.objectUrls || [];
    showDropZone('Loading model...');
    try {
        const gltf = await resourceLoader.loadGltf(modelSource.url);
        await applyLoadedGltf(gltf);
    } catch (error) {
        if (modelSource.objectUrls) {
            modelSource.objectUrls.forEach(function(url) {
                URL.revokeObjectURL(url);
            });
        }
        console.error(error);
        showDropZone('Failed to load model: ' + (error.message || error), true);
    }
}

let isRotating = false;
guiRotate.onChange(function (value) {
    isRotating = value;
});
guiPhysicsDebug.onChange(function() {
    applyPhysicsDebug();
});

const canvas = document.getElementById('canvas');
const context = canvas.getContext('webgl2', {
    alpha: false,
    antialias: true
});

const dracoLib = undefined;
const ktxLib = undefined;
const libPath = LIB_ROOT + "libs/";

const view = new GltfView(context);

// Workaround for glTF Sample Renderer 1.2.0: physics debug lines are drawn with simple.frag into
// the main framebuffer, which has two draw buffers (color + R8UI tone-map flag). simple.frag only
// writes location 0, so WebGL rejects the draw ("Active draw buffers with missing fragment shader
// outputs") and no colliders appear. Give it the same outputs as the renderer's debug_shape.frag.
const shaderSources = view.renderer?.shaderCache?.sources;
if (shaderSources?.has('simple.frag')) {
    shaderSources.set('simple.frag', [
        'precision highp float;',
        'layout(location = 0) out vec4 g_finalColor;',
        'layout(location = 1) out uint toneMapFlag;',
        'uniform vec4 u_Color;',
        'void main() {',
        '    g_finalColor = u_Color;',
        '    toneMapFlag = 0u;',
        '}',
    ].join('\n'));
}
//const resourceLoader = view.createResourceLoader();
const resourceLoader = view.createResourceLoader(dracoLib, ktxLib, libPath);
const state = view.createState();

const resizeCanvas = () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    state.userCamera.perspective.aspectRatio = canvas.width / canvas.height;
};

const hdrFile = 'https://cx20.github.io/gltf-test/textures/hdr/papermill.hdr';
//const lurFile = {lut_sheen_E_file: 'https://github.khronos.org/glTF-Sample-Viewer-Release/assets/images/lut_sheen_E.png'};
const lurFile = {lut_sheen_E_file: LIB_ROOT + 'assets/lut_sheen_E.png'};

await resourceLoader
    .loadEnvironment(hdrFile, lurFile)
    .then((environment) => {
        console.log('environment loaded');
        state.environment = environment;
        state.renderingParameters.blurEnvironmentMap = false;

        guiIBL.onChange(function(value) {
            state.environment = value ? environment : undefined;
        });
    });

if (initialModelInfo) {
    await loadModelSource(buildModelSourceFromInfo(initialModelInfo));
} else {
    showDropZone('Drag & drop a .glb or .gltf model here, or click to choose files.');
}

let angle = 0;
const update = () => {
    view.renderFrame(state, canvas.clientWidth, canvas.clientHeight);

    if (isRotating) {
        const rotationSpeed = 2;
        state.userCamera.orbit(rotationSpeed, 0);
    }
    
    window.requestAnimationFrame(update);
};

window.addEventListener('resize', resizeCanvas);

window.requestAnimationFrame(update);

function handleDragEvent(event) {
    event.preventDefault();
    event.stopPropagation();
}

function setDragActive(isActive) {
    dropZone.classList.toggle('dragover', isActive);
    if (isActive) {
        setDropZoneMessage('Drop glTF/glb files here');
        dropZone.classList.remove('hidden');
    } else if (!state.gltf) {
        showDropZone('Drag & drop a .glb or .gltf model here, or click to choose files.');
    } else {
        hideDropZone();
    }
}

async function handleModelFiles(fileList) {
    if (!fileList || fileList.length === 0) {
        return;
    }
    try {
        const modelSource = await createDroppedModelSource(fileList);
        await loadModelSource(modelSource);
    } catch (error) {
        console.error(error);
        showDropZone('Failed to load model: ' + (error.message || error), true);
    }
}

function setupDropZone() {
    dropZone.addEventListener('click', function() {
        fileInput.click();
    });
    dropZone.addEventListener('dragenter', function(event) {
        handleDragEvent(event);
        setDragActive(true);
    });
    dropZone.addEventListener('dragover', function(event) {
        handleDragEvent(event);
        setDragActive(true);
    });
    dropZone.addEventListener('dragleave', function(event) {
        handleDragEvent(event);
        if (event.target === dropZone) {
            setDragActive(false);
        }
    });
    dropZone.addEventListener('drop', async function(event) {
        handleDragEvent(event);
        setDragActive(false);
        await handleModelFiles(event.dataTransfer.files);
    });
    fileInput.addEventListener('change', async function(event) {
        await handleModelFiles(event.target.files);
        fileInput.value = '';
    });
    document.addEventListener('dragenter', function(event) {
        handleDragEvent(event);
        setDragActive(true);
    });
    document.addEventListener('dragover', handleDragEvent);
    document.addEventListener('drop', async function(event) {
        handleDragEvent(event);
        setDragActive(false);
        await handleModelFiles(event.dataTransfer.files);
    });
}

setupDropZone();

let isDragging = false;
let previousMousePosition = { x: 0, y: 0 };

canvas.addEventListener('mousedown', (event) => {
    isDragging = true;
    previousMousePosition.x = event.clientX;
    previousMousePosition.y = event.clientY;
});

canvas.addEventListener('mouseup', () => {
    isDragging = false;
});

canvas.addEventListener('mousemove', (event) => {
    if (!isDragging) return;

    const deltaX = event.clientX - previousMousePosition.x;
    const deltaY = event.clientY - previousMousePosition.y;

    state.userCamera.orbit(deltaX, deltaY);

    previousMousePosition.x = event.clientX;
    previousMousePosition.y = event.clientY;
});

canvas.addEventListener('wheel', (event) => {
    const deltaZoom = event.deltaY * -0.01;
    state.userCamera.zoomBy(deltaZoom);
});

