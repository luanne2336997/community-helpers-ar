// ==================== BILINGUAL DICTIONARY (EN / 中文) ====================
const I18N = {
  en: {
    appTitle: 'Community Helpers',
    langToggle: '中文',
    chooseChar: 'Choose a character',
    tapToAR: 'Tap any 3D model to preview & open AR',
    subKapo: 'Student · 嘉寶',
    subPakching: 'Student · 柏澄',
    namePolice: 'Police',
    subPolice: 'Police Station',
    nameTeacher: 'Teacher',
    subTeacher: 'School',
    namePostman: 'Postman',
    subPostman: 'Post Office',
    nameDoctor: 'Doctor',
    subDoctor: 'Clinic / Hospital',
    back: '← Back',
    openAR: 'Open AR',
    arSheetHint: 'Swipe left/right to turn · Tap Open AR to place',
    navAR: 'AR Mode',
    navPhoto: 'Photo Mode',
    photoTitle: 'Add characters to a photo',
    photoSub: 'Choose an image from your phone.',
    choosePhoto: 'Choose Photo',
    photoHint: 'Drag character onto photo · Pinch to zoom',
    frameToggleOn: 'Frame: ON',
    frameToggleOff: 'Frame: OFF',
    turnLabel: 'Turn',
    tiltLabel: 'Angle',
    photoBtn: 'Photo',
    clearBtn: 'Clear',
    saveBtn: 'Save',
    instBadge: 'Quick Guide',
    instTitle: 'Community Helpers AR',
    instStep1: '<strong>AR Mode:</strong> Tap a character, then tap <strong>Open AR</strong> to place it on a real floor or chair.',
    instStep2: '<strong>Photo Mode:</strong> Upload a photo, tap characters to add, drag to move, pinch to zoom, and slide to turn.',
    instStep3: '<strong>Save:</strong> Download the <strong>Frame</strong> version or the <strong>Original</strong> photo.',
    startBtn: 'Got it',
    tapOutside: 'Tap anywhere outside to close',
    verFrame: 'Frame',
    verOriginal: 'Original',
    dlFrame: 'Download Frame',
    dlOriginal: 'Download Original',
  },
  zh: {
    appTitle: '社區小幫手 AR',
    langToggle: 'EN',
    chooseChar: '選擇角色',
    tapToAR: '點選任何 3D 角色即可預覽及開啟 AR',
    subKapo: '學生 · KaPo',
    subPakching: '學生 · PakChing',
    namePolice: '警察',
    subPolice: '警署',
    nameTeacher: '老師',
    subTeacher: '學校',
    namePostman: '郵差',
    subPostman: '郵局',
    nameDoctor: '醫生',
    subDoctor: '診所／醫院',
    back: '← 返回',
    openAR: '開啟 AR',
    arSheetHint: '左右滑動轉動角色 · 點按「開啟 AR」放置到實景',
    navAR: 'AR 模式',
    navPhoto: '相片模式',
    photoTitle: '把角色加到相片上',
    photoSub: '從手機選擇一張相片。',
    choosePhoto: '選擇相片',
    photoHint: '拖拉角色到相片上 · 雙指縮放',
    frameToggleOn: '相框：開',
    frameToggleOff: '相框：關',
    turnLabel: '轉動',
    tiltLabel: '視角',
    photoBtn: '換相',
    clearBtn: '清除',
    saveBtn: '儲存',
    instBadge: '簡易教學',
    instTitle: '社區小幫手 AR',
    instStep1: '<strong>AR 模式：</strong>點選角色，再按<strong>開啟 AR</strong> 放到真實地下或椅子上。',
    instStep2: '<strong>相片模式：</strong>上載相片後點選角色加入，可拖拉移動、雙指縮放及用滑桿左右轉動。',
    instStep3: '<strong>儲存相片：</strong>可自由下載<strong>相框版</strong>或<strong>原圖</strong>。',
    startBtn: '開始使用',
    tapOutside: '點按框外任何位置即可關閉',
    verFrame: '相框版',
    verOriginal: '原圖',
    dlFrame: '下載相框版',
    dlOriginal: '下載原圖',
  },
};

