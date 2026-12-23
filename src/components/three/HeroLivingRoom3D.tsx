"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Sun, Moon, RotateCw } from "lucide-react";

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
    tvGlow?: THREE.MeshStandardMaterial;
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
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const bgDay = new THREE.Color("#EFECE6");
    scene.background = bgDay;
    scene.fog = new THREE.Fog(bgDay, 12, 24);

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 50);
    camera.position.set(5.4, 3.2, 6.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 4.2;
    controls.maxDistance = 10.5;
    controls.minPolarAngle = Math.PI * 0.16;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.minAzimuthAngle = -Math.PI * 0.12;
    controls.maxAzimuthAngle = Math.PI * 0.56;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;
    controls.target.set(0, 1.15, 0);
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
    const hemi = new THREE.HemisphereLight("#FFFBF2", "#B8AFA2", 0.95);
    scene.add(hemi);

    const ambient = new THREE.AmbientLight("#FFFFFF", 0.35);
    scene.add(ambient);

    const key = new THREE.DirectionalLight("#FFF5E4", 1.35);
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

    // Subtle procedural marble texture
    const createMarbleTexture = () => {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = "#ECEAE4";
      ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = "rgba(120, 126, 134, 0.22)";
      for (let i = 0; i < 18; i++) {
        ctx.lineWidth = 0.8 + Math.random() * 2.2;
        ctx.beginPath();
        let x = Math.random() * 512;
        let y = 0;
        ctx.moveTo(x, y);
        while (y < 512) {
          x += (Math.random() - 0.5) * 44;
          y += 26 + Math.random() * 20;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
      const tex = new THREE.CanvasTexture(c);
      tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    };

    // Wood floor texture
    const createWoodTexture = () => {
      const c = document.createElement("canvas");
      c.width = 512;
      c.height = 512;
      const ctx = c.getContext("2d")!;
      ctx.fillStyle = "#C3A382";
      ctx.fillRect(0, 0, 512, 512);
      for (let y = 0; y < 512; y += 32) {
        ctx.fillStyle = y % 64 === 0 ? "rgba(92,64,51,0.08)" : "rgba(255,245,230,0.06)";
        ctx.fillRect(0, y, 512, 31);
        ctx.strokeStyle = "rgba(74,52,38,0.22)";
        ctx.lineWidth = 1;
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
    };

    const marbleTex = createMarbleTexture();
    const woodTex = createWoodTexture();

    // Materials
    const floorMat = new THREE.MeshStandardMaterial({
      map: woodTex,
      roughness: 0.65,
      metalness: 0.04,
    });
    const wallMat = new THREE.MeshStandardMaterial({
      color: "#F5F2EC",
      roughness: 0.88,
      metalness: 0.0,
    });
    const wallSideMat = new THREE.MeshStandardMaterial({
      color: "#EAE5DC",
      roughness: 0.88,
      metalness: 0.0,
    });
    const walnutMat = new THREE.MeshStandardMaterial({
      color: "#5C4033",
      roughness: 0.56,
      metalness: 0.05,
    });
    const oakMat = new THREE.MeshStandardMaterial({
      color: "#B58B61",
      roughness: 0.58,
      metalness: 0.04,
    });
    const marbleMat = new THREE.MeshStandardMaterial({
      map: marbleTex,
      roughness: 0.18,
      metalness: 0.06,
    });
    const navyFabric = new THREE.MeshStandardMaterial({
      color: "#061E49",
      roughness: 0.88,
      metalness: 0.02,
    });
    const cushionMat = new THREE.MeshStandardMaterial({
      color: "#E8E1D6",
      roughness: 0.92,
      metalness: 0.0,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: "#C5A059",
      roughness: 0.3,
      metalness: 0.9,
    });
    const redAccentMat = new THREE.MeshStandardMaterial({
      color: "#91472E",
      roughness: 0.38,
      metalness: 0.08,
      emissive: "#5A120C",
      emissiveIntensity: 0.25,
    });
    const coveMat = new THREE.MeshStandardMaterial({
      color: "#FFF4D6",
      emissive: "#FFD280",
      emissiveIntensity: 0.65,
      roughness: 0.3,
    });
    const tvGlowMat = new THREE.MeshStandardMaterial({
      color: "#151922",
      roughness: 0.12,
      metalness: 0.4,
      emissive: "#1A2C4A",
      emissiveIntensity: 0.25,
    });

    lightingRefs.current.coveMats = [coveMat];
    lightingRefs.current.ambient = ambient;
    lightingRefs.current.key = key;
    lightingRefs.current.hemi = hemi;
    lightingRefs.current.scene = scene;
    lightingRefs.current.tvGlow = tvGlowMat;

    // Platform plinth (cutaway apartment room)
    const room = new THREE.Group();
    scene.add(room);

    const floorBase = new THREE.Mesh(
      new THREE.BoxGeometry(6.2, 0.22, 5.2),
      new THREE.MeshStandardMaterial({ color: "#D6CEC2", roughness: 0.8 })
    );
    floorBase.position.y = -0.11;
    floorBase.receiveShadow = true;
    room.add(floorBase);

    const floorTop = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.04, 5.0), floorMat);
    floorTop.position.y = 0.02;
    floorTop.receiveShadow = true;
    room.add(floorTop);

    // Back wall (TV wall)
    const backWall = new THREE.Mesh(new THREE.BoxGeometry(6.0, 3.2, 0.18), wallMat);
    backWall.position.set(0, 1.62, -2.41);
    backWall.receiveShadow = true;
    backWall.castShadow = true;
    room.add(backWall);

    // Left wall (window + full-length curtains)
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.18, 3.2, 5.0), wallSideMat);
    leftWall.position.set(-2.91, 1.62, 0);
    leftWall.receiveShadow = true;
    leftWall.castShadow = true;
    room.add(leftWall);

    // Window pane on left wall
    const windowGlass = new THREE.Mesh(
      new THREE.BoxGeometry(0.05, 2.2, 2.0),
      new THREE.MeshStandardMaterial({
        color: "#DDEAF2",
        emissive: "#B9D7EA",
        emissiveIntensity: 0.28,
        roughness: 0.08,
        metalness: 0.2,
      })
    );
    windowGlass.position.set(-2.8, 1.55, 0.2);
    room.add(windowGlass);

    // Full-length curtains flanking window
    const curtainMat = new THREE.MeshStandardMaterial({
      color: "#E4DDD2",
      roughness: 0.94,
    });
    for (const zOffset of [-0.95, 1.35]) {
      for (let i = 0; i < 4; i++) {
        const fold = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 2.86, 12), curtainMat);
        fold.position.set(-2.68, 1.46, zOffset + (i - 1.5) * 0.11);
        fold.castShadow = true;
        room.add(fold);
      }
    }

    // POP False Ceiling with recessed cove LED
    const ceilingMain = new THREE.Mesh(new THREE.BoxGeometry(6.0, 0.16, 5.0), wallMat);
    ceilingMain.position.set(0, 3.26, 0);
    room.add(ceilingMain);

    const dropFrame = new THREE.Group();
    const borderThick = 0.72;
    const dropY = 3.06;
    const makeBorder = (w: number, d: number, x: number, z: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.14, d), wallMat);
      m.position.set(x, dropY, z);
      m.receiveShadow = true;
      dropFrame.add(m);
    };
    makeBorder(6.0, borderThick, 0, -2.5 + borderThick / 2);
    makeBorder(6.0, borderThick, 0, 2.5 - borderThick / 2);
    makeBorder(borderThick, 5.0 - borderThick * 2, -3.0 + borderThick / 2, 0);
    makeBorder(borderThick, 5.0 - borderThick * 2, 3.0 - borderThick / 2, 0);
    room.add(dropFrame);

    // Cove LED glow strip
    const makeStrip = (w: number, d: number, x: number, z: number) => {
      const s = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, d), coveMat);
      s.position.set(x, 3.15, z);
      room.add(s);
    };
    makeStrip(4.56, 0.06, 0, -1.78);
    makeStrip(4.56, 0.06, 0, 1.78);
    makeStrip(0.06, 3.56, -2.28, 0);
    makeStrip(0.06, 3.56, 2.28, 0);

    // Recessed brass pendant chandelier
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.72, 10), brassMat);
    rod.position.set(0.2, 2.86, 0.15);
    room.add(rod);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.024, 12, 48), brassMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.set(0.2, 2.48, 0.15);
    room.add(ring);
    const ringGlow = new THREE.Mesh(new THREE.TorusGeometry(0.46, 0.016, 10, 48), coveMat);
    ringGlow.rotation.x = Math.PI / 2;
    ringGlow.position.set(0.2, 2.45, 0.15);
    room.add(ringGlow);

    // TV Entertainment Wall (Marble Panel + Fluted Walnut Slats + Floating Console)
    const marblePanel = new THREE.Mesh(new THREE.BoxGeometry(2.85, 2.35, 0.08), marbleMat);
    marblePanel.position.set(0.2, 1.48, -2.27);
    marblePanel.castShadow = true;
    marblePanel.receiveShadow = true;
    room.add(marblePanel);

    // Fluted walnut slats left of TV panel
    for (let i = 0; i < 8; i++) {
      const slat = new THREE.Mesh(new THREE.BoxGeometry(0.065, 2.35, 0.06), walnutMat);
      slat.position.set(-1.38 - i * 0.11, 1.48, -2.28);
      slat.castShadow = true;
      room.add(slat);
    }

    // TV backlit halo
    const tvHalo = new THREE.Mesh(new THREE.BoxGeometry(1.98, 1.16, 0.02), coveMat);
    tvHalo.position.set(0.2, 1.56, -2.22);
    room.add(tvHalo);

    // TV screen
    const tvBody = new THREE.Mesh(new THREE.BoxGeometry(1.9, 1.08, 0.05), tvGlowMat);
    tvBody.position.set(0.2, 1.56, -2.19);
    room.add(tvBody);

    // Floating console cabinet
    const consoleBox = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.34, 0.48), oakMat);
    consoleBox.position.set(0.2, 0.48, -2.06);
    consoleBox.castShadow = true;
    consoleBox.receiveShadow = true;
    room.add(consoleBox);

    // Area rug
    const rug = new THREE.Mesh(
      new THREE.BoxGeometry(3.1, 0.025, 2.2),
      new THREE.MeshStandardMaterial({ color: "#DFD7CB", roughness: 0.96 })
    );
    rug.position.set(0.2, 0.05, 0.55);
    rug.receiveShadow = true;
    room.add(rug);

    // Navy Signature Sofa (Homage to ME logo)
    const sofa = new THREE.Group();
    sofa.position.set(0.2, 0.04, 1.25);

    const sofaSeat = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.34, 0.88), navyFabric);
    sofaSeat.position.set(0, 0.34, 0);
    sofaSeat.castShadow = true;
    sofaSeat.receiveShadow = true;
    sofa.add(sofaSeat);

    const sofaBack = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.52, 0.2), navyFabric);
    sofaBack.position.set(0, 0.66, 0.34);
    sofaBack.castShadow = true;
    sofa.add(sofaBack);

    for (const sx of [-1.08, 1.08]) {
      const arm = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.48, 0.88), navyFabric);
      arm.position.set(sx, 0.44, 0);
      arm.castShadow = true;
      sofa.add(arm);
    }

    // Brass sofa legs
    for (const lx of [-1.02, 1.02]) {
      for (const lz of [-0.34, 0.34]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.02, 0.18, 8), brassMat);
        leg.position.set(lx, 0.09, lz);
        sofa.add(leg);
      }
    }

    // Accent cushions
    for (const cx of [-0.62, 0.62]) {
      const pillow = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.32, 0.1), cushionMat);
      pillow.position.set(cx, 0.64, 0.18);
      pillow.rotation.x = -0.18;
      pillow.rotation.z = cx < 0 ? 0.12 : -0.12;
      sofa.add(pillow);
    }
    const redPillow = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.26, 0.09), redAccentMat);
    redPillow.position.set(0, 0.62, 0.19);
    redPillow.rotation.x = -0.16;
    sofa.add(redPillow);

    room.add(sofa);

    // Coffee table
    const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.54, 0.54, 0.05, 32), marbleMat);
    tableTop.position.set(0.2, 0.42, 0.12);
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    room.add(tableTop);

    const tableBase = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.28, 0.38, 24), walnutMat);
    tableBase.position.set(0.2, 0.21, 0.12);
    tableBase.castShadow = true;
    room.add(tableBase);

    // Signature Red Floor Lamp (Homage to ME logo)
    const lampGroup = new THREE.Group();
    lampGroup.position.set(1.95, 0.04, -1.62);
    const lampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.22, 0.04, 24), redAccentMat);
    lampGroup.add(lampBase);
    const lampPole = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 1.56, 12), redAccentMat);
    lampPole.position.y = 0.78;
    lampPole.castShadow = true;
    lampGroup.add(lampPole);
    const lampShade = new THREE.Mesh(
      new THREE.CylinderGeometry(0.14, 0.24, 0.32, 24, 1, false),
      new THREE.MeshStandardMaterial({
        color: "#91472E",
        emissive: "#FF6B4A",
        emissiveIntensity: 0.32,
        roughness: 0.45,
      })
    );
    lampShade.position.y = 1.66;
    lampShade.castShadow = true;
    lampGroup.add(lampShade);
    room.add(lampGroup);

    // Indoor plant corner
    const pot = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.14, 0.36, 16),
      new THREE.MeshStandardMaterial({ color: "#E6E1D9", roughness: 0.7 })
    );
    pot.position.set(2.2, 0.22, 1.6);
    pot.castShadow = true;
    room.add(pot);
    const leafMat = new THREE.MeshStandardMaterial({ color: "#3A6B4C", roughness: 0.72 });
    for (let i = 0; i < 6; i++) {
      const leaf = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 10), leafMat);
      const angle = (i / 6) * Math.PI * 2;
      leaf.scale.set(0.6, 1.45, 0.3);
      leaf.position.set(2.2 + Math.cos(angle) * 0.14, 0.56 + (i % 2) * 0.14, 1.6 + Math.sin(angle) * 0.14);
      leaf.rotation.z = Math.cos(angle) * 0.45;
      room.add(leaf);
    }

    // Warm local lights for night cove mode
    const coveLight = new THREE.PointLight("#FFD28A", 0.7, 9, 1.4);
    coveLight.position.set(0.2, 2.7, 0.0);
    scene.add(coveLight);

    const lampLight = new THREE.PointLight("#FF9F68", 0.45, 5, 1.6);
    lampLight.position.set(1.95, 1.65, -1.62);
    scene.add(lampLight);

    lightingRefs.current.coveLight = coveLight;
    lightingRefs.current.lampLight = lampLight;

    // ResizeObserver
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

    // Pause when offscreen
    let isVisible = true;
    const intersectionObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const clock = new THREE.Clock();
    const bgTargetDay = new THREE.Color("#EFECE6");
    const bgTargetNight = new THREE.Color("#141B29");
    const keyColorDay = new THREE.Color("#FFF5E4");
    const keyColorNight = new THREE.Color("#8DA9D4");

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const lerpAlpha = 1 - Math.exp(-5.2 * dt); // ~600ms smooth transition

      const refs = lightingRefs.current;
      const isNight = refs.targetNight;
      if (refs.scene && refs.scene.background instanceof THREE.Color) {
        refs.scene.background.lerp(isNight ? bgTargetNight : bgTargetDay, lerpAlpha);
        if (refs.scene.fog) refs.scene.fog.color.copy(refs.scene.background);
      }
      if (refs.hemi) {
        refs.hemi.intensity += ((isNight ? 0.25 : 0.95) - refs.hemi.intensity) * lerpAlpha;
      }
      if (refs.ambient) {
        refs.ambient.intensity += ((isNight ? 0.12 : 0.35) - refs.ambient.intensity) * lerpAlpha;
      }
      if (refs.key) {
        refs.key.intensity += ((isNight ? 0.24 : 1.35) - refs.key.intensity) * lerpAlpha;
        refs.key.color.lerp(isNight ? keyColorNight : keyColorDay, lerpAlpha);
      }
      if (refs.coveLight) {
        refs.coveLight.intensity += ((isNight ? 2.8 : 0.7) - refs.coveLight.intensity) * lerpAlpha;
      }
      if (refs.lampLight) {
        refs.lampLight.intensity += ((isNight ? 2.4 : 0.45) - refs.lampLight.intensity) * lerpAlpha;
      }
      refs.coveMats.forEach((m) => {
        m.emissiveIntensity += ((isNight ? 1.65 : 0.65) - m.emissiveIntensity) * lerpAlpha;
      });
      if (refs.tvGlow) {
        refs.tvGlow.emissiveIntensity += ((isNight ? 0.7 : 0.25) - refs.tvGlow.emissiveIntensity) * lerpAlpha;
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
      marbleTex.dispose();
      woodTex.dispose();
      renderer.dispose();
    };
  }, []);

  // Trigger smooth ~600ms lighting lerp on mode toggle
  useEffect(() => {
    lightingRefs.current.targetNight = nightMode;
  }, [nightMode]);

  if (webglError) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-3xl bg-[#EFECE6] p-8 text-center">
        <div>
          <p className="font-display text-lg font-bold text-[#061E49]">3D Living Room Preview</p>
          <p className="mt-2 text-sm text-[#5E6673]">
            WebGL is unavailable on this browser. Please view our portfolio gallery below for real South Bengaluru home interiors.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[#E5D6C4] bg-[#EFECE6] shadow-[0_24px_60px_-20px_rgba(18,48,97,0.18)]">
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
              <Moon className="h-3.5 w-3.5 text-[#FFD280]" />
              Warm Cove Night
            </>
          )}
        </button>
      </div>
    </div>
  );
}
