import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { motion } from 'motion/react';
import { ChevronDown, RotateCcw } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';
import { RoyalArchHeader, RoyalDivider } from './RoyalOrnaments';

interface PalaceEntranceProps {
  isEntered: boolean;
}

// Reusable math objects outside the animation loop (zero per-frame GC allocation)
const _dummy = new THREE.Object3D();
const _targetCamPos = new THREE.Vector3();

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createCarvedSandstoneTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#CFA068');
  grad.addColorStop(0.5, '#B78149');
  grad.addColorStop(1, '#9A6736');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle carved ashlar stone courses & floral jali medallions
  ctx.strokeStyle = 'rgba(72, 34, 14, 0.28)';
  ctx.lineWidth = 2;
  for (let y = 0; y < 512; y += 64) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
    const offset = (y / 64) % 2 === 0 ? 0 : 64;
    for (let x = offset; x < 512; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 64);
      ctx.stroke();
    }
  }

  // Ornamental lotus diamond carvings
  ctx.strokeStyle = 'rgba(255, 224, 155, 0.22)';
  ctx.lineWidth = 1.5;
  for (let y = 32; y < 512; y += 128) {
    for (let x = 64; x < 512; x += 128) {
      ctx.beginPath();
      ctx.arc(x, y, 18, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x, y - 14);
      ctx.lineTo(x + 14, y);
      ctx.lineTo(x, y + 14);
      ctx.lineTo(x - 14, y);
      ctx.closePath();
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createGoldDoorLatticeTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d')!;

  // Rich royal burgundy lacquered teak base
  const bg = ctx.createLinearGradient(0, 0, 512, 1024);
  bg.addColorStop(0, '#5D1024');
  bg.addColorStop(0.5, '#3C0816');
  bg.addColorStop(1, '#26040D');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 1024);

  // Outer antique gold frame
  ctx.strokeStyle = '#E6C260';
  ctx.lineWidth = 18;
  ctx.strokeRect(18, 18, 476, 988);

  ctx.strokeStyle = '#B88928';
  ctx.lineWidth = 4;
  ctx.strokeRect(42, 42, 428, 940);

  // Three recessed Mughal arched panels
  const panelYs = [74, 376, 678];
  panelYs.forEach((py) => {
    ctx.strokeStyle = '#E8C76A';
    ctx.lineWidth = 6;
    ctx.strokeRect(72, py, 368, 254);

    // Inner scalloped arch silhouette
    ctx.beginPath();
    ctx.moveTo(106, py + 230);
    ctx.lineTo(106, py + 106);
    ctx.quadraticCurveTo(106, py + 58, 178, py + 48);
    ctx.quadraticCurveTo(256, py + 12, 256, py + 22);
    ctx.quadraticCurveTo(256, py + 12, 334, py + 48);
    ctx.quadraticCurveTo(406, py + 58, 406, py + 106);
    ctx.lineTo(406, py + 230);
    ctx.closePath();
    ctx.fillStyle = 'rgba(212, 175, 55, 0.14)';
    ctx.fill();
    ctx.strokeStyle = '#F0D37E';
    ctx.lineWidth = 4;
    ctx.stroke();

    // Central brass rosette medallion
    ctx.beginPath();
    ctx.arc(256, py + 136, 42, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(229, 193, 92, 0.25)';
    ctx.fill();
    ctx.stroke();

    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      ctx.beginPath();
      ctx.moveTo(256, py + 136);
      ctx.lineTo(256 + Math.cos(a) * 38, py + 136 + Math.sin(a) * 38);
      ctx.strokeStyle = '#F7DF9A';
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  });

  // Brass decorative studs along the rails
  ctx.fillStyle = '#F3D782';
  for (let y = 60; y < 980; y += 64) {
    ctx.beginPath();
    ctx.arc(32, y, 5, 0, Math.PI * 2);
    ctx.arc(480, y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createMarbleFloorTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#1E090F';
  ctx.fillRect(0, 0, 512, 512);

  // Diagonal royal marble diamond inlay tiles
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.28)';
  ctx.lineWidth = 2;
  for (let i = -512; i <= 1024; i += 128) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + 512, 512);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(i, 512);
    ctx.lineTo(i + 512, 0);
    ctx.stroke();
  }

  // Subtle marble veining
  ctx.strokeStyle = 'rgba(255, 224, 168, 0.08)';
  ctx.lineWidth = 3;
  for (let i = 0; i < 18; i++) {
    ctx.beginPath();
    ctx.moveTo(0, (i * 31) % 512);
    ctx.bezierCurveTo(160, (i * 47) % 512, 340, (i * 83) % 512, 512, (i * 29) % 512);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 6);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createScallopedArchGeometry(): THREE.ExtrudeGeometry {
  const outerShape = new THREE.Shape();
  outerShape.moveTo(-4.8, 0);
  outerShape.lineTo(4.8, 0);
  outerShape.lineTo(4.8, 7.6);
  outerShape.lineTo(-4.8, 7.6);
  outerShape.closePath();

  // Mughal multifoil cusped doorway opening
  const hole = new THREE.Path();
  hole.moveTo(-2.55, 0);
  hole.lineTo(-2.55, 4.1);
  hole.quadraticCurveTo(-2.45, 4.55, -2.05, 4.78);
  hole.quadraticCurveTo(-1.82, 5.2, -1.35, 5.38);
  hole.quadraticCurveTo(-0.98, 5.82, -0.42, 6.02);
  hole.quadraticCurveTo(0, 6.45, 0.42, 6.02);
  hole.quadraticCurveTo(0.98, 5.82, 1.35, 5.38);
  hole.quadraticCurveTo(1.82, 5.2, 2.05, 4.78);
  hole.quadraticCurveTo(2.45, 4.55, 2.55, 4.1);
  hole.lineTo(2.55, 0);
  hole.closePath();
  outerShape.holes.push(hole);

  return new THREE.ExtrudeGeometry(outerShape, {
    depth: 1.05,
    bevelEnabled: true,
    bevelThickness: 0.08,
    bevelSize: 0.06,
    bevelSegments: 2,
  });
}

function createRajputPillar(
  sandstoneMat: THREE.Material,
  goldMat: THREE.Material,
  maroonMat: THREE.Material,
): THREE.Group {
  const group = new THREE.Group();

  // Plinth base
  const base1 = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.45, 1.15), sandstoneMat);
  base1.position.y = 0.225;
  base1.castShadow = true;
  base1.receiveShadow = true;
  group.add(base1);

  const baseTrim = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.22, 0.96), goldMat);
  baseTrim.position.y = 0.56;
  group.add(baseTrim);

  // Fluted octagonal shaft
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 5.2, 12), sandstoneMat);
  shaft.position.y = 3.25;
  shaft.castShadow = true;
  shaft.receiveShadow = true;
  group.add(shaft);

  // Ornamental gold waist rings
  const ring1 = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.05, 10, 24), goldMat);
  ring1.rotation.x = Math.PI / 2;
  ring1.position.y = 1.6;
  group.add(ring1);

  const ring2 = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.05, 10, 24), goldMat);
  ring2.rotation.x = Math.PI / 2;
  ring2.position.y = 4.9;
  group.add(ring2);

  // Lotus carved capital
  const capital = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.36, 0.72, 12), maroonMat);
  capital.position.y = 6.18;
  group.add(capital);

  const abacus = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.28, 1.24), goldMat);
  abacus.position.y = 6.68;
  group.add(abacus);

  return group;
}