const CHARACTERS = {
  kapo: { key: 'kapo', nameEn: 'KaPo', nameZh: 'KaPo 嘉寶', modelUrl: './models/kapo.glb' },
  pakching: { key: 'pakching', nameEn: 'PakChing', nameZh: 'PakChing 柏澄', modelUrl: './models/pakching.glb' },
  police: { key: 'police', nameEn: 'Police', nameZh: '警察', modelUrl: './models/police.glb' },
  teacher: { key: 'teacher', nameEn: 'Teacher', nameZh: '老師', modelUrl: './models/teacher.glb' },
  postman: { key: 'postman', nameEn: 'Postman', nameZh: '郵差', modelUrl: './models/postman.glb' },
  doctor: { key: 'doctor', nameEn: 'Doctor', nameZh: '醫生', modelUrl: './models/doctor.glb' },
};

let currentLang = 'en';

// ==================== DOM REFS ====================
const btnLang = document.getElementById('btn-lang');
const btnHelp = document.getElementById('btn-help');
const langOpts = document.querySelectorAll('.lang-opt');
const instModal = document.getElementById('inst-modal');
const btnInstOk = document.getElementById('btn-inst-ok');

const tabAR = document.getElementById('tab-ar');
const tabPhoto = document.getElementById('tab-photo');
const viewAR = document.getElementById('view-ar');
const viewPhoto = document.getElementById('view-photo');

const arCards = document.querySelectorAll('.pastel-card');
const arSheet = document.getElementById('ar-sheet');
const btnCloseAR = document.getElementById('btn-close-ar');
const arSheetName = document.getElementById('ar-sheet-name');
const arViewer = document.getElementById('ar-viewer');

const photoInput = document.getElementById('photo-input');
const photoEmpty = document.getElementById('photo-empty');
const photoStage = document.getElementById('photo-stage');
const photoBg = document.getElementById('photo-bg');
const liveFrameOverlay = document.getElementById('live-frame-overlay');
const btnLiveFrame = document.getElementById('btn-live-frame');
const angleBadge = document.getElementById('angle-badge');
const photoLoader = document.getElementById('photo-loader');
const threeCanvas = document.getElementById('three-canvas');

const rotateBar = document.getElementById('rotate-bar');
const rotYSlider = document.getElementById('rot-y-slider');
const rotYVal = document.getElementById('rot-y-val');
const tiltXSlider = document.getElementById('tilt-x-slider');
const tiltXVal = document.getElementById('tilt-x-val');
const dragGhost = document.getElementById('drag-ghost');
const dragGhostImg = document.getElementById('drag-ghost-img');

const btnChoosePhoto = document.getElementById('btn-choose-photo');
const btnChangePhoto = document.getElementById('btn-change-photo');
const btnClearPhoto = document.getElementById('btn-clear-photo');
const btnSavePhoto = document.getElementById('btn-save-photo');
const dockCards = document.querySelectorAll('.dock-card');

const previewModal = document.getElementById('preview-modal');
const verFrameBtn = document.getElementById('ver-frame');
const verOrigBtn = document.getElementById('ver-orig');
const capturedImage = document.getElementById('captured-image');
const btnClosePreview = document.getElementById('btn-close-preview');
const btnDlFrame = document.getElementById('btn-dl-frame');
const btnDlOrig = document.getElementById('btn-dl-orig');
const flashEl = document.getElementById('flash');

// ==================== LANGUAGE SWITCHER ====================
function applyLanguage(lang) {
  currentLang = lang;
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === 'zh' ? 'zh-Hant' : 'en';
  btnLang.textContent = dict.langToggle;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.dataset.i18n;
    if (dict[key] !== undefined) {
      el.innerHTML = dict[key];
    }
  });

  langOpts.forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.setLang === lang);
  });
  updateFrameToggleLabel();
}

