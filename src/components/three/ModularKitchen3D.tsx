"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Lightbulb, RotateCw } from "lucide-react";
import { KITCHEN_PRESETS, type KitchenPreset } from "@/lib/siteData";

export default function ModularKitchen3D({
  onSelectPresetForQuote,
}: {
  onSelectPresetForQuote?: (presetName: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activePreset, setActivePreset] = useState<KitchenPreset>(KITCHEN_PRESETS[0]);
  const [ledOn, setLedOn] = useState(true);

  const matsRef = useRef<{
    upper?: THREE.MeshStandardMaterial;
    lower?: THREE.MeshStandardMaterial;
    counter?: THREE.MeshStandardMaterial;
    backsplash?: THREE.MeshStandardMaterial;
    hardware?: THREE.MeshStandardMaterial;
    ledMat?: THREE.MeshStandardMaterial;
    ledLights: THREE.PointLight[];
    targetPreset: KitchenPreset;
    targetLedOn: boolean;
  }>({ ledLights: [], targetPreset: KITCHEN_PRESETS[0], targetLedOn: true });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true });
    } catch {
      return;
    }

    const w = container.clientWidth || 640;
    const h = container.clientHeight || 440;
    renderer.setSize(w, h);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#F3EFE8");

    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 40);
    // Slightly offset start position for smooth camera entry lerp
    camera.position.set(6.2, 3.6, 6.6);
    const entryGoal = new THREE.Vector3(4.8, 2.8, 5.2);
    let entryLerping = true;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 3.4;
    controls.maxDistance = 8.5;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;
    controls.target.set(0.1, 1.05, -0.35);
    controls.update();

    let resumeTimer: ReturnType<typeof setTimeout> | undefined;
    const onStart = () => {
      entryLerping = false;
      controls.autoRotate = false;
      if (resumeTimer) clearTimeout(resumeTimer);
    };
    const onEnd = () => {
      if (resumeTimer) clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        controls.autoRotate = true;
      }, 3500);
    };
    controls.addEventListener("start", onStart);
    controls.addEventListener("end", onEnd);

    scene.add(new THREE.HemisphereLight("#FFFFFF", "#C9C0B3", 0.9));
    const dir = new THREE.DirectionalLight("#FFF8EC", 1.25);
    dir.position.set(5, 6.5, 4);
    dir.castShadow = true;
    dir.shadow.mapSize.width = 1024;
    dir.shadow.mapSize.height = 1024;
    scene.add(dir);

    // Dynamic materials
    const upperMat = new THREE.MeshStandardMaterial({
      color: activePreset.upperColor,
      roughness: 0.25,
      metalness: 0.04,
    });
    const lowerMat = new THREE.MeshStandardMaterial({
      color: activePreset.lowerColor,
      roughness: 0.36,
      metalness: 0.05,
    });
    const counterMat = new THREE.MeshStandardMaterial({
      color: activePreset.counterColor,
      roughness: 0.16,
      metalness: 0.08,
    });
    const backsplashMat = new THREE.MeshStandardMaterial({
      color: activePreset.backsplashColor,
      roughness: 0.35,
      metalness: 0.03,
    });
    const hardwareMat = new THREE.MeshStandardMaterial({
      color: activePreset.hardwareColor,
      roughness: 0.28,
      metalness: 0.9,
    });
    const ledMat = new THREE.MeshStandardMaterial({
      color: "#FFF4D2",
      emissive: "#FFD07B",
      emissiveIntensity: ledOn ? 1.5 : 0,
      roughness: 0.2,
    });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: "#DCE8EE",
      roughness: 0.08,
      metalness: 0.05,
      transparent: true,
      opacity: 0.42,
    });
    const darkMetal = new THREE.MeshStandardMaterial({
      color: "#22262C",
      roughness: 0.35,
      metalness: 0.78,
    });
    const wallMat = new THREE.MeshStandardMaterial({ color: "#F6F3EE", roughness: 0.88 });
    const floorMat = new THREE.MeshStandardMaterial({ color: "#E0D9CE", roughness: 0.6 });

    matsRef.current = {
      upper: upperMat,
      lower: lowerMat,
      counter: counterMat,
      backsplash: backsplashMat,
      hardware: hardwareMat,
      ledMat,
      ledLights: [],
      targetPreset: activePreset,
      targetLedOn: ledOn,
    };

    const g = new THREE.Group();
    scene.add(g);

    // Floor & Back/Left Walls
    const floor = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.16, 4.2), floorMat);
    floor.position.set(0, -0.08, 0.1);
    floor.receiveShadow = true;
    g.add(floor);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(5.2, 2.95, 0.14), wallMat);
    backWall.position.set(0, 1.47, -1.93);
    backWall.receiveShadow = true;
    g.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.95, 4.2), wallMat);
    leftWall.position.set(-2.53, 1.47, 0.1);
    leftWall.receiveShadow = true;
    g.add(leftWall);

    // Backsplash panels (L-shape)
    const bsBack = new THREE.Mesh(new THREE.BoxGeometry(4.6, 0.68, 0.04), backsplashMat);
    bsBack.position.set(0, 1.24, -1.84);
    g.add(bsBack);

    const bsLeft = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.68, 2.4), backsplashMat);
    bsLeft.position.set(-2.44, 1.24, -0.66);
    g.add(bsLeft);

    // Base cabinets (back run)
    const toeBack = new THREE.Mesh(new THREE.BoxGeometry(4.5, 0.1, 0.56), darkMetal);
    toeBack.position.set(0, 0.05, -1.56);
    g.add(toeBack);

    for (let i = 0; i < 5; i++) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.76, 0.62), lowerMat);
      box.position.set(-1.8 + i * 0.9, 0.48, -1.53);
      box.castShadow = true;
      box.receiveShadow = true;
      g.add(box);

      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.03), hardwareMat);
      handle.position.set(-1.8 + i * 0.9, 0.74, -1.2);
      g.add(handle);
    }

    // Left L-return base cabinets
    const toeLeft = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.1, 1.75), darkMetal);
    toeLeft.position.set(-2.16, 0.05, -0.35);
    g.add(toeLeft);

    for (let i = 0; i < 2; i++) {
      const box = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.76, 0.85), lowerMat);
      box.position.set(-2.13, 0.48, -0.78 + i * 0.88);
      box.castShadow = true;
      box.receiveShadow = true;
      g.add(box);

      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.025, 0.24), hardwareMat);
      handle.position.set(-1.8, 0.74, -0.78 + i * 0.88);
      g.add(handle);
    }

    // Stone Countertops
    const ctBack = new THREE.Mesh(new THREE.BoxGeometry(4.65, 0.06, 0.68), counterMat);
    ctBack.position.set(0, 0.89, -1.52);
    ctBack.castShadow = true;
    ctBack.receiveShadow = true;
    g.add(ctBack);

    const ctLeft = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.06, 1.86), counterMat);
    ctLeft.position.set(-2.12, 0.89, -0.3);
    ctLeft.castShadow = true;
    ctLeft.receiveShadow = true;
    g.add(ctLeft);

    // Hob / Cooktop on back counter
    const hob = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.025, 0.46), darkMetal);
    hob.position.set(0.0, 0.93, -1.5);
    g.add(hob);
    for (const bx of [-0.2, 0.2]) {
      const burner = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.02, 16), hardwareMat);
      burner.position.set(bx, 0.945, -1.5);
      g.add(burner);
    }

    // Sink & faucet on left return
    const sink = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.025, 0.56), darkMetal);
    sink.position.set(-2.12, 0.925, -0.2);
    g.add(sink);
    const faucet = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.02, 0.34, 12), hardwareMat);
    faucet.position.set(-2.34, 1.09, -0.2);
    g.add(faucet);

    // Chimney Hood
    const hoodBase = new THREE.Mesh(new THREE.BoxGeometry(0.86, 0.14, 0.5), darkMetal);
    hoodBase.position.set(0, 1.62, -1.6);
    hoodBase.castShadow = true;
    g.add(hoodBase);
    const hoodChimney = new THREE.Mesh(new THREE.BoxGeometry(0.32, 1.0, 0.28), darkMetal);
    hoodChimney.position.set(0, 2.18, -1.71);
    g.add(hoodChimney);

    // Upper Cabinets (2 left + 2 right of chimney, including glass-front display doors!)
    const upperXs = [-1.8, -0.9, 0.9, 1.8];
    upperXs.forEach((ux, idx) => {
      const isGlass = idx === 1 || idx === 2;
      const cab = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.78, 0.38), upperMat);
      cab.position.set(ux, 1.98, -1.66);
      cab.castShadow = true;
      g.add(cab);

      if (isGlass) {
        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.66, 0.025), darkMetal);
        frame.position.set(ux, 1.98, -1.46);
        g.add(frame);
        const pane = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.58, 0.028), glassMat);
        pane.position.set(ux, 1.98, -1.455);
        g.add(pane);
      } else {
        const handle = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.022, 0.028), hardwareMat);
        handle.position.set(ux, 1.66, -1.45);
        g.add(handle);
      }

      // Loft cabinet above
      const loft = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.44, 0.42), upperMat);
      loft.position.set(ux, 2.61, -1.64);
      g.add(loft);
    });

    // Under-cabinet LED strip
    const ledLeft = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.025, 0.04), ledMat);
    ledLeft.position.set(-1.35, 1.58, -1.62);
    g.add(ledLeft);
    const ledRight = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.025, 0.04), ledMat);
    ledRight.position.set(1.35, 1.58, -1.62);
    g.add(ledRight);

    const pLight1 = new THREE.PointLight("#FFD28A", ledOn ? 1.4 : 0, 3.6, 1.5);
    pLight1.position.set(-1.35, 1.5, -1.5);
    scene.add(pLight1);
    const pLight2 = new THREE.PointLight("#FFD28A", ledOn ? 1.4 : 0, 3.6, 1.5);
    pLight2.position.set(1.35, 1.5, -1.5);
    scene.add(pLight2);
    matsRef.current.ledLights = [pLight1, pLight2];

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const nw = container.clientWidth;
      const nh = container.clientHeight;
      if (!nw || !nh) return;
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    const tUpper = new THREE.Color();
    const tLower = new THREE.Color();
    const tCounter = new THREE.Color();
    const tBacksplash = new THREE.Color();
    const tHardware = new THREE.Color();

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const alpha = 1 - Math.exp(-5.4 * dt);

      if (entryLerping) {
        camera.position.lerp(entryGoal, alpha);
        if (camera.position.distanceTo(entryGoal) < 0.04) entryLerping = false;
      }

      const m = matsRef.current;
      const p = m.targetPreset;
      if (m.upper) m.upper.color.lerp(tUpper.set(p.upperColor), alpha);
      if (m.lower) m.lower.color.lerp(tLower.set(p.lowerColor), alpha);
      if (m.counter) m.counter.color.lerp(tCounter.set(p.counterColor), alpha);
      if (m.backsplash) m.backsplash.color.lerp(tBacksplash.set(p.backsplashColor), alpha);
      if (m.hardware) m.hardware.color.lerp(tHardware.set(p.hardwareColor), alpha);
      if (m.ledMat) {
        m.ledMat.emissiveIntensity += ((m.targetLedOn ? 1.55 : 0) - m.ledMat.emissiveIntensity) * alpha;
      }
      const targetLight = m.targetLedOn ? 1.45 : 0;
      m.ledLights.forEach((l) => {
        l.intensity += (targetLight - l.intensity) * alpha;
      });

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      if (resumeTimer) clearTimeout(resumeTimer);
      controls.removeEventListener("start", onStart);
      controls.removeEventListener("end", onEnd);
      resizeObserver.disconnect();
      controls.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Trigger smooth ~600ms color lerp on finish swatch switch
  useEffect(() => {
    matsRef.current.targetPreset = activePreset;
  }, [activePreset]);

  // Trigger smooth ~600ms LED intensity lerp
  useEffect(() => {
    matsRef.current.targetLedOn = ledOn;
  }, [ledOn]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
      <div className="relative h-[380px] overflow-hidden rounded-3xl border border-[#E5D6C4] bg-[#F3EFE8] sm:h-[440px]">
        <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#061E49] shadow-sm backdrop-blur">
          L-Shaped Modular Kitchen · 3D Finish Preview
        </div>
        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-[#5E6673] backdrop-blur">
          <RotateCw className="h-3.5 w-3.5 text-[#061E49]" />
          Orbit to inspect glass uppers &amp; LED cove
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-3xl border border-[#E5D6C4] bg-white p-6">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#91472E] uppercase">
            Live Material Configurator
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-[#061E49]">
            {activePreset.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#5E6673]">
            {activePreset.description}
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3">
            {KITCHEN_PRESETS.map((preset) => {
              const selected = preset.id === activePreset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setActivePreset(preset)}
                  className={`flex flex-col gap-2 rounded-2xl border p-3 text-left transition ${
                    selected
                      ? "border-[#061E49] bg-[#061E49]/5 shadow-sm"
                      : "border-[#E5D6C4] hover:border-[#061E49]/40"
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <span
                      className="h-5 w-5 rounded-full border border-black/10"
                      style={{ backgroundColor: preset.swatchUpper }}
                    />
                    <span
                      className="h-5 w-5 rounded-full border border-black/10"
                      style={{ backgroundColor: preset.swatchLower }}
                    />
                    <span
                      className="h-3 w-3 rounded-full border border-black/10"
                      style={{ backgroundColor: preset.hardwareColor }}
                    />
                  </div>
                  <span className="text-xs font-semibold text-[#1B2028]">{preset.name}</span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setLedOn((v) => !v)}
            className={`mt-5 flex w-full items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
              ledOn
                ? "border-[#C5A059] bg-[#FFF8E7] text-[#7A5915]"
                : "border-[#E5D6C4] bg-[#FEFAF7] text-[#5E6673]"
            }`}
          >
            <Lightbulb className="h-4 w-4" />
            Under-Cabinet LED Strip: {ledOn ? "ON" : "OFF"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectPresetForQuote?.(`Modular Kitchen (${activePreset.name})`)}
          className="mt-6 w-full rounded-xl bg-[#061E49] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#041432]"
        >
          Use This Look in My Quote
        </button>
      </div>
    </div>
  );
}
