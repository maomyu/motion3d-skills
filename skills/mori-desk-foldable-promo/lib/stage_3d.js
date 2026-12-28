// Pure Three.js r187 WebGL2 Cinema Oblique 3D Hardware, Machined Titanium & Choreography Stage (V2)
import * as THREE from './three-webgl2.min.js';
import {
  SKINS, SKIN_MAP, clamp01, easeOutCubic, easeInOutCubic, easeOutBack, easeSpring,
  renderIPhoneScreen, renderFoldableOuter, renderFoldableOuterPalate,
  renderFoldableInnerLeft, renderFoldableInnerRight,
  renderPopupCardFront, renderPopupCardBack, renderPolaroidCard, renderFlavorWheelCard,
  renderOverlay2D, drawStickyNote
} from './ui_screens.js';

export const BPM = 108.0;
export const B = 60.0 / BPM; // 0.5555555556s per beat
export const DURATION = 30.0;

export const SCENES = [
  { id: 'S01', name: 'opening-steep',   label: 'Steep - First Flush',       start: 0.000,         end: +(1*B).toFixed(4) },
  { id: 'S02', name: 'opening-pour',    label: 'Pour - Uji Sencha',         start: +(1*B).toFixed(4),    end: +(2*B).toFixed(4) },
  { id: 'S03', name: 'opening-savor',   label: 'Savor - Kyoto Dawn',        start: +(2*B).toFixed(4),    end: +(3*B).toFixed(4) },
  { id: 'S04', name: 'bumper-morning',  label: 'Morning Cup.',              start: +(3*B).toFixed(4),    end: +(4*B).toFixed(4) },
  { id: 'S05', name: 'iphone-widget',   label: 'Tap once - Quick Shelf',    start: +(4*B).toFixed(4),    end: +(7.5*B).toFixed(4) },
  { id: 'S06', name: 'iphone-sheet',    label: 'Choose Morning Brew Sheet', start: +(7.5*B).toFixed(4),  end: +(10.5*B).toFixed(4) },
  { id: 'S07', name: 'foldable-closed', label: 'Unfold - Pocket folded',    start: +(10.5*B).toFixed(4), end: +(14*B).toFixed(4) },
  { id: 'S08', name: 'foldable-unfold', label: '3D Hinge Unfold 0->180',    start: +(14*B).toFixed(4),   end: +(17.5*B).toFixed(4) },
  { id: 'S09', name: 'card-3d-flip',    label: 'Daily steep - 3D Flip',     start: +(17.5*B).toFixed(4), end: +(21*B).toFixed(4) },
  { id: 'S10', name: 'journal-polaroid',label: 'Tea journal - 3D Polaroid', start: +(21*B).toFixed(4),   end: +(24*B).toFixed(4) },
  { id: 'S11', name: 'tasting-wheel',   label: 'Tasting wheel - 3D Card',   start: +(24*B).toFixed(4),   end: +(26*B).toFixed(4) },
  { id: 'S12', name: 'checklist-ticks', label: 'Sticky 3-Check Beat-Lock',  start: +(26*B).toFixed(4),   end: +(28*B).toFixed(4) },
  { id: 'S13', name: 'macro-caddy',     label: 'In your caddy - Macro',     start: +(28*B).toFixed(4),   end: +(30*B).toFixed(4) },
  { id: 'S14', name: 'chronicle-drop',  label: 'Your tea chronicle.',       start: +(30*B).toFixed(4),   end: +(32*B).toFixed(4) },
  { id: 'S15', name: 'gallery-brewlog', label: 'Gallery - Brew Log',        start: +(32*B).toFixed(4),   end: +(34.5*B).toFixed(4) },
  { id: 'S16', name: 'gallery-palate',  label: 'Gallery - Palate Atlas',    start: +(34.5*B).toFixed(4), end: +(37*B).toFixed(4) },
  { id: 'S17', name: 'gallery-origins', label: 'Gallery - Origin Pulse',    start: +(37*B).toFixed(4),   end: +(39.5*B).toFixed(4) },
  { id: 'S18', name: 'trio-pullback',   label: 'Every screen - 3 Devices',  start: +(39.5*B).toFixed(4), end: +(46*B).toFixed(4) },
  { id: 'S19', name: 'endplate-mori',   label: 'Mori - Every cup',          start: +(46*B).toFixed(4),   end: 30.000 },
];

function lerp(a, b, t) { return a + (b - a) * t; }

function makeRoundedRectShape(w, h, radii) {
  const [rtl, rtr, rbr, rbl] = Array.isArray(radii) ? radii : [radii, radii, radii, radii];
  const x0 = -w * 0.5, x1 = w * 0.5;
  const y0 = -h * 0.5, y1 = h * 0.5;
  const s = new THREE.Shape();
  s.moveTo(x0 + rbl, y0);
  s.lineTo(x1 - rbr, y0);
  if (rbr > 0) s.quadraticCurveTo(x1, y0, x1, y0 + rbr);
  s.lineTo(x1, y1 - rtr);
  if (rtr > 0) s.quadraticCurveTo(x1, y1, x1 - rtr, y1);
  s.lineTo(x0 + rtl, y1);
  if (rtl > 0) s.quadraticCurveTo(x0, y1, x0, y1 - rtl);
  s.lineTo(x0, y0 + rbl);
  if (rbl > 0) s.quadraticCurveTo(x0, y0, x0 + rbl, y0);
  return s;
}

function makeRoundedPlaneGeometry(w, h, radii, segs = 14) {
  const shape = makeRoundedRectShape(w, h, radii);
  const geom = new THREE.ShapeGeometry(shape, segs);
  const pos = geom.attributes.position;
  const uv = new Float32Array(pos.count * 2);
  for (let i = 0; i < pos.count; i++) {
    uv[i * 2]     = (pos.getX(i) + w * 0.5) / w;
    uv[i * 2 + 1] = (pos.getY(i) + h * 0.5) / h;
  }
  geom.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return geom;
}

function createSoftShadowTexture(radiusFrac = 0.16, darkness = 0.62) {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 512, 512);

  const pad = 88;
  const rw = 512 - pad * 2, rh = 512 - pad * 2;
  const rr = Math.min(rw, rh) * radiusFrac;

  const drawBox = (blur, alpha, inset = 0) => {
    ctx.save();
    ctx.filter = `blur(${blur}px)`;
    ctx.fillStyle = `rgba(14, 8, 3, ${alpha})`;
    const x = pad + inset, y = pad + inset, w = rw - inset * 2, h = rh - inset * 2;
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  drawBox(42, darkness * 0.52, -6);
  drawBox(18, darkness * 0.65, 4);
  drawBox(6,  darkness * 0.55, 10);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// High-contrast Apple-keynote brushed-titanium studio PMREM softbox rig!
function createStudioPMREM(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color('#2A2622');

  const addPanel = (col, pos, scale, rot = [0, 0, 0]) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide })
    );
    m.position.set(...pos);
    m.scale.set(...scale);
    m.rotation.set(...rot);
    envScene.add(m);
  };

  // Sharp bright specular studio strip lights alternating with dark negative-fill cards
  // -> produces razor-sharp Apple titanium chamfer reflections on oblique angles!
  addPanel('#FFFFFF', [-5, 5, 8],   [12, 6, 1],  [0.32, 0.35, 0]);
  addPanel('#FFF2D8', [8, -4, 6],   [9, 4.5, 1], [-0.25, -0.52, 0]);
  addPanel('#E4F0FF', [-9, -3, 3.5],[6, 11, 1],  [0, Math.PI * 0.44, 0]);
  addPanel('#FFFDF8', [0, 8, 5.5],  [16, 2.2, 1],[Math.PI * 0.35, 0, 0]);
  addPanel('#181512', [0, -9, 3],   [18, 5, 1],  [-Math.PI * 0.42, 0, 0]);
  addPanel('#1E1B18', [9, 3, 2],    [4, 14, 1],  [0, -Math.PI * 0.46, 0]);
  addPanel('#9C7A58', [0, 0, -6],   [24, 24, 1], [0, 0, 0]);

  const rt = pmrem.fromScene(envScene, 0.025);
  pmrem.dispose();
  return rt.texture;
}