btnLang.addEventListener('click', () => applyLanguage(currentLang === 'en' ? 'zh' : 'en'));
langOpts.forEach((btn) => {
  btn.addEventListener('click', () => applyLanguage(btn.dataset.setLang));
});

// ==================== INSTRUCTION POP-UP ====================
btnHelp.addEventListener('click', () => instModal.classList.remove('hidden'));
btnInstOk.addEventListener('click', () => instModal.classList.add('hidden'));
// Close when clicking anywhere outside the instruction box!
instModal.addEventListener('click', (e) => {
  if (e.target === instModal) instModal.classList.add('hidden');
});

// ==================== MODE SWITCHING ====================
function setMode(mode) {
  const isAR = mode === 'ar';
  tabAR.classList.toggle('active', isAR);
  tabAR.setAttribute('aria-selected', String(isAR));
  tabPhoto.classList.toggle('active', !isAR);
  tabPhoto.setAttribute('aria-selected', String(!isAR));

  viewAR.classList.toggle('active', isAR);
  viewPhoto.classList.toggle('active', !isAR);

  if (!isAR && !photoStage.classList.contains('hidden')) {
    resizeThree();
  }
}

tabAR.addEventListener('click', () => setMode('ar'));
tabPhoto.addEventListener('click', () => setMode('photo'));

// ==================== AR SHEET ====================
function openARSheet(key) {
  const char = CHARACTERS[key] || CHARACTERS.kapo;
  arSheetName.textContent = currentLang === 'zh' ? char.nameZh : char.nameEn;
  arViewer.setAttribute('src', char.modelUrl);
  arViewer.setAttribute('alt', `${char.nameEn} 3D model`);
  arSheet.classList.remove('hidden');
}

arCards.forEach((card) => {
  card.addEventListener('click', () => openARSheet(card.dataset.char));
});

btnCloseAR.addEventListener('click', () => arSheet.classList.add('hidden'));
arSheet.addEventListener('click', (e) => {
  if (e.target === arSheet) arSheet.classList.add('hidden');
});

// ==================== PRELOAD FRAME IMAGE ====================
const frameImg = new Image();
frameImg.src = './frame.png';

// ==================== PHOTO MODE (THREE.JS OVERLAY) ====================
let THREE = null;
let GLTFLoader = null;
let renderer = null;
let scene = null;
let camera = null;
let gltfLoader = null;
let shadowTexture = null;
const modelCache = new Map();
const placed = new Map();
let selectedKey = null;
let liveFrameOn = true;
let cameraPitchDeg = 8; // auto-detected from uploaded photo + user adjustable!

function updateFrameToggleLabel() {
  const dict = I18N[currentLang] || I18N.en;
  btnLiveFrame.textContent = liveFrameOn ? dict.frameToggleOn : dict.frameToggleOff;
  btnLiveFrame.classList.toggle('active', liveFrameOn);
  liveFrameOverlay.classList.toggle('off', !liveFrameOn);
}

btnLiveFrame.addEventListener('click', () => {
  liveFrameOn = !liveFrameOn;
  updateFrameToggleLabel();
});

function applyCameraPerspective(deg) {
  cameraPitchDeg = Math.max(-15, Math.min(40, deg));
  tiltXSlider.value = String(Math.round(cameraPitchDeg));
  tiltXVal.textContent = `${Math.round(cameraPitchDeg)}°`;
  if (!camera) return;
  const rad = (cameraPitchDeg * Math.PI) / 180;
  const dist = 5.2;
  camera.position.set(0, Math.sin(rad) * dist + 0.15, Math.cos(rad) * dist);
  camera.lookAt(0, 0.1, 0);
}

tiltXSlider.addEventListener('input', () => {
  applyCameraPerspective(Number(tiltXSlider.value));
});