function createChhatriDome(
  sandstoneMat: THREE.Material,
  goldMat: THREE.Material,
): THREE.Group {
  const group = new THREE.Group();

  // Four slender pavilion columns
  const offsets = [
    [-0.55, -0.55],
    [0.55, -0.55],
    [-0.55, 0.55],
    [0.55, 0.55],
  ];
  offsets.forEach(([ox, oz]) => {
    const col = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.09, 1.15, 8), sandstoneMat);
    col.position.set(ox, 0.58, oz);
    group.add(col);
  });

  // Eaves cornice
  const eaves = new THREE.Mesh(new THREE.CylinderGeometry(1.05, 1.28, 0.2, 8), sandstoneMat);
  eaves.position.y = 1.2;
  group.add(eaves);

  // Onion dome profile via LatheGeometry
  const domePoints = [
    new THREE.Vector2(0.0, 2.35),
    new THREE.Vector2(0.18, 2.18),
    new THREE.Vector2(0.62, 1.92),
    new THREE.Vector2(0.94, 1.56),
    new THREE.Vector2(0.84, 1.25),
  ];
  const domeGeo = new THREE.LatheGeometry(domePoints, 20);
  const dome = new THREE.Mesh(domeGeo, sandstoneMat);
  group.add(dome);

  // Golden lotus kalash finial
  const finial = new THREE.Mesh(new THREE.ConeGeometry(0.12, 0.55, 12), goldMat);
  finial.position.y = 2.62;
  group.add(finial);

  const orb = new THREE.Mesh(new THREE.SphereGeometry(0.11, 12, 12), goldMat);
  orb.position.y = 2.4;
  group.add(orb);

  return group;
}