function makeCanvasTexture(w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = 8;
  return { canvas, ctx, tex };
}

export class MoriDeskStage {
  constructor(webglCanvas, overlayCanvas, assets) {
    this.webglCanvas = webglCanvas;
    this.overlayCanvas = overlayCanvas;
    this.overlayCtx = overlayCanvas.getContext('2d');
    this.assets = assets;
    this.skin = SKIN_MAP['warm-oak'];
    this.lastUIKey = {};

    this.renderer = new THREE.WebGLRenderer({
      canvas: webglCanvas,
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(1);
    this.renderer.setSize(1920, 1080, false);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#A9835C');
    this.envTex = createStudioPMREM(this.renderer);
    this.scene.environment = this.envTex;

    this.camera = new THREE.PerspectiveCamera(35, 1920 / 1080, 0.1, 80);
    this.camera.up.set(0, 1, 0);

    // Cinema Directional Key Light (top-left morning window!) + Controlled Fill for deep oak shadows!
    this.hemiLight = new THREE.HemisphereLight('#FFF5E6', '#6A4E34', 0.56);
    this.scene.add(this.hemiLight);

    this.keyLight = new THREE.DirectionalLight('#FFEED4', 2.25);
    this.keyLight.position.set(-8.5, 6.8, 12.5);
    this.keyLight.castShadow = true;
    this.keyLight.shadow.mapSize.set(2048, 2048);
    this.keyLight.shadow.camera.near = 2;
    this.keyLight.shadow.camera.far = 36;
    this.keyLight.shadow.camera.left = -13;
    this.keyLight.shadow.camera.right = 13;
    this.keyLight.shadow.camera.top = 10;
    this.keyLight.shadow.camera.bottom = -10;
    this.keyLight.shadow.bias = -0.00035;
    this.keyLight.shadow.radius = 4.2;
    this.scene.add(this.keyLight);

    // Crisp side-back rim kicker to illuminate brushed titanium chamfers & chrome hinge edges!
    this.rimLight = new THREE.DirectionalLight('#EEF6FF', 1.15);
    this.rimLight.position.set(10.5, -6.5, 6.5);
    this.scene.add(this.rimLight);

    this.glintLight = new THREE.PointLight('#FFF9EC', 3.4, 18, 1.4);
    this.glintLight.position.set(-3.0, 2.2, 4.5);
    this.scene.add(this.glintLight);

    this.shadowTex = createSoftShadowTexture(0.16, 0.64);
    this.cardShadowTex = createSoftShadowTexture(0.12, 0.54);

    // Machined Brushed Titanium & Mirror-Polished Chrome Hinge Materials
    this.matTitanium = new THREE.MeshStandardMaterial({
      color: '#CFD4DA',
      metalness: 0.94,
      roughness: 0.19,
      envMapIntensity: 1.72,
    });
    this.matTitaniumChamfer = new THREE.MeshStandardMaterial({
      color: '#E6E9ED',
      metalness: 0.98,
      roughness: 0.10,
      envMapIntensity: 2.0,
    });
    this.matChromeHinge = new THREE.MeshStandardMaterial({
      color: '#EAEEF2',
      metalness: 0.98,
      roughness: 0.09,
      envMapIntensity: 2.1,
    });
    this.matGlassBezel = new THREE.MeshPhysicalMaterial({
      color: '#0A0B0D',
      metalness: 0.08,
      roughness: 0.06,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      envMapIntensity: 1.35,
    });
    this.matScreenGlassOverlay = new THREE.MeshPhysicalMaterial({
      color: '#FFFFFF',
      transparent: true,
      opacity: 0.055,
      metalness: 0.0,
      roughness: 0.03,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      envMapIntensity: 1.4,
      depthWrite: false,
    });

    this._buildDesk();
    this._buildIPhone();
    this._buildFoldable();
    this._buildClosedFoldable();
    this._buildPencilAndSticky();

    renderFoldableOuter(this.texFoldOuter.ctx, 520, 1100, this.assets);
    this.texFoldOuter.tex.needsUpdate = true;
    renderFoldableOuterPalate(this.texClosedPalate.ctx, 520, 1100);
    this.texClosedPalate.tex.needsUpdate = true;
    renderPopupCardFront(this.texPopupFront.ctx, 640, 820, this.assets);
    this.texPopupFront.tex.needsUpdate = true;
    renderPopupCardBack(this.texPopupBack.ctx, 640, 820, this.assets);
    this.texPopupBack.tex.needsUpdate = true;
    renderPolaroidCard(this.texPolaroid.ctx, 600, 750, this.assets);
    this.texPolaroid.tex.needsUpdate = true;

    this.setSkin('warm-oak');
  }

  _buildDesk() {
    const tex = new THREE.Texture(this.assets.deskOak);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    tex.anisotropy = 8;
    tex.wrapS = THREE.MirroredRepeatWrapping;
    tex.wrapT = THREE.MirroredRepeatWrapping;
    tex.repeat.set(1.0, 1.0);

    this.deskMat = new THREE.MeshStandardMaterial({
      map: tex,
      color: new THREE.Color('#FFFFFF'),
      roughness: 0.56,
      metalness: 0.03,
      envMapIntensity: 0.36,
    });
    // Wide seamless desk surface covering low-oblique wide camera views!
    this.deskMesh = new THREE.Mesh(new THREE.PlaneGeometry(46, 30), this.deskMat);
    this.deskMesh.receiveShadow = true;
    this.deskMesh.position.set(0, 0, 0);
    this.scene.add(this.deskMesh);
  }

  _makeShadowPlane(w, h, tex = this.shadowTex, opacity = 0.72) {
    const mat = new THREE.MeshBasicMaterial({
      map: tex,
      transparent: true,
      opacity,
      depthWrite: false,
      toneMapped: false,
    });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat);
    m.position.z = 0.004;
    return m;
  }

  _buildIPhone() {
    this.iphoneRoot = new THREE.Group();
    this.scene.add(this.iphoneRoot);

    const W = 2.66, H = 5.46, D = 0.25;
    this.iphoneShadow = this._makeShadowPlane(W * 1.54, H * 1.32, this.shadowTex, 0.74);
    this.iphoneShadow.position.set(0.24, -0.26, 0.004);
    this.iphoneRoot.add(this.iphoneShadow);

    this.iphoneBody = new THREE.Group();
    this.iphoneRoot.add(this.iphoneBody);

    // Thicker machined brushed titanium unibody with crisp specular chamfer!
    const shape = makeRoundedRectShape(W, H, 0.44);
    const bodyGeo = new THREE.ExtrudeGeometry(shape, {
      depth: D,
      bevelEnabled: true,
      bevelSegments: 6,
      steps: 1,
      bevelSize: 0.055,
      bevelThickness: 0.048,
    });
    const bodyMesh = new THREE.Mesh(bodyGeo, this.matTitanium);
    bodyMesh.position.z = 0.048;
    bodyMesh.castShadow = true;
    bodyMesh.receiveShadow = true;
    this.iphoneBody.add(bodyMesh);

    // Polished metallic chamfer highlight bezel ring
    const rimGeo = makeRoundedPlaneGeometry(W + 0.015, H + 0.015, 0.43);
    const rimMesh = new THREE.Mesh(rimGeo, this.matTitaniumChamfer);
    rimMesh.position.z = D + 0.095;
    this.iphoneBody.add(rimMesh);

    // Precision side titanium buttons
    const btnR = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.50, 0.10), this.matChromeHinge);
    btnR.position.set(W * 0.5 + 0.055, 0.72, D * 0.5 + 0.048);
    this.iphoneBody.add(btnR);
    const btnL1 = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.36, 0.10), this.matChromeHinge);
    btnL1.position.set(-W * 0.5 - 0.055, 1.04, D * 0.5 + 0.048);
    this.iphoneBody.add(btnL1);
    const btnL2 = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.36, 0.10), this.matChromeHinge);
    btnL2.position.set(-W * 0.5 - 0.055, 0.56, D * 0.5 + 0.048);
    this.iphoneBody.add(btnL2);

    // Deep glossy jet-black OLED front glass bezel (unmistakable Apple hardware silhouette!)
    const bezelMesh = new THREE.Mesh(makeRoundedPlaneGeometry(W - 0.08, H - 0.08, 0.39), this.matGlassBezel);
    bezelMesh.position.z = D + 0.099;
    this.iphoneBody.add(bezelMesh);

    // High-DPI live iPhone screen inset inside sleek black glass border
    this.texIPhone = makeCanvasTexture(600, 1280);
    const scrMesh = new THREE.Mesh(
      makeRoundedPlaneGeometry(W - 0.30, H - 0.30, 0.30),
      new THREE.MeshBasicMaterial({ map: this.texIPhone.tex, toneMapped: false })
    );
    scrMesh.position.z = D + 0.104;
    this.iphoneBody.add(scrMesh);

    const glassTop = new THREE.Mesh(makeRoundedPlaneGeometry(W - 0.08, H - 0.08, 0.39), this.matScreenGlassOverlay);
    glassTop.position.z = D + 0.108;
    this.iphoneBody.add(glassTop);
  }

  _buildFoldable() {
    this.foldRoot = new THREE.Group();
    this.scene.add(this.foldRoot);

    const halfW = 3.14, H = 4.70, D = 0.165;
    this.foldD = D;

    this.foldShadowRight = this._makeShadowPlane(halfW * 1.48, H * 1.30, this.shadowTex, 0.72);
    this.foldShadowRight.position.set(halfW * 0.5 + 0.22, -0.24, 0.004);
    this.foldRoot.add(this.foldShadowRight);

    this.foldShadowLeft = this._makeShadowPlane(halfW * 1.48, H * 1.30, this.shadowTex, 0.72);
    this.foldShadowLeft.position.set(-halfW * 0.5 + 0.22, -0.24, 0.004);
    this.foldRoot.add(this.foldShadowLeft);

    this.foldDevice = new THREE.Group();
    this.foldRoot.add(this.foldDevice);

    // --- RIGHT HALF ---
    this.rightHalf = new THREE.Group();
    this.foldDevice.add(this.rightHalf);

    const rShape = makeRoundedRectShape(halfW, H, [0.02, 0.38, 0.38, 0.02]);
    const rGeo = new THREE.ExtrudeGeometry(rShape, {
      depth: D,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.042,
      bevelThickness: 0.036,
    });
    const rBody = new THREE.Mesh(rGeo, this.matTitanium);
    rBody.position.set(halfW * 0.5, 0, 0.036);
    rBody.castShadow = true;
    rBody.receiveShadow = true;
    this.rightHalf.add(rBody);

    // Polished metallic front chamfer trim
    const rRim = new THREE.Mesh(makeRoundedPlaneGeometry(halfW + 0.01, H + 0.01, [0.01, 0.36, 0.36, 0.01]), this.matTitaniumChamfer);
    rRim.position.set(halfW * 0.5, 0, D + 0.071);
    this.rightHalf.add(rRim);

    // Deeper sleek jet-black inner glass bezel!
    const rBezel = new THREE.Mesh(makeRoundedPlaneGeometry(halfW - 0.06, H - 0.09, [0.01, 0.32, 0.32, 0.01]), this.matGlassBezel);
    rBezel.position.set(halfW * 0.5, 0, D + 0.075);
    this.rightHalf.add(rBezel);

    this.texFoldRight = makeCanvasTexture(880, 1100);
    const rScr = new THREE.Mesh(
      makeRoundedPlaneGeometry(halfW - 0.22, H - 0.30, [0.0, 0.23, 0.23, 0.0]),
      new THREE.MeshBasicMaterial({ map: this.texFoldRight.tex, toneMapped: false })
    );
    rScr.position.set(halfW * 0.5 - 0.08, 0, D + 0.080);
    this.rightHalf.add(rScr);

    const rGlass = new THREE.Mesh(makeRoundedPlaneGeometry(halfW - 0.06, H - 0.09, [0.01, 0.32, 0.32, 0.01]), this.matScreenGlassOverlay);
    rGlass.position.set(halfW * 0.5, 0, D + 0.084);
    this.rightHalf.add(rGlass);

    // --- PRECISION BRUSHED-CHROME HINGE SPINE + MACHINED END CAPS ---
    const hingeZ = D + 0.082;
    this.hingeZ = hingeZ;
    this.centerHinge = new THREE.Mesh(new THREE.CylinderGeometry(0.086, 0.086, H + 0.06, 32), this.matChromeHinge);
    this.centerHinge.position.set(0, 0, hingeZ - 0.044);
    this.centerHinge.castShadow = true;
    this.foldDevice.add(this.centerHinge);

    // Sculpted chrome hinge end-caps at top and bottom edge
    for (const sgn of [-1, 1]) {
      const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.12, 24), this.matTitaniumChamfer);
      cap.position.set(0, sgn * (H * 0.5 + 0.01), hingeZ - 0.044);
      this.foldDevice.add(cap);
    }

    // --- LEFT HALF PIVOTED AT EXACT HINGE AXIS (0, 0, hingeZ) ---
    this.leftPivot = new THREE.Group();
    this.leftPivot.position.set(0, 0, hingeZ);
    this.foldDevice.add(this.leftPivot);

    const lShape = makeRoundedRectShape(halfW, H, [0.38, 0.02, 0.02, 0.38]);
    const lGeo = new THREE.ExtrudeGeometry(lShape, {
      depth: D,
      bevelEnabled: true,
      bevelSegments: 5,
      steps: 1,
      bevelSize: 0.042,
      bevelThickness: 0.036,
    });
    const lBody = new THREE.Mesh(lGeo, this.matTitanium);
    lBody.position.set(-halfW * 0.5, 0, -D - 0.046);
    lBody.castShadow = true;
    lBody.receiveShadow = true;
    this.leftPivot.add(lBody);

    const lRim = new THREE.Mesh(makeRoundedPlaneGeometry(halfW + 0.01, H + 0.01, [0.36, 0.01, 0.01, 0.36]), this.matTitaniumChamfer);
    lRim.position.set(-halfW * 0.5, 0, -0.011);
    this.leftPivot.add(lRim);

    const lBezel = new THREE.Mesh(makeRoundedPlaneGeometry(halfW - 0.06, H - 0.09, [0.32, 0.01, 0.01, 0.32]), this.matGlassBezel);
    lBezel.position.set(-halfW * 0.5, 0, -0.007);
    this.leftPivot.add(lBezel);

    this.texFoldLeft = makeCanvasTexture(880, 1100);
    const lScr = new THREE.Mesh(
      makeRoundedPlaneGeometry(halfW - 0.22, H - 0.30, [0.23, 0.0, 0.0, 0.23]),
      new THREE.MeshBasicMaterial({ map: this.texFoldLeft.tex, toneMapped: false })
    );
    lScr.position.set(-halfW * 0.5 + 0.08, 0, -0.002);
    this.leftPivot.add(lScr);

    const lGlass = new THREE.Mesh(makeRoundedPlaneGeometry(halfW - 0.06, H - 0.09, [0.32, 0.01, 0.01, 0.32]), this.matScreenGlassOverlay);
    lGlass.position.set(-halfW * 0.5, 0, 0.002);
    this.leftPivot.add(lGlass);

    // Outer Cover Screen on BACK face of leftHalf (visible facing UP when closed!)
    const outerRim = new THREE.Mesh(makeRoundedPlaneGeometry(halfW - 0.06, H - 0.06, [0.33, 0.16, 0.16, 0.33]), this.matTitaniumChamfer);
    outerRim.position.set(-halfW * 0.5, 0, -D - 0.083);
    outerRim.rotation.y = Math.PI;
    this.leftPivot.add(outerRim);

    const outerBezel = new THREE.Mesh(makeRoundedPlaneGeometry(halfW - 0.14, H - 0.12, [0.30, 0.14, 0.14, 0.30]), this.matGlassBezel);
    outerBezel.position.set(-halfW * 0.5, 0, -D - 0.087);
    outerBezel.rotation.y = Math.PI;
    this.leftPivot.add(outerBezel);

    this.texFoldOuter = makeCanvasTexture(520, 1100);
    const outerScr = new THREE.Mesh(
      makeRoundedPlaneGeometry(halfW - 0.34, H - 0.32, [0.22, 0.10, 0.10, 0.22]),
      new THREE.MeshBasicMaterial({ map: this.texFoldOuter.tex, toneMapped: false })
    );
    outerScr.position.set(-halfW * 0.5, 0, -D - 0.092);
    outerScr.rotation.y = Math.PI;
    this.leftPivot.add(outerScr);

    const outerGlass = new THREE.Mesh(makeRoundedPlaneGeometry(halfW - 0.14, H - 0.12, [0.30, 0.14, 0.14, 0.30]), this.matScreenGlassOverlay);
    outerGlass.position.set(-halfW * 0.5, 0, -D - 0.096);
    outerGlass.rotation.y = Math.PI;
    this.leftPivot.add(outerGlass);

    // =========================================================================
    // 3D INTERACTIVE POP-UP / FLIPPING / FLOATING CARDS
    // =========================================================================
    const screenTopZ = D + 0.088;

    // 1) Shot 09: 3D Flipping Detail Card
    const cw = 2.48, ch = 3.16, cd = 0.052;
    this.popupShadow = this._makeShadowPlane(cw * 1.50, ch * 1.40, this.cardShadowTex, 0.56);
    this.popupShadow.position.set(1.42, -0.05, screenTopZ + 0.004);
    this.foldDevice.add(this.popupShadow);

    this.popupCard = new THREE.Group();
    this.popupCard.position.set(1.42, -0.05, screenTopZ + 0.04);
    this.foldDevice.add(this.popupCard);

    const cGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(cw, ch, 0.22), {
      depth: cd, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.016, bevelThickness: 0.012,
    });
    const cEdge = new THREE.Mesh(cGeo, new THREE.MeshStandardMaterial({ color: '#E8DFD0', metalness: 0.20, roughness: 0.28 }));
    cEdge.position.z = -cd * 0.5;
    cEdge.castShadow = true;
    this.popupCard.add(cEdge);

    this.texPopupFront = makeCanvasTexture(640, 820);
    const cFront = new THREE.Mesh(
      makeRoundedPlaneGeometry(cw - 0.02, ch - 0.02, 0.21),
      new THREE.MeshBasicMaterial({ map: this.texPopupFront.tex, toneMapped: false })
    );
    cFront.position.z = cd * 0.5 + 0.016;
    this.popupCard.add(cFront);

    this.texPopupBack = makeCanvasTexture(640, 820);
    const cBack = new THREE.Mesh(
      makeRoundedPlaneGeometry(cw - 0.02, ch - 0.02, 0.21),
      new THREE.MeshBasicMaterial({ map: this.texPopupBack.tex, toneMapped: false })
    );
    cBack.position.z = -cd * 0.5 - 0.016;
    cBack.rotation.y = Math.PI;
    this.popupCard.add(cBack);

    // 2) Shot 10: 3D Lifting Polaroid Film Card
    const pw = 1.98, ph = 2.48, pd = 0.036;
    this.polaroidShadow = this._makeShadowPlane(pw * 1.48, ph * 1.42, this.cardShadowTex, 0.62);
    this.polaroidShadow.position.set(1.32, 0.02, screenTopZ + 0.004);
    this.foldDevice.add(this.polaroidShadow);

    this.polaroidCard = new THREE.Group();
    this.polaroidCard.position.set(1.32, 0.02, screenTopZ + 0.03);
    this.foldDevice.add(this.polaroidCard);

    const pGeo = new THREE.ExtrudeGeometry(makeRoundedRectShape(pw, ph, 0.07), {
      depth: pd, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.010, bevelThickness: 0.008,
    });
    const pEdge = new THREE.Mesh(pGeo, new THREE.MeshStandardMaterial({ color: '#181A1E', roughness: 0.36, metalness: 0.12 }));
    pEdge.position.z = -pd * 0.5;
    pEdge.castShadow = true;
    this.polaroidCard.add(pEdge);

    this.texPolaroid = makeCanvasTexture(600, 750);
    const pFace = new THREE.Mesh(
      makeRoundedPlaneGeometry(pw - 0.01, ph - 0.01, 0.06),
      new THREE.MeshBasicMaterial({ map: this.texPolaroid.tex, toneMapped: false })
    );
    pFace.position.z = pd * 0.5 + 0.012;
    this.polaroidCard.add(pFace);

    // 3) Shot 11: 100% SOLID OPAQUE FROSTED PORCELAIN FLAVOR WHEEL CARD (ZERO HINGE BLEED-THROUGH!)
    const ww = 2.66, wh = 2.92, wd = 0.048;
    this.wheelShadow = this._makeShadowPlane(ww * 1.48, wh * 1.42, this.cardShadowTex, 0.54);
    this.wheelShadow.position.set(1.42, -0.02, screenTopZ + 0.004);
    this.foldDevice.add(this.wheelShadow);

    this.wheelCard = new THREE.Group();
    this.wheelCard.position.set(1.42, -0.02, screenTopZ + 0.05);
    this.foldDevice.add(this.wheelCard);

    this.texWheel = makeCanvasTexture(720, 790);
    // Solid opaque satin porcelain slab (transparent: false -> 100% blocks hinge beneath!)
    const wEdge = new THREE.Mesh(
      new THREE.ExtrudeGeometry(makeRoundedRectShape(ww, wh, 0.18), {
        depth: wd, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.016, bevelThickness: 0.012,
      }),
      new THREE.MeshPhysicalMaterial({
        color: '#EFE8DC',
        transparent: false,
        roughness: 0.16,
        metalness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
      })
    );
    wEdge.position.z = -wd * 0.5;
    wEdge.castShadow = true;
    this.wheelCard.add(wEdge);

    // Solid opaque front display face strictly in front of bevel!
    const wFace = new THREE.Mesh(
      makeRoundedPlaneGeometry(ww - 0.02, wh - 0.02, 0.17),
      new THREE.MeshBasicMaterial({
        map: this.texWheel.tex,
        transparent: false,
        depthWrite: true,
        depthTest: true,
        toneMapped: false,
      })
    );
    wFace.position.z = wd * 0.5 + 0.018;
    this.wheelCard.add(wFace);
  }

  // Right-side compact closed foldable for S18 displaying distinct Palate Flavor Wheel screen!
  _buildClosedFoldable() {
    this.closedFoldRoot = new THREE.Group();
    this.scene.add(this.closedFoldRoot);

    const W = 2.78, H = 4.70, D = 0.34;
    this.closedFoldShadow = this._makeShadowPlane(W * 1.52, H * 1.32, this.shadowTex, 0.74);
    this.closedFoldShadow.position.set(0.24, -0.26, 0.004);
    this.closedFoldRoot.add(this.closedFoldShadow);

    const body = new THREE.Mesh(
      new THREE.ExtrudeGeometry(makeRoundedRectShape(W, H, [0.16, 0.36, 0.36, 0.16]), {
        depth: D, bevelEnabled: true, bevelSegments: 5, steps: 1, bevelSize: 0.044, bevelThickness: 0.036,
      }),
      this.matTitanium
    );
    body.position.z = 0.036;
    body.castShadow = true;
    this.closedFoldRoot.add(body);

    // Double-stacked gleaming polished chrome hinge spine along left edge!
    const spine = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.175, H + 0.04, 28), this.matChromeHinge);
    spine.position.set(-W * 0.5 - 0.01, 0, D * 0.5 + 0.036);
    spine.castShadow = true;
    this.closedFoldRoot.add(spine);

    const rim = new THREE.Mesh(makeRoundedPlaneGeometry(W - 0.04, H - 0.04, [0.14, 0.34, 0.34, 0.14]), this.matTitaniumChamfer);
    rim.position.z = D + 0.072;
    this.closedFoldRoot.add(rim);

    const bez = new THREE.Mesh(makeRoundedPlaneGeometry(W - 0.14, H - 0.12, [0.10, 0.29, 0.29, 0.10]), this.matGlassBezel);
    bez.position.z = D + 0.076;
    this.closedFoldRoot.add(bez);

    this.texClosedPalate = makeCanvasTexture(520, 1100);
    const scr = new THREE.Mesh(
      makeRoundedPlaneGeometry(W - 0.32, H - 0.30, [0.06, 0.22, 0.22, 0.06]),
      new THREE.MeshBasicMaterial({ map: this.texClosedPalate.tex, toneMapped: false })
    );
    scr.position.z = D + 0.081;
    this.closedFoldRoot.add(scr);

    const glass = new THREE.Mesh(makeRoundedPlaneGeometry(W - 0.14, H - 0.12, [0.10, 0.29, 0.29, 0.10]), this.matScreenGlassOverlay);
    glass.position.z = D + 0.085;
    this.closedFoldRoot.add(glass);
  }

  _buildPencilAndSticky() {
    this.propsRoot = new THREE.Group();
    this.scene.add(this.propsRoot);

    this.pencilGroup = new THREE.Group();
    this.propsRoot.add(this.pencilGroup);

    const pShadow = this._makeShadowPlane(6.8, 0.86, this.cardShadowTex, 0.56);
    pShadow.position.set(0.22, -0.18, 0.005);
    this.pencilGroup.add(pShadow);

    const pencilMeshGroup = new THREE.Group();
    pencilMeshGroup.position.set(0, 0, 0.135);
    pencilMeshGroup.rotation.z = -Math.PI * 0.5;
    this.pencilGroup.add(pencilMeshGroup);

    const shaft = new THREE.Mesh(
      new THREE.CylinderGeometry(0.125, 0.125, 4.45, 6),
      new THREE.MeshStandardMaterial({ color: '#E8B534', roughness: 0.28, metalness: 0.06, flatShading: true })
    );
    shaft.castShadow = true;
    pencilMeshGroup.add(shaft);

    const ferrule = new THREE.Mesh(
      new THREE.CylinderGeometry(0.128, 0.128, 0.46, 24),
      new THREE.MeshStandardMaterial({ color: '#D8DCE0', metalness: 0.96, roughness: 0.18 })
    );
    ferrule.position.y = -2.44;
    ferrule.castShadow = true;
    pencilMeshGroup.add(ferrule);

    const eraser = new THREE.Mesh(
      new THREE.CylinderGeometry(0.122, 0.124, 0.38, 24),
      new THREE.MeshStandardMaterial({ color: '#E2989D', roughness: 0.85, metalness: 0.0 })
    );
    eraser.position.y = -2.84;
    eraser.castShadow = true;
    pencilMeshGroup.add(eraser);

    const woodCone = new THREE.Mesh(
      new THREE.ConeGeometry(0.124, 0.74, 18),
      new THREE.MeshStandardMaterial({ color: '#E5C396', roughness: 0.72, metalness: 0.0 })
    );
    woodCone.position.y = 2.58;
    woodCone.castShadow = true;
    pencilMeshGroup.add(woodCone);

    const lead = new THREE.Mesh(
      new THREE.ConeGeometry(0.038, 0.23, 16),
      new THREE.MeshStandardMaterial({ color: '#202226', roughness: 0.40, metalness: 0.30 })
    );
    lead.position.y = 2.86;
    pencilMeshGroup.add(lead);

    // 3D Desk Sticky Note
    this.deskSticky = new THREE.Group();
    this.propsRoot.add(this.deskSticky);
    const stTex = makeCanvasTexture(512, 512);
    drawStickyNote(stTex.ctx, 256, 256, 400, 0, '#F5E48A', 'Mori', true, 1.0, 0.26);
    stTex.tex.needsUpdate = true;
    const stMesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2.35, 2.35),
      new THREE.MeshBasicMaterial({ map: stTex.tex, transparent: true, toneMapped: false })
    );
    stMesh.position.z = 0.015;
    this.deskSticky.add(stMesh);
  }

  setSkin(skinId) {
    const sk = SKIN_MAP[skinId] || SKINS[0];
    this.skin = sk;
    this.deskMat.color.setRGB(sk.deskTint[0], sk.deskTint[1], sk.deskTint[2]);
    this.deskMat.roughness = sk.isDarkDesk ? 0.80 : 0.56;
    this.deskMat.envMapIntensity = sk.isDarkDesk ? 0.10 : 0.36;
    this.scene.background.set(sk.deskColor);
    this.hemiLight.color.set(sk.ambientHex);
    this.hemiLight.intensity = sk.isDarkDesk ? 0.34 : 0.56;
    this.keyLight.color.set(sk.keyHex);
    this.keyLight.intensity = sk.isDarkDesk ? 1.55 : 2.25;
    this.matTitanium.color.set(sk.frameMetal);
  }

  _updateIPhoneUI(mode, tapProg, openProg, sheetProg, btnPress) {
    const key = `${mode}|${Math.round(tapProg*60)}|${Math.round(openProg*60)}|${Math.round(sheetProg*60)}|${Math.round(btnPress*40)}`;
    if (this.lastUIKey.iphone === key) return;
    this.lastUIKey.iphone = key;
    renderIPhoneScreen(this.texIPhone.ctx, 600, 1280, { mode, tapProg, openProg, sheetProg, btnPress }, this.assets);
    this.texIPhone.tex.needsUpdate = true;
  }

  _updateFoldScreens(mode, prog, opts = {}) {
    const pQuant = Math.round(prog * 48);
    const key = `${mode}|${pQuant}|${opts.polaroidLifted ? 1 : 0}|${opts.wheelLifted ? 1 : 0}|${opts.dimSlot ? 1 : 0}`;
    if (this.lastUIKey.fold === key) return;
    this.lastUIKey.fold = key;
    renderFoldableInnerLeft(this.texFoldLeft.ctx, 880, 1100, mode, prog, this.assets);
    this.texFoldLeft.tex.needsUpdate = true;
    renderFoldableInnerRight(this.texFoldRight.ctx, 880, 1100, mode, prog, this.assets, opts);
    this.texFoldRight.tex.needsUpdate = true;
  }

  _updateWheelCard(prog) {
    const key = Math.round(prog * 48);
    if (this.lastUIKey.wheel === key) return;
    this.lastUIKey.wheel = key;
    renderFlavorWheelCard(this.texWheel.ctx, 720, 790, prog, true);
    this.texWheel.tex.needsUpdate = true;
  }

  // Pure deterministic seek(t) for t in [0, 30.000]
  seek(tRaw) {
    const t = Math.max(0, Math.min(DURATION, Number(tRaw) || 0));

    this.iphoneRoot.visible = false;
    this.foldRoot.visible = false;
    this.closedFoldRoot.visible = false;
    this.propsRoot.visible = false;
    this.popupCard.visible = false;
    this.popupShadow.visible = false;
    this.polaroidCard.visible = false;
    this.polaroidShadow.visible = false;
    this.wheelCard.visible = false;
    this.wheelShadow.visible = false;

    let camPos = [0, -4.8, 8.8];
    let camLook = [0, 0, 0.15];
    let camFov = 35;
    let glintPos = [-3.2, 2.4, 4.5];
    let render3D = true;

    if (t < 4 * B || (t >= 10.5 * B && t < 11.5 * B) || (t >= 26 * B && t < 28 * B) || (t >= 30 * B && t < 32 * B)) {
      render3D = false;
    }

    // === S05 & S06 (4*B .. 10.5*B): Cinema Oblique 3D Titanium iPhone Slide-In + Widget Tap + Brew Sheet ===
    if (t >= 4 * B && t < 10.5 * B) {
      this.iphoneRoot.visible = true;
      const pSlide = easeSpring(clamp01((t - 4 * B) / (1.45 * B)), 0.80, 7.5);
      const pGlobal = clamp01((t - 4 * B) / (6.5 * B));

      const px = lerp(6.8, 1.58, pSlide) - pGlobal * 0.12;
      const py = lerp(-1.2, -0.05, pSlide);
      const rotZ = lerp(-0.26, -0.085, pSlide) - pGlobal * 0.03;
      this.iphoneRoot.position.set(px, py, 0);
      this.iphoneRoot.rotation.set(0, 0, rotZ);

      if (t < 7.5 * B) {
        const tapP = clamp01((t - 6.35 * B) / (0.45 * B));
        const openP = clamp01((t - 6.75 * B) / (0.65 * B));
        this._updateIPhoneUI('home', tapP, openP, 0, 0);
      } else {
        const sheetP = clamp01((t - 7.65 * B) / (0.95 * B));
        const btnP = clamp01((t - 9.85 * B) / (0.48 * B));
        this._updateIPhoneUI('sheet', 0, 1, sheetP, btnP);
      }

      // Low-oblique cinema perspective with generous bottom oak wood clearance (0 bottom-edge crop across 3.0-5.8s!)
      camPos = [lerp(-1.15, 0.65, pGlobal), lerp(-5.05, -4.45, pGlobal), lerp(9.65, 9.15, pGlobal)];
      camLook = [lerp(0.35, 0.62, pGlobal), -0.28, 0.18];
      glintPos = [lerp(-4.0, 4.8, pGlobal), 2.6, 3.6];
    }

    // === S07b & S08 (11.5*B .. 17.5*B): Cinema Low-Oblique Closed Foldable -> REAL 3D HINGE UNFOLD 0°->180°! ===
    else if (t >= 11.5 * B && t < 17.5 * B) {
      this.foldRoot.visible = true;
      this._updateFoldScreens('today', 0, {});

      const pUnfoldRaw = clamp01((t - 14.35 * B) / (2.0 * B));
      const pUnfold = easeInOutCubic(pUnfoldRaw);
      const foldRotY = lerp(Math.PI, 0, pUnfold);
      this.leftPivot.rotation.y = foldRotY;

      const centerX = lerp(-1.57, 0.0, pUnfold);
      const pClosed = clamp01((t - 11.5 * B) / (2.85 * B));
      const pAfter  = clamp01((t - 14.35 * B) / (3.15 * B));

      this.foldRoot.position.set(centerX, -0.26, 0);
      this.foldRoot.rotation.set(0, 0, lerp(0.14, 0.08, pAfter));

      const leftFlat = clamp01(Math.cos(foldRotY));
      this.foldShadowLeft.visible = leftFlat > 0.02;
      this.foldShadowLeft.material.opacity = 0.72 * Math.pow(leftFlat, 0.7);
      this.foldShadowLeft.position.set(-1.57 * leftFlat + 0.22, -0.24 - (1 - leftFlat) * 0.26, 0.004);
      this.foldShadowLeft.scale.set(0.35 + 0.65 * leftFlat, 1, 1);
      this.foldShadowRight.material.opacity = lerp(0.84, 0.70, pUnfold);

      // Dynamic smooth crane-out across 90deg unfold apex keeping >= 75px top AND >= 50px bottom oak margin!
      const apex = Math.sin(pUnfold * Math.PI);
      camPos = [
        lerp(-2.25, -0.85, pAfter) + pClosed * 0.35,
        lerp(-5.85, -5.35, pAfter) - 1.15 * apex,
        lerp(7.65, 9.10, pAfter) + 2.40 * apex,
      ];
      camLook = [lerp(-0.08, 0.08, pAfter), -0.18 + 0.14 * apex, 0.42 + 0.65 * apex];
      glintPos = [lerp(-5.0, 5.2, pUnfoldRaw), lerp(3.4, -2.0, pUnfoldRaw), 3.4];
    }

    // === S09 (17.5*B .. 21*B): Low-Oblique 3D DETAIL CARD LIFT + 180° MID-AIR FLIP! ===
    else if (t >= 17.5 * B && t < 21 * B) {
      this.foldRoot.visible = true;
      this.leftPivot.rotation.y = 0;
      this.foldShadowLeft.visible = true;
      this.foldShadowLeft.material.opacity = 0.70;
      this.foldShadowLeft.position.set(-1.57 + 0.22, -0.24, 0.004);
      this.foldShadowLeft.scale.set(1, 1, 1);
      this.foldRoot.position.set(0.28, -0.48, 0);
      this.foldRoot.rotation.set(0, 0, 0.095);
      this._updateFoldScreens('today', 0, { dimSlot: true });

      const pSeg = clamp01((t - 17.5 * B) / (3.5 * B));
      const liftUp = easeOutBack(clamp01((t - 17.65 * B) / (0.85 * B)), 1.05);
      const liftDown = 1 - easeInOutCubic(clamp01((t - 20.45 * B) / (0.50 * B)));
      const lift = clamp01(liftUp) * liftDown;

      const flipP = easeInOutCubic(clamp01((t - 19.42 * B) / (0.68 * B)));
      const flipAngle = flipP * Math.PI;
      const flipHop = Math.sin(flipP * Math.PI) * 0.34;

      this.popupCard.visible = true;
      this.popupShadow.visible = true;
      const zLift = 0.26 + lift * 1.04 + flipHop;
      this.popupCard.position.set(lerp(1.42, 1.18, lift), lerp(-0.10, 0.06, lift), zLift);
      this.popupCard.rotation.set(0.16 * lift, flipAngle, -0.06 * lift);
      this.popupCard.scale.setScalar(0.92 + 0.13 * lift);

      const faceWidth = Math.max(0.24, Math.abs(Math.cos(flipAngle)));
      this.popupShadow.position.set(
        this.popupCard.position.x + zLift * 0.36,
        this.popupCard.position.y - zLift * 0.44,
        this.foldD + 0.092
      );
      this.popupShadow.scale.set((0.92 + zLift * 0.22) * faceWidth, 0.92 + zLift * 0.22, 1);
      this.popupShadow.material.opacity = clamp01(0.60 - zLift * 0.14) * liftDown;

      // Sweeping low-oblique cinema orbit keeping >= 65px top AND >= 55px bottom oak margin during 180-deg flip!
      camPos = [lerp(-1.55, 1.45, pSeg), lerp(-6.15, -5.65, pSeg), lerp(9.85, 9.55, pSeg)];
      camLook = [lerp(0.28, 0.52, pSeg), -0.38, 0.58];
      glintPos = [2.8, 1.6, 5.0];
    }

    // === S10 (21*B .. 24*B): Low-Oblique Brew Log + 3D Polaroid Card Lifting Off Stack ("Tea journal") ===
    else if (t >= 21 * B && t < 24 * B) {
      this.foldRoot.visible = true;
      this.leftPivot.rotation.y = 0;
      this.foldShadowLeft.visible = true;
      this.foldShadowLeft.material.opacity = 0.70;
      this.foldShadowLeft.position.set(-1.57 + 0.22, -0.24, 0.004);
      this.foldShadowLeft.scale.set(1, 1, 1);
      this.foldRoot.position.set(0.28, -0.45, 0);
      this.foldRoot.rotation.set(0, 0, -0.075);

      const pSeg = clamp01((t - 21 * B) / (3 * B));
      this._updateFoldScreens('memory', pSeg, { polaroidLifted: true });

      const liftUp = easeOutBack(clamp01((t - 21.35 * B) / (0.85 * B)), 1.0);
      const liftDown = 1 - easeInOutCubic(clamp01((t - 23.45 * B) / (0.50 * B)));
      const lift = clamp01(liftUp) * liftDown;

      this.polaroidCard.visible = true;
      this.polaroidShadow.visible = true;
      const zLift = 0.28 + lift * 1.08;
      this.polaroidCard.position.set(lerp(1.22, 1.50, lift), lerp(0.02, 0.24, lift), zLift);
      this.polaroidCard.rotation.set(0.14 * lift, -0.10 * lift, -0.05 * lift + 0.02 * pSeg);
      this.polaroidCard.scale.setScalar(0.98 + 0.14 * lift);

      this.polaroidShadow.position.set(
        this.polaroidCard.position.x + zLift * 0.36,
        this.polaroidCard.position.y - zLift * 0.44,
        this.foldD + 0.092
      );
      this.polaroidShadow.scale.setScalar(0.98 + zLift * 0.22);
      this.polaroidShadow.material.opacity = clamp01(0.62 - zLift * 0.15);

      camPos = [lerp(1.35, -0.65, pSeg), lerp(-5.65, -5.35, pSeg), lerp(9.35, 9.55, pSeg)];
      camLook = [lerp(0.32, 0.12, pSeg), -0.38, 0.42];
    }

    // === S11 (24*B .. 26*B): Low-Oblique Solid Opaque 3D Floating Flavor Wheel ("Tasting wheel") — 0 HINGE BLEED! ===
    else if (t >= 24 * B && t < 26 * B) {
      this.foldRoot.visible = true;
      this.leftPivot.rotation.y = 0;
      this.foldShadowLeft.visible = true;
      this.foldShadowLeft.material.opacity = 0.70;
      this.foldShadowLeft.position.set(-1.57 + 0.22, -0.24, 0.004);
      this.foldShadowLeft.scale.set(1, 1, 1);
      this.foldRoot.position.set(0.28, -0.45, 0);
      this.foldRoot.rotation.set(0, 0, 0.065);

      const pSeg = clamp01((t - 24 * B) / (2 * B));
      this._updateFoldScreens('collection', pSeg, { wheelLifted: true });
      this._updateWheelCard(pSeg);

      const liftUp = easeOutBack(clamp01((t - 24.12 * B) / (0.65 * B)), 0.95);
      const settle = 1 - easeInOutCubic(clamp01((t - 25.45 * B) / (0.50 * B)));
      const lift = clamp01(liftUp) * settle;

      this.wheelCard.visible = true;
      this.wheelShadow.visible = true;
      // High clean Z clearance well above hinge + solid opaque porcelain backing!
      const zLift = 0.32 + lift * 1.22;
      this.wheelCard.position.set(lerp(1.42, 0.96, lift), lerp(-0.04, 0.16, lift), zLift);
      this.wheelCard.rotation.set(0.15 * lift, -0.14 * lift, -0.055 * lift);
      this.wheelCard.scale.setScalar(0.95 + 0.14 * lift);

      this.wheelShadow.position.set(
        this.wheelCard.position.x + zLift * 0.34,
        this.wheelCard.position.y - zLift * 0.42,
        this.foldD + 0.092
      );
      this.wheelShadow.scale.setScalar(0.95 + zLift * 0.24);
      this.wheelShadow.material.opacity = clamp01(0.56 - zLift * 0.13);

      camPos = [lerp(-0.95, 1.05, pSeg), lerp(-5.65, -5.85, pSeg), lerp(9.65, 9.45, pSeg)];
      camLook = [0.22, -0.40, 0.44];
    }

    // === S13 (28*B .. 30*B): HORN DROP! Extreme Macro Oblique Glide Across 18 Tea Caddies ("In your caddy") ===
    else if (t >= 28 * B && t < 30 * B) {
      this.foldRoot.visible = true;
      this.leftPivot.rotation.y = 0;
      this.foldShadowLeft.visible = true;
      this.foldShadowLeft.material.opacity = 0.70;
      this.foldShadowLeft.position.set(-1.57 + 0.22, -0.24, 0.004);
      this.foldShadowLeft.scale.set(1, 1, 1);
      this.foldRoot.position.set(0, 0, 0);
      this.foldRoot.rotation.set(0, 0, 0.20);

      const pSeg = clamp01((t - 28 * B) / (2 * B));
      this._updateFoldScreens('macro', pSeg, {});

      camFov = 30;
      camPos = [lerp(-3.55, 2.05, easeInOutCubic(pSeg)), lerp(-4.15, -3.55, pSeg), lerp(3.25, 3.65, pSeg)];
      camLook = [lerp(-1.95, 1.35, easeInOutCubic(pSeg)), lerp(-0.15, 0.10, pSeg), 0.24];
      glintPos = [lerp(-3.8, 3.8, pSeg), -1.0, 2.8];
    }

    // === S15, S16, S17 (32*B .. 39.5*B): Rapid Horn-Chorus Gallery + BEAT-LOCKED MICRO PUNCH-IN SPRINGS! ===
    else if (t >= 32 * B && t < 39.5 * B) {
      this.foldRoot.visible = true;
      this.leftPivot.rotation.y = 0;
      this.foldShadowLeft.visible = true;
      this.foldShadowLeft.material.opacity = 0.70;
      this.foldShadowLeft.position.set(-1.57 + 0.22, -0.24, 0.004);
      this.foldShadowLeft.scale.set(1, 1, 1);

      let mode = 'memory', pSub = 0, rotTarget = 0.065, yawStart = -0.95, yawEnd = 0.45;
      if (t >= 37 * B) {
        mode = 'insights';   pSub = clamp01((t - 37 * B) / (2.5 * B));   rotTarget = 0.075;  yawStart = -0.85; yawEnd = 0.55;
      } else if (t >= 34.5 * B) {
        mode = 'collection'; pSub = clamp01((t - 34.5 * B) / (2.5 * B)); rotTarget = -0.075; yawStart = 0.90;  yawEnd = -0.50;
      } else {
        mode = 'memory';     pSub = clamp01((t - 32 * B) / (2.5 * B));   rotTarget = 0.065;  yawStart = -0.90; yawEnd = 0.45;
      }

      this._updateFoldScreens(mode, pSub, { polaroidLifted: false, wheelLifted: false });
      this.foldRoot.position.set(0, -0.66, 0);
      this.foldRoot.rotation.set(0, 0, rotTarget * (1 - pSub * 0.35));

      // Elastic micro punch-in right on every gallery beat cut for infectious horn-section bounce!
      const punch = easeOutBack(clamp01(pSub * 2.6), 1.35);
      const breath = Math.sin(pSub * Math.PI) * 0.22;
      camPos = [
        lerp(yawStart, yawEnd, pSub),
        lerp(-4.95, -4.35, punch) - breath,
        lerp(9.15, 8.25, punch) - pSub * 0.28,
      ];
      camLook = [0, -0.30, 0.24];
    }

    // === S18 (39.5*B .. 46*B): CINEMA OBLIQUE 3-DEVICE STAGGERED SHOWCASE (3 DISTINCT SCREENS!) + 3D HEX PENCIL ===
    else if (t >= 39.5 * B && t < 46 * B) {
      this.foldRoot.visible = true;
      this.iphoneRoot.visible = true;
      this.closedFoldRoot.visible = true;
      this.propsRoot.visible = true;

      this.leftPivot.rotation.y = 0;
      this.foldShadowLeft.visible = true;
      this.foldShadowLeft.material.opacity = 0.70;
      this.foldShadowLeft.position.set(-1.57 + 0.22, -0.24, 0.004);
      this.foldShadowLeft.scale.set(1, 1, 1);

      // 3 DISTINCT HIGH-RECOGNITION INTERFACES ACROSS THE 3 HARDWARE FORMS!
      // 1) Left iPhone: Hero Uji Gyokuro "Choose Morning Brew" detail sheet!
      this._updateIPhoneUI('sheet', 0, 1, 1.0, 0);
      // 2) Center Open Foldable: 18 Ceramic Tea Caddies + Steep Deck!
      this._updateFoldScreens('today', 0, {});
      // 3) Right Closed Compact Foldable: Luminous Palate Flavor Wheel (`texClosedPalate`)!

      const pPull = easeOutCubic(clamp01((t - 39.5 * B) / (3.3 * B)));
      const pDrift = clamp01((t - 39.5 * B) / (6.5 * B));

      // Natural organic artisanal placement (subtly angled & staggered, NOT flat robotic parallel!)
      this.foldRoot.position.set(0.05, -0.10, 0);
      this.foldRoot.rotation.set(0, 0, -0.025);

      this.iphoneRoot.position.set(-5.32, -0.42, 0);
      this.iphoneRoot.rotation.set(0, 0, 0.095);

      this.closedFoldRoot.position.set(5.32, -0.40, 0);
      this.closedFoldRoot.rotation.set(0, 0, -0.095);

      // Angled 3D Hexagonal Yellow Wooden Pencil + Tilted Sticky Note on upper sunlit oak!
      this.pencilGroup.position.set(-1.15, 3.22, 0);
      this.pencilGroup.rotation.set(0, 0, -0.075);
      this.deskSticky.position.set(3.48, 3.32, 0);
      this.deskSticky.rotation.set(0, 0, -0.14);

      // Dramatic oblique studio crane-up (~56 deg elevation!) showing thick titanium walls, chrome spines & soft shadows!
      camFov = 36;
      camPos = [
        lerp(-0.35, 0.35, pDrift),
        lerp(-4.35, -7.85, pPull),
        lerp(7.95, 12.15, pPull) + pDrift * 0.35,
      ];
      camLook = [0, lerp(-0.18, 0.22, pPull), 0.20];
      glintPos = [lerp(-5.0, 4.5, pDrift), 3.2, 5.5];
    }

    // === S19 (46*B .. 30.000s): CINEMA OBLIQUE FINALE ENDPLATE — Thick Titanium Rim + Soft Oak Shadow + Golden Hit! ===
    else if (t >= 46 * B) {
      this.foldRoot.visible = true;
      this.leftPivot.rotation.y = 0;
      this.foldShadowLeft.visible = true;
      this.foldShadowLeft.material.opacity = 0.72;
      this.foldShadowLeft.position.set(-1.57 + 0.24, -0.26, 0.004);
      this.foldShadowLeft.scale.set(1, 1, 1);
      this._updateFoldScreens('today', 0, {});

      const pIn = easeOutCubic(clamp01((t - 46 * B) / (1.35 * B)));
      const pHold = clamp01((t - 46 * B) / (8.0 * B));

      // Editorial oblique right-2/3 hero placement with full bottom-right corner margin!
      this.foldRoot.position.set(lerp(3.40, 2.26, pIn), lerp(-0.30, 0.22, pIn), 0);
      this.foldRoot.rotation.set(0, 0, lerp(-0.22, -0.15, pIn) + pHold * 0.02);

      const pHit = clamp01((t - 51.8 * B) / (1.2 * B));
      // Low oblique perspective (~57 deg) keeping entire right-hand foldable cleanly framed inside 1920x1080!
      camFov = 35;
      camPos = [lerp(-1.75, -1.20, pHold), lerp(-5.60, -5.05, pHold), lerp(9.75, 9.25, pHold)];
      camLook = [0.24, 0.04, 0.22];
      glintPos = [lerp(-3.0, 7.0, pHit), lerp(2.8, -1.8, pHit), 3.8];
    }

    if (render3D) {
      this.camera.fov = camFov;
      this.camera.updateProjectionMatrix();
      this.camera.position.set(...camPos);
      this.camera.lookAt(...camLook);
      this.glintLight.position.set(...glintPos);
      this.renderer.render(this.scene, this.camera);
    }

    renderOverlay2D(this.overlayCtx, 1920, 1080, t, this.skin, this.assets, B);
  }

  // Exact screen-space pixel bounding box of all visible 3D hardware/cards (excluding desk & shadows)
  getHardwarePixelBounds() {
    this.scene.updateMatrixWorld(true);
    this.camera.updateMatrixWorld(true);
    const roots = [this.iphoneBody, this.foldDevice, this.closedFoldRoot];
    let minX = 1920, maxX = 0, minY = 1080, maxY = 0, count = 0;
    const v = new THREE.Vector3();
    for (const root of roots) {
      if (!root) continue;
      // Check visibility up ancestor chain
      let vis = true;
      for (let o = root; o; o = o.parent) { if (!o.visible) { vis = false; break; } }
      if (!vis) continue;
      root.traverse((obj) => {
        if (!obj.isMesh || !obj.visible) return;
        // Skip soft shadow planes!
        if (obj === this.popupShadow || obj === this.polaroidShadow || obj === this.wheelShadow || obj === this.closedFoldShadow) return;
        let pv = true;
        for (let o = obj; o; o = o.parent) { if (!o.visible) { pv = false; break; } }
        if (!pv) return;
        const pos = obj.geometry && obj.geometry.attributes && obj.geometry.attributes.position;
        if (!pos) return;
        const step = Math.max(1, Math.floor(pos.count / 120));
        for (let i = 0; i < pos.count; i += step) {
          v.fromBufferAttribute(pos, i).applyMatrix4(obj.matrixWorld).project(this.camera);
          const sx = (v.x * 0.5 + 0.5) * 1920;
          const sy = (1 - (v.y * 0.5 + 0.5)) * 1080;
          if (sx < minX) minX = sx;
          if (sx > maxX) maxX = sx;
          if (sy < minY) minY = sy;
          if (sy > maxY) maxY = sy;
          count++;
        }
      });
    }
    if (count === 0) return null;
    return { minX: Math.round(minX), maxX: Math.round(maxX), minY: Math.round(minY), maxY: Math.round(maxY) };
  }
}