// Lightweight automatic photo angle & horizon estimator
function detectPhotoAngle(imgEl) {
  try {
    const w = 96;
    const h = 96;
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const ctx = c.getContext('2d');
    ctx.drawImage(imgEl, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;

    // Compare horizontal edge energy in upper vs lower half to estimate camera pitch
    let upperEdges = 0;
    let lowerEdges = 0;
    for (let y = 2; y < h - 2; y++) {
      let rowDiff = 0;
      for (let x = 2; x < w - 2; x++) {
        const i = (y * w + x) * 4;
        const j = ((y + 1) * w + x) * 4;
        const g1 = (data[i] + data[i + 1] + data[i + 2]) / 3;
        const g2 = (data[j] + data[j + 1] + data[j + 2]) / 3;
        rowDiff += Math.abs(g1 - g2);
      }
      if (y < h * 0.45) upperEdges += rowDiff;
      else lowerEdges += rowDiff;
    }

    const ratio = lowerEdges / Math.max(1, upperEdges + lowerEdges);
    // More detail in lower half usually means looking down at a desk/chair/floor (~16-24 deg);
    // balanced/upper detail means looking straight ahead at a building (~4-10 deg)
    const estimatedDeg = Math.round(Math.max(4, Math.min(26, (ratio - 0.35) * 65)));
    applyCameraPerspective(estimatedDeg);

    const isPortrait = imgEl.naturalHeight >= imgEl.naturalWidth;
    if (currentLang === 'zh') {
      angleBadge.textContent = `已偵測${isPortrait ? '直向' : '橫向'}相片 · 視角 ${estimatedDeg}°`;
    } else {
      angleBadge.textContent = `Auto angle: ${estimatedDeg}° (${isPortrait ? 'Portrait' : 'Landscape'})`;
    }
  } catch (err) {
    applyCameraPerspective(8);
  }
}

// Both Original and Framed photo outputs
let origDataUrl = null;
let origBlob = null;
let frameDataUrl = null;
let frameBlob = null;
let previewVersion = 'frame'; // 'frame' | 'original'

async function ensureThree() {
  if (THREE && GLTFLoader) return true;
  try {
    const [t, l] = await Promise.all([
      import('three'),
      import('three/addons/loaders/GLTFLoader.js'),
    ]);
    THREE = t;
    GLTFLoader = l.GLTFLoader;
    return true;
  } catch (err) {
    console.error('Three.js load failed:', err);
    return false;
  }
}

function createShadowTex() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 6, size / 2, size / 2, size / 2);
  g.addColorStop(0, 'rgba(20, 18, 15, 0.38)');
  g.addColorStop(0.55, 'rgba(20, 18, 15, 0.14)');
  g.addColorStop(1, 'rgba(20, 18, 15, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  return new THREE.CanvasTexture(c);
}