function createRoyalChandelier(
  goldMat: THREE.Material,
  glowMat: THREE.Material,
): THREE.Group {
  const group = new THREE.Group();

  // Hanging chain rod
  const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 2.1, 8), goldMat);
  rod.position.y = -1.05;
  group.add(rod);

  // Tier 1 & Tier 2 brass rings
  const tier1 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.045, 10, 28), goldMat);
  tier1.rotation.x = Math.PI / 2;
  tier1.position.y = -2.1;
  group.add(tier1);

  const tier2 = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.04, 10, 24), goldMat);
  tier2.rotation.x = Math.PI / 2;
  tier2.position.y = -2.55;
  group.add(tier2);

  // Glowing crystal candle bulbs
  for (let i = 0; i < 10; i++) {
    const angle = (i / 10) * Math.PI * 2;
    const bulb = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 1), glowMat);
    bulb.position.set(Math.cos(angle) * 0.95, -1.94, Math.sin(angle) * 0.95);
    group.add(bulb);
  }
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const bulb = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 1), glowMat);
    bulb.position.set(Math.cos(angle) * 0.55, -2.42, Math.sin(angle) * 0.55);
    group.add(bulb);
  }

  // Bottom crystal teardrop
  const finial = new THREE.Mesh(new THREE.OctahedronGeometry(0.16, 1), glowMat);
  finial.position.y = -2.92;
  group.add(finial);

  return group;
}

function createPalaceLantern(
  goldMat: THREE.Material,
  glowMat: THREE.Material,
): THREE.Group {
  const group = new THREE.Group();

  const chain = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.9, 6), goldMat);
  chain.position.y = -0.45;
  group.add(chain);

  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.28, 6), goldMat);
  cap.position.y = -0.95;
  group.add(cap);

  const core = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.16, 0.52, 6), glowMat);
  core.position.y = -1.32;
  group.add(core);

  const base = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.22, 6), goldMat);
  base.rotation.x = Math.PI;
  base.position.y = -1.68;
  group.add(base);

  return group;
}

