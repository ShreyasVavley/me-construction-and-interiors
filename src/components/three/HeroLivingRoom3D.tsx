"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { Sun, Moon, RotateCw } from "lucide-react";

/** Generates a soft radial contact-shadow texture so furniture sits grounded on the floor */
function createContactShadowTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d")!;
  const grad = ctx.createRadialGradient(128, 128, 18, 128, 128, 122);
  grad.addColorStop(0, "rgba(18, 22, 30, 0.42)");
  grad.addColorStop(0.55, "rgba(18, 22, 30, 0.18)");
  grad.addColorStop(1, "rgba(18, 22, 30, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  return new THREE.CanvasTexture(c);
}

/** Procedural veined travertine/marble texture */
function createMarbleTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#F0ECE5";
  ctx.fillRect(0, 0, 512, 512);
  // Subtle warm mineral bands
  for (let i = 0; i < 40; i++) {
    ctx.fillStyle = `rgba(186, 173, 155, ${0.03 + Math.random() * 0.04})`;
    ctx.fillRect(0, Math.random() * 512, 512, 2 + Math.random() * 14);
  }
  // Organic veining
  for (let i = 0; i < 16; i++) {
    ctx.strokeStyle =
      i % 4 === 0 ? "rgba(165, 134, 92, 0.16)" : "rgba(115, 122, 130, 0.18)";
    ctx.lineWidth = 0.7 + Math.random() * 2.0;
    ctx.beginPath();
    let x = Math.random() * 512;
    let y = 0;
    ctx.moveTo(x, y);
    while (y < 512) {
      x += (Math.random() - 0.5) * 40;
      y += 22 + Math.random() * 24;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Procedural warm oak plank texture */
function createOakTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#C7A683";
  ctx.fillRect(0, 0, 512, 512);
  for (let y = 0; y < 512; y += 32) {
    const shade = (y / 32) % 3 === 0 ? "rgba(92,64,51,0.08)" : "rgba(255,245,230,0.06)";
    ctx.fillStyle = shade;
    ctx.fillRect(0, y, 512, 31);
    // Fine grain lines
    for (let g = 0; g < 6; g++) {
      ctx.strokeStyle = `rgba(90, 62, 42, ${0.06 + Math.random() * 0.08})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      const gy = y + Math.random() * 30;
      ctx.moveTo(0, gy);
      ctx.lineTo(512, gy + (Math.random() - 0.5) * 2.5);
      ctx.stroke();
    }
    // Plank seam
    ctx.strokeStyle = "rgba(68,46,32,0.26)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function HeroLivingRoom3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [nightMode, setNightMode] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const lightingRefs = useRef<{
    ambient?: THREE.AmbientLight;
    key?: THREE.DirectionalLight;
    hemi?: THREE.HemisphereLight;
    coveMats: THREE.MeshStandardMaterial[];
    lampLight?: THREE.PointLight;
    coveLight?: THREE.PointLight;
    scene?: THREE.Scene;
    tvGlow?: THREE.MeshPhysicalMaterial;
    targetNight: boolean;
  }>({ coveMats: [], targetNight: false });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 480;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgDay = new THREE.Color("#F1ECE4");
    scene.background = bgDay;
    scene.fog = new THREE.Fog(bgDay, 12, 25);

    // Built-in soft apartment Environment Map for realistic PBR reflections
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.45;

    const camera = new THREE.PerspectiveCamera(39, width / height, 0.1, 50);
    camera.position.set(5.3, 3.05, 6.05);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 4.0;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minAzimuthAngle = -Math.PI * 0.12;
    controls.maxAzimuthAngle = Math.PI * 0.56;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;
    controls.target.set(0.05, 1.1, -0.1);
    controls.update();

    let resumeTimer: ReturnType<typeof setTimeout> | undefined;
    const handleInteractStart = () => {
      controls.autoRotate = false;
      if (resumeTimer) clearTimeout(resumeTimer);
    };
    const handleInteractEnd = () => {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        controls.autoRotate = true;
      }, 3500);
    };
    controls.addEventListener("start", handleInteractStart);
    controls.addEventListener("end", handleInteractEnd);

    // Lighting
    const hemi = new THREE.HemisphereLight("#FFFBF2", "#B5AAA0", 0.92);
    scene.add(hemi);

    const ambient = new THREE.AmbientLight("#FFFFFF", 0.28);
    scene.add(ambient);

    const key = new THREE.DirectionalLight("#FFF5E4", 1.38);
    key.position.set(6, 7.5, 5);
    key.castShadow = true;
    key.shadow.mapSize.width = 1024;
    key.shadow.mapSize.height = 1024;
    key.shadow.camera.near = 1;
    key.shadow.camera.far = 20;
    key.shadow.camera.left = -5;
    key.shadow.camera.right = 5;
    key.shadow.camera.top = 5;
    key.shadow.camera.bottom = -5;
    key.shadow.bias = -0.0005;
    scene.add(key);

    // Textures
    const marbleTex = createMarbleTexture();
    const oakTex = createOakTexture();
    const shadowTex = createContactShadowTexture();

    // Realistic PBR Materials
    const floorMat = new THREE.MeshStandardMaterial({
      map: oakTex,
      roughness: 0.68,
      metalness: 0.04,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      color: "#F7F3EE",
      roughness: 0.9,
      metalness: 0.0,
    });
    const wallSideMat = new THREE.MeshStandardMaterial({
      color: "#ECE6DC",
      roughness: 0.9,
      metalness: 0.0,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: "#5B3E2E",
      roughness: 0.72,
      metalness: 0.03,
    });
    const oakMat = new THREE.MeshStandardMaterial({
      color: "#B99168",
      roughness: 0.66,
      metalness: 0.03,
    });
    const marbleMat = new THREE.MeshPhysicalMaterial({
      map: marbleTex,
      roughness: 0.2,
      metalness: 0.04,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
    });
    const navyFabric = new THREE.MeshStandardMaterial({
      color: "#061E49",
      roughness: 0.9,
      metalness: 0.02,
    });
    const creamPillowMat = new THREE.MeshStandardMaterial({
      color: "#EFE9DF",
      roughness: 0.92,
    });
    const terracottaMat = new THREE.MeshStandardMaterial({
      color: "#91472E",
      roughness: 0.88,
      metalness: 0.02,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: "#C5A059",
      roughness: 0.25,
      metalness: 0.85,
    });
    const ceramicMat = new THREE.MeshPhysicalMaterial({
      color: "#EFECE6",
      roughness: 0.42,
      metalness: 0.02,
      clearcoat: 0.25,
    });
    const coveMat = new THREE.MeshStandardMaterial({
      color: "#FFF4DC",
      emissive: "#FFD599",
      emissiveIntensity: 0.65,
      roughness: 0.25,
    });
    const tvGlassMat = new THREE.MeshPhysicalMaterial({
      color: "#11151E",
      roughness: 0.15,
      metalness: 0.1,
      clearcoat: 0.9,
      clearcoatRoughness: 0.12,
      emissive: "#15284A",
      emissiveIntensity: 0.18,
    });

    lightingRefs.current.coveMats = [coveMat];
    lightingRefs.current.ambient = ambient;
    lightingRefs.current.key = key;
    lightingRefs.current.hemi = hemi;
    lightingRefs.current.scene = scene;
    lightingRefs.current.tvGlow = tvGlassMat;

    const addShadowPlane = (parent: THREE.Object3D, x: number, z: number, sx: number, sz: number, opacity = 0.35) => {
      const mat = new THREE.MeshBasicMaterial({
        map: shadowTex,
        transparent: true,
        opacity,
        depthWrite: false,
      });
      const plane = new THREE.Mesh(new THREE.PlaneGeometry(sx, sz), mat);
      plane.rotation.x = -Math.PI / 2;
      plane.position.set(x, 0.044, z);
      parent.add(plane);
    };

    const room = new THREE.Group();
    scene.add(room);

    // Cutaway plinth & oak flooring
    const floorBase = new THREE.Mesh(
      new RoundedBoxGeometry(6.2, 0.22, 5.2, 3, 0.03),
      new THREE.MeshStandardMaterial({ color: "#D9D0C3", roughness: 0.85 })
    );
    floorBase.position.y = -0.11;
    floorBase.receiveShadow = true;
    room.add(floorBase);

    const floorTop = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.04, 5.0), floorMat);
    floorTop.position.y = 0.02;
    floorTop.receiveShadow = true;
    room.add(floorTop);

    // Walls
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.0, 3.2, 0.18), wallMat);
    backWall.position.set(0, 1.62, -2.41);
    backWall.receiveShadow = true;
    backWall.castShadow = true;
    room.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 5.0), wallSideMat);
    leftWall.position.set(-2.91, 1.62, 0);
    leftWall.receiveShadow = true;
    leftWall.castShadow = true;
    room.add(leftWall);

    // Window & soft full-length curtains
    const windowGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 2.2, 2.0),
      new THREE.MeshPhysicalMaterial({
        color: "#DCEAF2",
        emissive: "#BDD9EC",
        emissiveIntensity: 0.24,
        roughness: 0.08,
        metalness: 0.15,
        clearcoat: 0.8,
      })
    );
    windowGlass.position.set(-2.8, 1.55, 0.2);
    room.add(windowGlass);

    const curtainMat = new THREE.MeshStandardMaterial({
      color: "#E8E1D6",
      roughness: 0.94,
    });
    for (const zOffset of [-0.95, 1.35]) {
      for (let i = 0; i < 4; i++) {
        const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.095, 2.86, 16), curtainMat);
        fold.position.set(-2.68, 1.46, zOffset + (i - 1.5) * 0.11);
        fold.castShadow = true;
        room.add(fold);
      }
    }

    // POP False Ceiling + Warm Cove LED (#FFD599)
    const ceilingMain = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.16, 5.0), wallMat);
    ceilingMain.position.set(0, 3.26, 0);
    room.add(ceilingMain);

    const borderThick = 0.72;
    const dropY = 3.06;
    const makeBorder = (w: number, d: number, x: number, z: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), wallMat);
      m.position.set(x, dropY, z);
      m.receiveShadow = true;
      room.add(m);
    };
    makeBorder(6.0, borderThick, 0, -2.5 + borderThick / 2);
    makeBorder(6.0, borderThick, 0, 2.5 - borderThick / 2);
    makeBorder(borderThick, 5.0 - borderThick * 2, -3.0 + borderThick / 2, 0);
    makeBorder(borderThick, 5.0 - borderThick * 2, 3.0 - borderThick / 2, 0);

    const makeStrip = (w: number, d: number, x: number, z: number) => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), coveMat);
      s.position.set(x, 3.15, z);
      room.add(s);
    };
    makeStrip(4.56, 0.06, 0, -1.78);
    makeStrip(4.56, 0.06, 0, 1.78);
    makeStrip(0.06, 3.56, -2.28, 0);
    makeStrip(0.06, 3.56, 2.28, 0);

    // Brushed Brass Ring Chandelier
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.74, 12), brassMat);
    rod.position.set(0.2, 2.86, 0.15);
    room.add(rod);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.022, 16, 64), brassMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0.2, 2.47, 0.15);
    room.add(ring);
    const ringGlow = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.015, 12, 64), coveMat);
    ringGlow.rotation.x = Math.PI / 2;
    ringGlow.position.set(0.2, 2.445, 0.15);
    room.add(ringGlow);

    // Travertine/Marble TV Back Panel + Fluted Walnut Slats
    const marblePanel = new THREE.Mesh(new RoundedBoxGeometry(2.86, 2.36, 0.08, 3, 0.02), marbleMat);
    marblePanel.position.set(0.2, 1.48, -2.27);
    marblePanel.castShadow = true;
    marblePanel.receiveShadow = true;
    room.add(marblePanel);

    // Subtle brass inlay strip bisecting marble panel
    const inlay = new THREE.Mesh(new THREE.BoxGeometry(0.024, 2.36, 0.09), brassMat);
    inlay.position.set(0.2, 1.48, -2.27);
    room.add(inlay);

    // Fluted wood slats left of TV panel
    for (let i = 0; i < 8; i++) {
      const slat = new THREE.Mesh(new RoundedBoxGeometry(0.068, 2.35, 0.06, 2, 0.012), walnutMat);
      slat.position.set(-1.38 - i * 0.11, 1.48, -2.28);
      slat.castShadow = true;
      room.add(slat);
    }

    // Backlit TV Halo + Glossy TV Screen
    const tvHalo = new THREE.Mesh(new THREE.BoxGeometry(1.98, 1.15, 0.02), coveMat);
    tvHalo.position.set(0.2, 1.56, -2.22);
    room.add(tvHalo);

    const tvScreen = new THREE.Mesh(new RoundedBoxGeometry(1.92, 1.09, 0.05, 2, 0.015), tvGlassMat);
    tvScreen.position.set(0.2, 1.56, -2.19);
    room.add(tvScreen);

    // Upgraded Floating TV Console with Vertical Groove Lines & Slim Brass Handle Strip
    const consoleBox = new THREE.Mesh(new RoundedBoxGeometry(3.12, 0.36, 0.48, 3, 0.02), oakMat);
    consoleBox.position.set(0.2, 0.48, -2.06);
    consoleBox.castShadow = true;
    consoleBox.receiveShadow = true;
    room.add(consoleBox);

    // Crisp vertical groove lines along floating console front
    for (let i = -13; i <= 13; i++) {
      const groove = new THREE.Mesh(
        new THREE.BoxGeometry(0.012, 0.3, 0.015),
        walnutMat
      );
      groove.position.set(0.2 + i * 0.11, 0.47, -1.815);
      room.add(groove);
    }
    // Slim brushed brass top drawer handle strip
    const brassStrip = new THREE.Mesh(new THREE.BoxGeometry(3.04, 0.022, 0.03), brassMat);
    brassStrip.position.set(0.2, 0.625, -1.81);
    room.add(brassStrip);

    // Woven Area Rug
    const rug = new THREE.Mesh(
      new RoundedBoxGeometry(3.25, 0.026, 2.35, 2, 0.01),
      new THREE.MeshStandardMaterial({ color: "#E3DBD0", roughness: 0.96 })
    );
    rug.position.set(0.2, 0.05, 0.56);
    rug.receiveShadow = true;
    room.add(rug);

    // Contact shadow grounding rug/sofa/table/planter
    addShadowPlane(room, 0.2, 1.25, 3.1, 1.55, 0.42);
    addShadowPlane(room, 0.2, 0.12, 1.5, 1.5, 0.32);
    addShadowPlane(room, 2.15, 1.52, 0.9, 0.9, 0.35);
    addShadowPlane(room, 1.95, -1.62, 0.72, 0.72, 0.3);

    // Upgraded Plush Navy Sofa using RoundedBoxGeometry segments
    const sofa = new THREE.Group();
    sofa.position.set(0.2, 0.04, 1.25);

    const sofaBase = new THREE.Mesh(new RoundedBoxGeometry(2.38, 0.2, 0.88, 4, 0.05), navyFabric);
    sofaBase.position.set(0, 0.23, 0);
    sofaBase.castShadow = true;
    sofaBase.receiveShadow = true;
    sofa.add(sofaBase);

    // 3 individual plush seat cushions
    for (const cx of [-0.67, 0, 0.67]) {
      const seat = new THREE.Mesh(new RoundedBoxGeometry(0.65, 0.16, 0.72, 4, 0.055), navyFabric);
      seat.position.set(cx, 0.4, -0.05);
      seat.castShadow = true;
      seat.receiveShadow = true;
      sofa.add(seat);
    }

    // Backrest frame + 3 rounded back cushions
    const sofaBack = new THREE.Mesh(new RoundedBoxGeometry(2.38, 0.48, 0.18, 4, 0.05), navyFabric);
    sofaBack.position.set(0, 0.6, 0.35);
    sofaBack.castShadow = true;
    sofa.add(sofaBack);

    for (const cx of [-0.67, 0, 0.67]) {
      const backCush = new THREE.Mesh(new RoundedBoxGeometry(0.65, 0.36, 0.16, 4, 0.06), navyFabric);
      backCush.position.set(cx, 0.64, 0.21);
      backCush.rotation.x = -0.14;
      backCush.castShadow = true;
      sofa.add(backCush);
    }

    // Rounded armrests
    for (const sx of [-1.09, 1.09]) {
      const arm = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.44, 0.88, 4, 0.06), navyFabric);
      arm.position.set(sx, 0.46, 0);
      arm.castShadow = true;
      sofa.add(arm);
    }

    // Slim brushed brass legs
    for (const lx of [-1.0, 1.0]) {
      for (const lz of [-0.34, 0.34]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.016, 0.16, 12), brassMat);
        leg.position.set(lx, 0.08, lz);
        sofa.add(leg);
      }
    }

    // Angled Cream & Terracotta Accent Pillows
    const creamPillow = new THREE.Mesh(new RoundedBoxGeometry(0.36, 0.32, 0.11, 4, 0.045), creamPillowMat);
    creamPillow.position.set(-0.74, 0.62, 0.1);
    creamPillow.rotation.set(-0.22, 0.28, 0.16);
    creamPillow.castShadow = true;
    sofa.add(creamPillow);

    const terraPillow = new THREE.Mesh(new RoundedBoxGeometry(0.34, 0.3, 0.11, 4, 0.045), terracottaMat);
    terraPillow.position.set(0.74, 0.61, 0.1);
    terraPillow.rotation.set(-0.2, -0.26, -0.15);
    terraPillow.castShadow = true;
    sofa.add(terraPillow);

    room.add(sofa);

    // Sleek Round Coffee Table (Marble Top + Slim Brass Legs + Ceramic Vase + Book Stack)
    const tableGroup = new THREE.Group();
    tableGroup.position.set(0.2, 0.05, 0.12);

    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.045, 48), marbleMat);
    tableTop.position.y = 0.39;
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    tableGroup.add(tableTop);

    const tableRim = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.012, 12, 48), brassMat);
    tableRim.rotation.x = Math.PI / 2;
    tableRim.position.y = 0.39;
    tableGroup.add(tableRim);

    // 3 slim angled brass legs
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * Math.PI * 2 + 0.4;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.012, 0.4, 12), brassMat);
      leg.position.set(Math.cos(a) * 0.34, 0.19, Math.sin(a) * 0.34);
      leg.rotation.z = -Math.cos(a) * 0.12;
      leg.rotation.x = Math.sin(a) * 0.12;
      leg.castShadow = true;
      tableGroup.add(leg);
    }

    // Art book stack
    const book1 = new THREE.Mesh(new RoundedBoxGeometry(0.28, 0.032, 0.2, 2, 0.005), navyFabric);
    book1.position.set(-0.14, 0.428, 0.06);
    book1.rotation.y = 0.2;
    tableGroup.add(book1);
    const book2 = new THREE.Mesh(new RoundedBoxGeometry(0.22, 0.026, 0.16, 2, 0.005), creamPillowMat);
    book2.position.set(-0.14, 0.456, 0.06);
    book2.rotation.y = -0.1;
    tableGroup.add(book2);

    // Minimalist matte ceramic vase
    const vaseBody = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.062, 0.16, 24), ceramicMat);
    vaseBody.position.set(0.18, 0.49, -0.08);
    vaseBody.castShadow = true;
    tableGroup.add(vaseBody);
    const vaseNeck = new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.042, 0.06, 20), ceramicMat);
    vaseNeck.position.set(0.18, 0.59, -0.08);
    tableGroup.add(vaseNeck);

    room.add(tableGroup);

    // Terracotta Floor Lamp (Refined brass pole + warm glowing shade)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(1.95, 0.04, -1.62);
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.19, 0.21, 0.035, 32), brassMat);
    lampGroup.add(lampBase);
    const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 1.56, 16), brassMat);
    lampPole.position.y = 0.78;
    lampPole.castShadow = true;
    lampGroup.add(lampPole);
    const lampShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.24, 0.32, 32, 1, false),
      new THREE.MeshStandardMaterial({
        color: "#91472E",
        emissive: "#FF9B5A",
        emissiveIntensity: 0.28,
        roughness: 0.5,
      })
    );
    lampShade.position.y = 1.66;
    lampShade.castShadow = true;
    lampGroup.add(lampShade);
    room.add(lampGroup);

    // Matte Ceramic Planter with Layered Rounded Foliage Leaves (no cones!)
    const planterGroup = new THREE.Group();
    planterGroup.position.set(2.15, 0.04, 1.52);

    const pot = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.16, 0.38, 32), ceramicMat);
    pot.position.y = 0.19;
    pot.castShadow = true;
    pot.receiveShadow = true;
    planterGroup.add(pot);

    const soil = new THREE.Mesh(
      new THREE.CylinderGeometry(0.195, 0.195, 0.04, 24),
      new THREE.MeshStandardMaterial({ color: "#3B312B", roughness: 0.96 })
    );
    soil.position.y = 0.36;
    planterGroup.add(soil);

    const leafDark = new THREE.MeshStandardMaterial({ color: "#2F5B40", roughness: 0.62 });
    const leafLight = new THREE.MeshStandardMaterial({ color: "#437556", roughness: 0.58 });
    const leafGeo = new THREE.SphereGeometry(0.14, 16, 14);
    for (let i = 0; i < 11; i++) {
      const tier = i < 6 ? 0 : 1;
      const angle = (i / (tier === 0 ? 6 : 5)) * Math.PI * 2 + tier * 0.6;
      const dist = tier === 0 ? 0.16 : 0.09;
      const heightY = tier === 0 ? 0.6 + (i % 2) * 0.08 : 0.84 + (i % 2) * 0.09;
      const leaf = new THREE.Mesh(leafGeo, i % 2 === 0 ? leafDark : leafLight);
      leaf.scale.set(0.75, 1.25, 0.24);
      leaf.position.set(Math.cos(angle) * dist, heightY, Math.sin(angle) * dist);
      leaf.rotation.set(Math.sin(angle) * 0.42, -angle, Math.cos(angle) * 0.42);
      leaf.castShadow = true;
      planterGroup.add(leaf);
    }
    room.add(planterGroup);

    // Warm Cove & Lamp Local Lights
    const coveLight = new THREE.PointLight("#FFD599", 0.72, 9.5, 1.4);
    coveLight.position.set(0.2, 2.7, 0.0);
    scene.add(coveLight);

    const lampLight = new THREE.PointLight("#FFB078", 0.48, 5.5, 1.5);
    lampLight.position.set(1.95, 1.65, -1.62);
    scene.add(lampLight);

    lightingRefs.current.coveLight = coveLight;
    lightingRefs.current.lampLight = lampLight;

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (w === 0 || h === 0) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const clock = new THREE.Clock();
    const bgTargetDay = new THREE.Color("#F1ECE4");
    const bgTargetNight = new THREE.Color("#101829");
    const keyColorDay = new THREE.Color("#FFF5E4");
    const keyColorNight = new THREE.Color("#8EA8D4");

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const lerpAlpha = 1 - Math.exp(-5.0 * dt);

      const refs = lightingRefs.current;
      const isNight = refs.targetNight;
      if (refs.scene && refs.scene.background instanceof THREE.Color) {
        refs.scene.background.lerp(isNight ? bgTargetNight : bgTargetDay, lerpAlpha);
        if (refs.scene.fog) refs.scene.fog.color.copy(refs.scene.background);
      }
      if (refs.hemi) {
        refs.hemi.intensity += ((isNight ? 0.24 : 0.92) - refs.hemi.intensity) * lerpAlpha;
      }
      if (refs.ambient) {
        refs.ambient.intensity += ((isNight ? 0.1 : 0.28) - refs.ambient.intensity) * lerpAlpha;
      }
      if (refs.key) {
        refs.key.intensity += ((isNight ? 0.24 : 1.38) - refs.key.intensity) * lerpAlpha;
        refs.key.color.lerp(isNight ? keyColorNight : keyColorDay, lerpAlpha);
      }
      if (refs.coveLight) {
        refs.coveLight.intensity += ((isNight ? 3.1 : 0.72) - refs.coveLight.intensity) * lerpAlpha;
      }
      if (refs.lampLight) {
        refs.lampLight.intensity += ((isNight ? 2.5 : 0.48) - refs.lampLight.intensity) * lerpAlpha;
      }
      refs.coveMats.forEach((m) => {
        m.emissiveIntensity += ((isNight ? 1.8 : 0.65) - m.emissiveIntensity) * lerpAlpha;
      });
      if (refs.tvGlow) {
        refs.tvGlow.emissiveIntensity += ((isNight ? 0.65 : 0.18) - refs.tvGlow.emissiveIntensity) * lerpAlpha;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimer) clearTimeout(resumeTimer);
      controls.removeEventListener("start", handleInteractStart);
      controls.removeEventListener("end", handleInteractEnd);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      controls.dispose();
      envTarget.dispose();
      pmrem.dispose();
      marbleTex.dispose();
      oakTex.dispose();
      shadowTex.dispose();
      renderer.dispose();
    };
  }, []);

  useEffect(() => {
    lightingRefs.current.targetNight = nightMode;
  }, [nightMode]);

  if (webglError) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-3xl bg-[#F1ECE4] p-8 text-center">
        <div>
          <p className="font-display text-lg font-bold text-[#061E49]">3D Living Room Preview</p>
          <p className="mt-2 text-sm text-[#53647A]">
            WebGL is unavailable on this browser. Please view our portfolio gallery for real Bengaluru home interiors.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[#E5D6C4] bg-[#F1ECE4] shadow-[0_24px_60px_-20px_rgba(6,30,73,0.18)]">
      <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />

      {/* Top badges — standardized h-8 glass pills */}
      <div className="pointer-events-none absolute top-4 right-4 left-4 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#061E49]/10 bg-white/90 px-3.5 text-xs font-medium text-[#061E49] shadow-sm backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-[#91472E]" />
          Interactive 3D Preview
        </div>
        <div className="hidden h-8 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#061E49]/10 bg-white/90 px-3.5 text-xs font-medium text-[#061E49] shadow-sm backdrop-blur-md sm:inline-flex">
          Live 3D · Try finishes in real time
        </div>
      </div>

      {/* Bottom controls — standardized h-8 pills */}
      <div className="absolute right-4 bottom-4 left-4 flex items-center justify-between gap-3">
        <div className="pointer-events-none hidden h-8 items-center gap-1.5 whitespace-nowrap rounded-full border border-[#061E49]/10 bg-white/90 px-3.5 text-xs font-medium text-[#061E49] shadow-sm backdrop-blur-md sm:inline-flex">
          <RotateCw className="h-3.5 w-3.5 text-[#061E49]" />
          Drag to orbit · Scroll to zoom
        </div>

        <button
          type="button"
          onClick={() => setNightMode((prev) => !prev)}
          className="ml-auto inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#061E49] px-3.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#041432]"
        >
          {nightMode ? (
            <>
              <Sun className="h-3.5 w-3.5 text-[#C5A059]" />
              Daylight Mode
            </>
          ) : (
            <>
              <Moon className="h-3.5 w-3.5 text-[#FFD599]" />
              Warm Cove Night
            </>
          )}
        </button>
      </div>
    </div>
  );
}