async function initThree() {
  if (renderer) return true;
  const ok = await ensureThree();
  if (!ok) return false;

  gltfLoader = new GLTFLoader();
  renderer = new THREE.WebGLRenderer({
    canvas: threeCanvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;

  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(0, 0.4, 5.2);
  camera.lookAt(0, 0.1, 0);

  scene.add(new THREE.HemisphereLight(0xffffff, 0xe8dfd0, 1.6));
  const keyLight = new THREE.DirectionalLight(0xffffff, 1.15);
  keyLight.position.set(3, 5, 6);
  scene.add(keyLight);

  applyCameraPerspective(cameraPitchDeg);

  shadowTexture = createShadowTex();
  resizeThree();
  window.addEventListener('resize', resizeThree);
  setupGestures();
  renderer.setAnimationLoop(() => {
    if (viewPhoto.classList.contains('active') && !photoStage.classList.contains('hidden')) {
      renderer.render(scene, camera);
    }
  });
  return true;
}

function resizeThree() {
  if (!renderer || !camera) return;
  const w = threeCanvas.clientWidth || window.innerWidth;
  const h = threeCanvas.clientHeight || window.innerHeight;
  if (w === 0 || h === 0) return;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function normalizeModel(gltfScene) {
  const wrap = new THREE.Group();
  wrap.add(gltfScene);
  wrap.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(wrap);
  const size = new THREE.Vector3();
  box.getSize(size);
  const scale = 1.9 / Math.max(size.y, 0.001);
  gltfScene.scale.setScalar(scale);
  wrap.updateMatrixWorld(true);

  const sBox = new THREE.Box3().setFromObject(wrap);
  const center = new THREE.Vector3();
  sBox.getCenter(center);
  gltfScene.position.x -= center.x;
  gltfScene.position.z -= center.z;
  gltfScene.position.y -= sBox.min.y;
  return wrap;
}

function loadModel(char) {
  return new Promise((resolve, reject) => {
    if (modelCache.has(char.key)) {
      resolve(modelCache.get(char.key).clone(true));
      return;
    }
    const label = currentLang === 'zh' ? char.nameZh : char.nameEn;
    photoLoader.textContent = `${label}…`;
    photoLoader.classList.remove('hidden');
    gltfLoader.load(
      char.modelUrl,
      (gltf) => {
        const norm = normalizeModel(gltf.scene);
        modelCache.set(char.key, norm);
        photoLoader.classList.add('hidden');
        resolve(norm.clone(true));
      },
      (xhr) => {
        if (xhr.lengthComputable && xhr.total > 0) {
          const pct = Math.min(99, Math.round((xhr.loaded / xhr.total) * 100));
          photoLoader.textContent = `${label} ${pct}%`;
        }
      },
      (err) => {
        photoLoader.classList.add('hidden');
        reject(err);
      }
    );
  });
}

function syncRotateSlider() {
  const entry = selectedKey ? placed.get(selectedKey) : null;
  if (!entry) {
    rotateBar.classList.add('hidden');
    return;
  }
  rotateBar.classList.remove('hidden');
  let deg = Math.round((entry.rotY * 180) / Math.PI) % 360;
  if (deg > 180) deg -= 360;
  if (deg < -180) deg += 360;
  rotYSlider.value = String(deg);
  rotYVal.textContent = `${deg}°`;
}

function updateSelection() {
  placed.forEach((entry) => {
    if (entry.ring) entry.ring.visible = entry.key === selectedKey;
  });
  dockCards.forEach((c) => {
    c.classList.toggle('active', c.dataset.add === selectedKey);
  });
  syncRotateSlider();
}

function applyTransform(entry) {
  entry.group.position.set(entry.x, entry.y, 0);
  entry.group.scale.setScalar(entry.scale);
  // Pure Y-axis vertical turnaround rotation!
  entry.group.rotation.set(0, entry.rotY, 0);
}

rotYSlider.addEventListener('input', () => {
  const entry = selectedKey ? placed.get(selectedKey) : null;
  if (!entry) return;
  const deg = Number(rotYSlider.value);
  entry.rotY = (deg * Math.PI) / 180;
  rotYVal.textContent = `${deg}°`;
  applyTransform(entry);
});

function screenToWorld(clientX, clientY) {
  const rect = threeCanvas.getBoundingClientRect();
  const ndcX = ((clientX - rect.left) / rect.width) * 2 - 1;
  const ndcY = -((clientY - rect.top) / rect.height) * 2 + 1;
  const dist = camera.position.distanceTo(new THREE.Vector3(0, 0.1, 0));
  const vFov = (camera.fov * Math.PI) / 180;
  const visH = 2 * Math.tan(vFov / 2) * dist;
  const visW = visH * camera.aspect;
  return {
    x: Math.max(-2.5, Math.min(2.5, ndcX * (visW / 2))),
    y: Math.max(-2.3, Math.min(1.6, ndcY * (visH / 2) - 0.55)),
  };
}

async function addCharacterToPhoto(key, customX = null, customY = null) {
  const char = CHARACTERS[key];
  if (!char) return;
  const ok = await initThree();
  if (!ok) return;

  if (placed.has(key)) {
    const entry = placed.get(key);
    if (customX !== null && customY !== null) {
      entry.x = customX;
      entry.y = customY;
      applyTransform(entry);
    }
    selectedKey = key;
    updateSelection();
    return;
  }

  try {
    const model = await loadModel(char);
    const group = new THREE.Group();

    const shadow = new THREE.Mesh(
      new THREE.PlaneGeometry(1.4, 0.85),
      new THREE.MeshBasicMaterial({ map: shadowTexture, transparent: true, depthWrite: false })
    );
    shadow.rotation.x = -Math.PI / 2;
    shadow.position.y = 0.008;
    group.add(shadow);

    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.62, 0.72, 32),
      new THREE.MeshBasicMaterial({ color: 0x1ea7a0, side: THREE.DoubleSide, transparent: true, opacity: 0.85, depthWrite: false })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = 0.015;
    group.add(ring);

    group.add(model);
    scene.add(group);

    const offset = ((placed.size % 3) - 1) * 0.55;
    const x = customX !== null ? customX : offset;
    const y = customY !== null ? customY : -0.65;
    const entry = { key, group, ring, x, y, scale: 0.9, rotY: 0 };
    placed.set(key, entry);
    applyTransform(entry);
    selectedKey = key;
    updateSelection();
  } catch (err) {
    console.error('Failed to add character:', err);
  }
}

function clearPlaced() {
  if (!scene) return;
  placed.forEach((e) => scene.remove(e.group));
  placed.clear();
  selectedKey = null;
  updateSelection();
}

function getWorldPerPx() {
  const dist = camera.position.z;
  const vFov = (camera.fov * Math.PI) / 180;
  return (2 * Math.tan(vFov / 2) * dist) / (threeCanvas.clientHeight || window.innerHeight);
}

function pickNearest(clientX, clientY) {
  if (!camera || placed.size === 0) return null;
  const rect = threeCanvas.getBoundingClientRect();
  let best = null;
  let bestD = Infinity;
  placed.forEach((entry) => {
    const v = new THREE.Vector3(entry.x, entry.y + 0.9 * entry.scale, 0).project(camera);
    const sx = ((v.x + 1) / 2) * rect.width + rect.left;
    const sy = ((-v.y + 1) / 2) * rect.height + rect.top;
    const d = Math.hypot(clientX - sx, clientY - sy);
    if (d < bestD && d < 170 * Math.max(0.7, entry.scale)) {
      bestD = d;
      best = entry.key;
    }
  });
  return best;
}

function setupGestures() {
  const ptrs = new Map();
  let lastSingle = null;
  let lastDist = null;
  let lastMidX = null;

  threeCanvas.addEventListener('pointerdown', (e) => {
    threeCanvas.setPointerCapture(e.pointerId);
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (ptrs.size === 1) {
      const hit = pickNearest(e.clientX, e.clientY);
      if (hit) {
        selectedKey = hit;
        updateSelection();
      }
      lastSingle = { x: e.clientX, y: e.clientY };
    } else if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      lastDist = Math.hypot(b.x - a.x, b.y - a.y);
      lastMidX = (a.x + b.x) / 2;
    }
  });

  threeCanvas.addEventListener('pointermove', (e) => {
    if (!ptrs.has(e.pointerId)) return;
    ptrs.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const entry = selectedKey ? placed.get(selectedKey) : null;
    if (!entry) return;

    if (ptrs.size === 1 && lastSingle) {
      const dx = e.clientX - lastSingle.x;
      const dy = e.clientY - lastSingle.y;
      if (e.buttons === 2 || e.shiftKey) {
        // Right-drag / Shift+drag turns cleanly around Y-axis
        entry.rotY += dx * 0.018;
        syncRotateSlider();
      } else {
        const upp = getWorldPerPx();
        entry.x = Math.max(-2.6, Math.min(2.6, entry.x + dx * upp));
        entry.y = Math.max(-2.5, Math.min(1.8, entry.y - dy * upp));
      }
      lastSingle = { x: e.clientX, y: e.clientY };
      applyTransform(entry);
    } else if (ptrs.size === 2) {
      const [a, b] = [...ptrs.values()];
      const d = Math.hypot(b.x - a.x, b.y - a.y);
      const midX = (a.x + b.x) / 2;
      if (lastDist && lastDist > 10) {
        entry.scale = Math.max(0.3, Math.min(3.0, entry.scale * (d / lastDist)));
      }
      // 2-finger horizontal slide turns cleanly around Y-axis!
      if (lastMidX !== null) {
        entry.rotY += (midX - lastMidX) * 0.015;
        syncRotateSlider();
      }
      lastDist = d;
      lastMidX = midX;
      applyTransform(entry);
    }
  });

  const endPtr = (e) => {
    ptrs.delete(e.pointerId);
    if (ptrs.size === 1) {
      const [r] = [...ptrs.values()];
      lastSingle = { x: r.x, y: r.y };
      lastDist = null;
      lastMidX = null;
    } else if (ptrs.size === 0) {
      lastSingle = null;
      lastDist = null;
      lastMidX = null;
    }
  };
  threeCanvas.addEventListener('pointerup', endPtr);
  threeCanvas.addEventListener('pointercancel', endPtr);
  threeCanvas.addEventListener('contextmenu', (e) => e.preventDefault());

  threeCanvas.addEventListener(
    'wheel',
    (e) => {
      const entry = selectedKey ? placed.get(selectedKey) : null;
      if (!entry) return;
      e.preventDefault();
      entry.scale = Math.max(0.3, Math.min(3.0, entry.scale * (e.deltaY < 0 ? 1.08 : 0.92)));
      applyTransform(entry);
    },
    { passive: false }
  );
}

// Photo upload & capture
btnChoosePhoto.addEventListener('click', () => photoInput.click());
btnChangePhoto.addEventListener('click', () => photoInput.click());
btnClearPhoto.addEventListener('click', clearPlaced);

// Drag from dock directly onto photo OR simple tap to add!
let dockDrag = null;

dockCards.forEach((card) => {
  card.addEventListener('pointerdown', (e) => {
    const key = card.dataset.add;
    const thumb = card.querySelector('img')?.src || '';
    dockDrag = {
      key,
      startX: e.clientX,
      startY: e.clientY,
      dragging: false,
      pointerId: e.pointerId,
    };
    card.setPointerCapture(e.pointerId);
    dragGhostImg.src = thumb;
    dragGhost.style.left = `${e.clientX}px`;
    dragGhost.style.top = `${e.clientY}px`;
  });

  card.addEventListener('pointermove', (e) => {
    if (!dockDrag || dockDrag.pointerId !== e.pointerId) return;
    const dx = e.clientX - dockDrag.startX;
    const dy = e.clientY - dockDrag.startY;
    // Start dragging onto photo once user pulls upward/outward
    if (!dockDrag.dragging && (dy < -16 || Math.hypot(dx, dy) > 22)) {
      dockDrag.dragging = true;
      dragGhost.classList.remove('hidden');
    }
    if (dockDrag.dragging) {
      e.preventDefault();
      dragGhost.style.left = `${e.clientX}px`;
      dragGhost.style.top = `${e.clientY}px`;
    }
  });

  const endDockDrag = async (e) => {
    if (!dockDrag || dockDrag.pointerId !== e.pointerId) return;
    const { key, dragging } = dockDrag;
    dockDrag = null;
    dragGhost.classList.add('hidden');

    if (dragging) {
      await initThree();
      const pos = screenToWorld(e.clientX, e.clientY);
      addCharacterToPhoto(key, pos.x, pos.y);
    } else {
      addCharacterToPhoto(key);
    }
  };

  card.addEventListener('pointerup', endDockDrag);
  card.addEventListener('pointercancel', endDockDrag);
});

photoInput.addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async (ev) => {
    photoBg.onload = async () => {
      photoEmpty.classList.add('hidden');
      photoStage.classList.remove('hidden');
      setMode('photo');
      await initThree();
      requestAnimationFrame(() => {
        resizeThree();
        detectPhotoAngle(photoBg);
      });
    };
    photoBg.src = ev.target.result;
  };
  reader.readAsDataURL(file);
  e.target.value = '';
});