export const PalaceEntrance: React.FC<PalaceEntranceProps> = ({ isEntered }) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglReady, setWebglReady] = useState(true);
  const [doorsOpen, setDoorsOpen] = useState(false);

  const doorsOpenRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!isEntered) return;
    const timer = window.setTimeout(() => {
      doorsOpenRef.current = true;
      setDoorsOpen(true);
    }, 320);
    return () => window.clearTimeout(timer);
  }, [isEntered]);

  const handleReplayDoors = () => {
    doorsOpenRef.current = false;
    setDoorsOpen(false);
    window.setTimeout(() => {
      doorsOpenRef.current = true;
      setDoorsOpen(true);
    }, 650);
  };

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    const isSoftwareGl = detectSoftwareWebGL();
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
        alpha: true,
      });
    } catch {
      setWebglReady(false);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglReady(false);
    };
    const handleContextRestored = () => {
      setWebglReady(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#19050B');
    scene.fog = new THREE.FogExp2('#1D060D', 0.036);

    // Mandatory RoomEnvironment IBL so brushed gold & brass surfaces gleam authentically
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(44, width / height, 0.1, 90);
    camera.position.set(0, 3.35, 11.4);
    camera.lookAt(0, 3.1, 0);

    // Procedural Textures
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const sandstoneTex = createCarvedSandstoneTexture(maxAniso);
    const doorTex = createGoldDoorLatticeTexture(maxAniso);
    const marbleTex = createMarbleFloorTexture(maxAniso);

    // Calibrated PBR Materials (distinct roughness & metalness contrast)
    const sandstoneMat = new THREE.MeshStandardMaterial({
      map: sandstoneTex,
      roughness: 0.72,
      metalness: 0.08,
    });

    const goldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#E3BE58'),
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
    });

    const maroonMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#5A0F22'),
      roughness: 0.56,
      metalness: 0.12,
    });

    const doorPanelMat = new THREE.MeshStandardMaterial({
      map: doorTex,
      roughness: 0.38,
      metalness: 0.45,
    });

    const glowMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#FFE8AE'),
      emissive: new THREE.Color('#FFAA2B'),
      emissiveIntensity: 2.2,
      roughness: 0.2,
      metalness: 0.05,
    });

    const floorMat = new THREE.MeshStandardMaterial({
      map: marbleTex,
      roughness: 0.24,
      metalness: 0.18,
    });

    // Grounded Royal Marble Courtyard Floor
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(54, 48), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0;
    floor.receiveShadow = true;
    scene.add(floor);

    // Royal crimson-gold ceremonial carpet runner (offset Y by 0.025 to prevent Z-fighting)
    const runner = new THREE.Mesh(
      new THREE.PlaneGeometry(3.4, 24),
      new THREE.MeshStandardMaterial({
        color: '#6C0F24',
        roughness: 0.88,
        metalness: 0.05,
      }),
    );
    runner.rotation.x = -Math.PI / 2;
    runner.position.set(0, 0.025, 3);
    runner.receiveShadow = true;
    scene.add(runner);

    // Gold runner border trims
    [-1.72, 1.72].forEach((xPos) => {
      const trim = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 24), goldMat);
      trim.rotation.x = -Math.PI / 2;
      trim.position.set(xPos, 0.032, 3);
      scene.add(trim);
    });

    // === GRAND RAJASTHANI PALACE PORTAL GROUP ===
    const palaceGroup = new THREE.Group();
    scene.add(palaceGroup);

    // Main Scalloped Arch Wall
    const archGeo = createScallopedArchGeometry();
    const archMesh = new THREE.Mesh(archGeo, sandstoneMat);
    archMesh.position.set(0, 0, -0.52);
    archMesh.castShadow = true;
    archMesh.receiveShadow = true;
    palaceGroup.add(archMesh);

    // Side Wing Colonnade Walls
    [-7.6, 7.6].forEach((sideX) => {
      const wing = new THREE.Mesh(new THREE.BoxGeometry(5.6, 6.8, 0.9), sandstoneMat);
      wing.position.set(sideX, 3.4, -0.1);
      wing.castShadow = true;
      wing.receiveShadow = true;
      palaceGroup.add(wing);

      const wingCornice = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.35, 1.35), goldMat);
      wingCornice.position.set(sideX, 6.95, -0.05);
      palaceGroup.add(wingCornice);
    });

    // Stepped Crown Cornice (Chhajja) & Balustrade above main portal
    const cornice = new THREE.Mesh(new THREE.BoxGeometry(10.6, 0.42, 1.75), sandstoneMat);
    cornice.position.set(0, 7.8, 0.05);
    cornice.castShadow = true;
    palaceGroup.add(cornice);

    const goldFrieze = new THREE.Mesh(new THREE.BoxGeometry(10.2, 0.16, 1.45), goldMat);
    goldFrieze.position.set(0, 7.52, 0.08);
    palaceGroup.add(goldFrieze);

    // Crown Chhatri Domes (Center grand dome + flanking domes)
    const centerChhatri = createChhatriDome(sandstoneMat, goldMat);
    centerChhatri.position.set(0, 8.0, 0);
    centerChhatri.scale.setScalar(1.22);
    palaceGroup.add(centerChhatri);

    [-3.7, 3.7].forEach((cx) => {
      const sideChhatri = createChhatriDome(sandstoneMat, goldMat);
      sideChhatri.position.set(cx, 8.0, 0);
      sideChhatri.scale.setScalar(0.86);
      palaceGroup.add(sideChhatri);
    });

    // Fluted Rajput Pillars flanking the grand entrance & courtyard approach
    const pillarPositions: Array<[number, number]> = [
      [-3.35, 0.92],
      [3.35, 0.92],
      [-5.6, 2.8],
      [5.6, 2.8],
      [-6.3, 6.2],
      [6.3, 6.2],
    ];
    pillarPositions.forEach(([px, pz]) => {
      const pillar = createRajputPillar(sandstoneMat, goldMat, maroonMat);
      pillar.position.set(px, 0, pz);
      palaceGroup.add(pillar);
    });

    // === HINGED TWIN GOLDEN PALACE DOORS ===
    const doorWidth = 2.52;
    const doorHeight = 6.15;

    const buildDoorLeaf = (side: 'left' | 'right') => {
      const pivot = new THREE.Group();
      pivot.position.set(side === 'left' ? -2.54 : 2.54, 0, 0.12);

      const leafOffset = side === 'left' ? doorWidth / 2 : -doorWidth / 2;

      const leafMesh = new THREE.Mesh(
        new THREE.BoxGeometry(doorWidth, doorHeight, 0.18),
        doorPanelMat,
      );
      leafMesh.position.set(leafOffset, doorHeight / 2, 0);
      leafMesh.castShadow = true;
      leafMesh.receiveShadow = true;
      pivot.add(leafMesh);

      // Ornate Golden Brass Ring Knocker
      const knockerX = side === 'left' ? doorWidth - 0.5 : -(doorWidth - 0.5);
      const backplate = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.06, 16), goldMat);
      backplate.rotation.x = Math.PI / 2;
      backplate.position.set(knockerX, 2.65, 0.12);
      pivot.add(backplate);

      const knockerRing = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.036, 10, 24), goldMat);
      knockerRing.position.set(knockerX, 2.46, 0.16);
      pivot.add(knockerRing);

      return pivot;
    };

    const leftDoorPivot = buildDoorLeaf('left');
    const rightDoorPivot = buildDoorLeaf('right');
    palaceGroup.add(leftDoorPivot, rightDoorPivot);

    // === INNER GOLDEN PALACE SANCTUM BEYOND THE DOORS ===
    const sanctumGlowPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(18, 12),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color('#FFBE55'),
        transparent: true,
        opacity: 0.18,
      }),
    );
    sanctumGlowPlane.position.set(0, 4.6, -7.8);
    scene.add(sanctumGlowPlane);

    // Inner colonnade arches for rich depth once doors swing open
    [-3.6, 0, 3.6].forEach((ix) => {
      const innerPillar = createRajputPillar(sandstoneMat, goldMat, maroonMat);
      innerPillar.position.set(ix, 0, -4.6);
      innerPillar.scale.setScalar(0.88);
      scene.add(innerPillar);
    });

    // Hanging Brass Chandeliers & Palace Lanterns
    const mainChandelier = createRoyalChandelier(goldMat, glowMat);
    mainChandelier.position.set(0, 7.3, -2.5);
    scene.add(mainChandelier);

    const frontChandelier = createRoyalChandelier(goldMat, glowMat);
    frontChandelier.position.set(0, 7.6, 3.6);
    frontChandelier.scale.setScalar(0.75);
    scene.add(frontChandelier);

    const lanterns: THREE.Group[] = [];
    const lanternCoords: Array<[number, number, number]> = [
      [-3.35, 5.9, 1.55],
      [3.35, 5.9, 1.55],
      [-5.2, 5.6, 3.2],
      [5.2, 5.6, 3.2],
    ];
    lanternCoords.forEach(([lx, ly, lz]) => {
      const lantern = createPalaceLantern(goldMat, glowMat);
      lantern.position.set(lx, ly, lz);
      scene.add(lantern);
      lanterns.push(lantern);
    });

    // === INSTANCED FLOATING PETALS & GOLDEN SPARKS ===
    const petalCount = 72;
    const petalGeo = new THREE.CircleGeometry(0.11, 5);
    const petalMat = new THREE.MeshStandardMaterial({
      color: '#D93B5B',
      roughness: 0.65,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });
    const petalInstanced = new THREE.InstancedMesh(petalGeo, petalMat, petalCount);
    petalInstanced.frustumCulled = false;

    const petalData = Array.from({ length: petalCount }, (_, idx) => {
      const color = idx % 2 === 0 ? new THREE.Color('#D93B5B') : new THREE.Color('#F59E0B');
      petalInstanced.setColorAt(idx, color);
      return {
        x: (Math.random() - 0.5) * 14,
        y: Math.random() * 8.5 + 0.4,
        z: Math.random() * 11 - 2.5,
        speedY: 0.25 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        scale: 0.75 + Math.random() * 0.6,
      };
    });
    if (petalInstanced.instanceColor) petalInstanced.instanceColor.needsUpdate = true;
    scene.add(petalInstanced);

    const sparkCount = 64;
    const sparkGeo = new THREE.OctahedronGeometry(0.038, 0);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: '#FBE08C',
      transparent: true,
      opacity: 0.82,
    });
    const sparkInstanced = new THREE.InstancedMesh(sparkGeo, sparkMat, sparkCount);
    sparkInstanced.frustumCulled = false;
    const sparkData = Array.from({ length: sparkCount }, () => ({
      x: (Math.random() - 0.5) * 13,
      y: Math.random() * 7.8 + 0.5,
      z: Math.random() * 11 - 3.5,
      speed: 0.18 + Math.random() * 0.26,
      phase: Math.random() * Math.PI * 2,
    }));
    scene.add(sparkInstanced);

    // === BALANCED ROYAL PALACE LIGHTING RIG (Warm Key + Cool Dusk Fill + Inner Golden Glow) ===
    const hemiLight = new THREE.HemisphereLight('#5C6FA8', '#4A1916', 0.72);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight('#FFD591', 2.15);
    keyLight.position.set(5.5, 11.5, 9.5);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -10;
    keyLight.shadow.camera.right = 10;
    keyLight.shadow.camera.top = 10;
    keyLight.shadow.camera.bottom = -2;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);

    // Warm golden palace courtyard glow shining out through the opening doors
    const innerPalaceLight = new THREE.PointLight('#FFB347', 16, 22, 1.5);
    innerPalaceLight.position.set(0, 4.4, -2.6);
    scene.add(innerPalaceLight);

    // Warm flanking lantern point lights
    const leftLanternLight = new THREE.PointLight('#FF9D3B', 6.5, 12, 1.7);
    leftLanternLight.position.set(-3.4, 4.2, 1.9);
    scene.add(leftLanternLight);

    const rightLanternLight = new THREE.PointLight('#FF9D3B', 6.5, 12, 1.7);
    rightLanternLight.position.set(3.4, 4.2, 1.9);
    scene.add(rightLanternLight);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Responsive Resize Observer
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.fov = w < 640 ? 56 : 44;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    // Animation loop with software WebGL fenceSync pacing
    let frameId = 0;
    let disposed = false;
    let currentDoorAngle = 0;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function tick() {
      if (disposed) return;

      const dt = Math.min(clock.getDelta(), 0.08);
      const elapsed = clock.getElapsedTime();

      // Smooth exponential damping for twin golden doors swinging inward
      const targetAngle = doorsOpenRef.current ? 1.92 : 0;
      currentDoorAngle = THREE.MathUtils.damp(currentDoorAngle, targetAngle, 1.85, dt);
      leftDoorPivot.rotation.y = currentDoorAngle;
      rightDoorPivot.rotation.y = -currentDoorAngle;

      // Golden inner glow intensifies gracefully as the doors part
      const openRatio = currentDoorAngle / 1.92;
      innerPalaceLight.intensity = 10 + openRatio * 18 + Math.sin(elapsed * 2.2) * 0.8;

      // Cinematic camera glide + gentle interactive parallax
      const targetZ = doorsOpenRef.current ? (window.innerWidth < 640 ? 9.6 : 7.8) : 11.4;
      const parallaxX = prefersReducedMotion ? 0 : pointerRef.current.x * 0.55;
      const parallaxY = prefersReducedMotion ? 0 : -pointerRef.current.y * 0.28;

      _targetCamPos.set(parallaxX, 3.35 + parallaxY, targetZ);
      camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetCamPos.x, 2.2, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetCamPos.y, 2.2, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetCamPos.z, 1.35, dt);
      camera.lookAt(0, 3.15, -1.5);

      // Gentle swaying chandeliers & palace lanterns
      if (!prefersReducedMotion) {
        mainChandelier.rotation.z = Math.sin(elapsed * 0.8) * 0.03;
        frontChandelier.rotation.z = Math.cos(elapsed * 0.7) * 0.025;
        lanterns.forEach((l, i) => {
          l.rotation.z = Math.sin(elapsed * 1.1 + i * 1.3) * 0.04;
        });

        // Update instanced falling petals
        for (let i = 0; i < petalCount; i++) {
          const p = petalData[i];
          p.y -= p.speedY * dt;
          if (p.y < 0.15) p.y = 8.6;
          _dummy.position.set(
            p.x + Math.sin(elapsed * 0.9 + p.phase) * 0.45,
            p.y,
            p.z + Math.cos(elapsed * 0.7 + p.phase) * 0.35,
          );
          _dummy.rotation.set(elapsed + p.phase, elapsed * 0.8 + p.phase, p.phase);
          _dummy.scale.setScalar(p.scale);
          _dummy.updateMatrix();
          petalInstanced.setMatrixAt(i, _dummy.matrix);
        }
        petalInstanced.instanceMatrix.needsUpdate = true;

        // Update floating golden embers
        for (let i = 0; i < sparkCount; i++) {
          const s = sparkData[i];
          s.y += s.speed * dt;
          if (s.y > 8.4) s.y = 0.45;
          _dummy.position.set(
            s.x + Math.sin(elapsed * 0.6 + s.phase) * 0.3,
            s.y,
            s.z,
          );
          _dummy.rotation.set(elapsed * 1.4, elapsed * 1.1, 0);
          _dummy.scale.setScalar(0.75 + Math.sin(elapsed * 3 + s.phase) * 0.35);
          _dummy.updateMatrix();
          sparkInstanced.setMatrixAt(i, _dummy.matrix);
        }
        sparkInstanced.instanceMatrix.needsUpdate = true;
      }

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('pointermove', handlePointerMove);
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      sandstoneTex.dispose();
      doorTex.dispose();
      marbleTex.dispose();
      envRT.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <section
      id="palace-entrance"
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#19050B]"
    >
      {/* Graceful Palace Photography Fallback Layer */}
      <img
        src={weddingConfig.venue.palaceBackdrop}
        alt="Illuminated Rajasthani Royal Palace Courtyard"
        referrerPolicy="no-referrer"
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
          webglReady ? 'opacity-28' : 'opacity-65'
        }`}
      />

      {/* Isolated 3D WebGL Canvas Mount Container */}
      <div
        ref={mountRef}
        aria-label="Interactive 3D Royal Rajasthani Palace Entrance"
        className="absolute inset-0 h-full w-full"
      />

      {/* Calibrated Top & Bottom Contrast Scrims (Leaves Center 3D Doors Unobstructed) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-[#170409]/85 via-[#170409]/35 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-[#1A050A] via-[#1A050A]/78 to-transparent"
      />

      {/* Semantic Hero Typography Overlay — Anchored Cleanly in Lower Frame */}
      <div className="relative z-10 flex min-h-[100svh] flex-col items-center justify-end px-4 pb-12 pt-28 sm:pb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: isEntered ? 1 : 0, y: isEntered ? 0 : 24 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex max-w-2xl flex-col items-center"
        >
          <RoyalArchHeader className="mb-2 h-11 w-32 text-[#E5C469]/90" />

          <p className="text-xs sm:text-sm font-medium tracking-[0.26em] text-[#EAD18A]">
            {weddingConfig.ceremony.auspiciousInvocation}
          </p>

          <h1 className="mt-3 font-display text-4xl sm:text-6xl lg:text-7xl font-semibold leading-[1.08] text-gold-foil text-balance drop-shadow-[0_6px_24px_rgba(0,0,0,0.8)]">
            {weddingConfig.couple.bride.firstName}{' '}
            <span className="italic font-normal text-[#F7DF9B]">&amp;</span>{' '}
            {weddingConfig.couple.groom.firstName}
          </h1>

          <RoyalDivider className="my-4 w-56 sm:w-72 text-[#D4AF37]" />

          <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm tracking-[0.14em] text-[#FAF3E3]/90">
            <span>{weddingConfig.ceremony.displayDate}</span>
            <span aria-hidden="true" className="text-[#D4AF37]">·</span>
            <span>{weddingConfig.venue.name}</span>
            <span aria-hidden="true" className="text-[#D4AF37]">·</span>
            <span>Jaipur</span>
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#couple"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-sm border border-[#E5C469] bg-gradient-to-b from-[#DFBD5F] to-[#B08324] px-6 py-2.5 text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#22050C] transition-transform duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0"
            >
              <span>Enter the Celebration</span>
              <ChevronDown className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={handleReplayDoors}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-sm border border-[#D4AF37]/50 bg-[#23060E]/85 px-5 py-2.5 text-xs sm:text-sm font-medium text-[#F5E6CC] transition-colors duration-200 hover:border-[#EAD18A] hover:bg-[#340A15] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[#E5C469]" />
              <span>{doorsOpen ? 'Replay Palace Doors' : 'Opening Doors'}</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