function drawCover(ctx, src, srcW, srcH, dx, dy, dw, dh) {
  const sr = srcW / srcH;
  const dr = dw / dh;
  let sx = 0, sy = 0, sw = srcW, sh = srcH;
  if (sr > dr) {
    sw = srcH * dr;
    sx = (srcW - sw) / 2;
  } else {
    sh = srcW / dr;
    sy = (srcH - sh) / 2;
  }
  ctx.drawImage(src, sx, sy, sw, sh, dx, dy, dw, dh);
}

function setPreviewVersion(ver) {
  previewVersion = ver;
  verFrameBtn.classList.toggle('active', ver === 'frame');
  verOrigBtn.classList.toggle('active', ver === 'original');
  capturedImage.src = ver === 'frame' && frameDataUrl ? frameDataUrl : origDataUrl;
}

verFrameBtn.addEventListener('click', () => setPreviewVersion('frame'));
verOrigBtn.addEventListener('click', () => setPreviewVersion('original'));

btnSavePhoto.addEventListener('click', async () => {
  const ok = await initThree();
  if (!ok) return;

  placed.forEach((e) => { if (e.ring) e.ring.visible = false; });
  renderer.render(scene, camera);

  const vw = threeCanvas.clientWidth || window.innerWidth;
  const vh = threeCanvas.clientHeight || window.innerHeight;
  const scale = Math.min(2, window.devicePixelRatio || 1.5);

  // 1. Original Version (photo + 3D characters)
  const origCanvas = document.createElement('canvas');
  origCanvas.width = Math.round(vw * scale);
  origCanvas.height = Math.round(vh * scale);
  const octx = origCanvas.getContext('2d');
  if (photoBg.naturalWidth > 0) {
    drawCover(octx, photoBg, photoBg.naturalWidth, photoBg.naturalHeight, 0, 0, origCanvas.width, origCanvas.height);
  }
  octx.drawImage(threeCanvas, 0, 0, origCanvas.width, origCanvas.height);

  // 2. Frame Version (1080x1920 with uploaded KaPo & PakChing plaid frame!)
  const fCanvas = document.createElement('canvas');
  fCanvas.width = 1080;
  fCanvas.height = 1920;
  const fctx = fCanvas.getContext('2d');
  fctx.fillStyle = '#ffffff';
  fctx.fillRect(0, 0, 1080, 1920);
  // Place original composite inside the frame's exact transparent cutout (108, 192, 864x1536)
  drawCover(fctx, origCanvas, origCanvas.width, origCanvas.height, 108, 192, 864, 1536);
  if (frameImg.complete && frameImg.naturalWidth > 0) {
    fctx.drawImage(frameImg, 0, 0, 1080, 1920);
  }

  updateSelection();

  flashEl.classList.add('show');
  setTimeout(() => flashEl.classList.remove('show'), 150);

  origDataUrl = origCanvas.toDataURL('image/png');
  frameDataUrl = fCanvas.toDataURL('image/png');
  origCanvas.toBlob((b) => { origBlob = b; }, 'image/png');
  fCanvas.toBlob((b) => { frameBlob = b; }, 'image/png');

  setPreviewVersion('frame');
  previewModal.classList.remove('hidden');
});

btnClosePreview.addEventListener('click', () => previewModal.classList.add('hidden'));
previewModal.addEventListener('click', (e) => {
  if (e.target === previewModal) previewModal.classList.add('hidden');
});

async function triggerDownload(blob, dataUrl, suffix) {
  const filename = `community-helpers-${suffix}-${Date.now()}.png`;
  if (blob && navigator.canShare) {
    const file = new File([blob], filename, { type: 'image/png' });
    if (navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: 'Community Helpers AR' });
        return;
      } catch (err) {
        if (err && err.name === 'AbortError') return;
      }
    }
  }
  if (!dataUrl) return;
  const a = document.createElement('a');
  a.download = filename;
  a.href = dataUrl;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

btnDlFrame.addEventListener('click', () => triggerDownload(frameBlob, frameDataUrl, 'frame'));
btnDlOrig.addEventListener('click', () => triggerDownload(origBlob, origDataUrl, 'original'));

// Initialize default language
applyLanguage('en');
updateFrameToggleLabel();
