"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RotateCw, Layers } from "lucide-react";
import { ROOM_HOTSPOTS } from "@/lib/siteData";

export default function DollhouseFloorplan3D({
  onSelectPresetForQuote,
}: {
  onSelectPresetForQuote?: (presetName: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [bhk, setBhk] = useState<"2BHK" | "3BHK">("3BHK");
  const [selectedRoom, setSelectedRoom] = useState(ROOM_HOTSPOTS[0]);
  const thirdBedGroupRef = useRef<THREE.Group | null>(null);
  const camGoalRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(6.8, 7.6, 7.2),
    target: new THREE.Vector3(0, 0.2, 0),
    active: true,
  });

  useEffect(() => {
    const presets: Record<string, { pos: [number, number, number]; target: [number, number, number] }> = {
      living: { pos: [-3.2, 5.2, 6.2], target: [-1.5, 0.25, 1.0] },
      kitchen: { pos: [5.4, 4.9, 5.2], target: [1.75, 0.28, 1.1] },
      master: { pos: [-4.6, 5.4, 1.8], target: [-1.6, 0.25, -1.4] },
      study: { pos: [5.2, 5.0, 2.2], target: [1.65, 0.25, -1.4] },
    };
    const next = presets[selectedRoom.id] || { pos: [6.8, 7.6, 7.2], target: [0, 0.2, 0] };
    camGoalRef.current.pos.set(...next.pos);
    camGoalRef.current.target.set(...next.target);
    camGoalRef.current.active = true;
  }, [selectedRoom]);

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
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#EFECE6");

    const camera = new THREE.PerspectiveCamera(38, w / h, 0.1, 50);
    camera.position.set(8.6, 9.2, 9.0);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 4.6;
    controls.maxDistance = 14;
    controls.minPolarAngle = Math.PI * 0.14;
    controls.maxPolarAngle = Math.PI * 0.42;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;
    controls.target.set(0, 0.2, 0);
    controls.update();

    let resumeTimer: ReturnType<typeof setTimeout> | undefined;
    const onStart = () => {
      camGoalRef.current.active = false;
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

    scene.add(new THREE.HemisphereLight("#FFFFFF", "#B9B0A2", 1.0));
    const dir = new THREE.DirectionalLight("#FFF4E0", 1.15);
    dir.position.set(7, 10, 6);
    dir.castShadow = true;
    scene.add(dir);

    const wallMat = new THREE.MeshStandardMaterial({ color: "#FAF8F5", roughness: 0.8 });
    const slabMat = new THREE.MeshStandardMaterial({ color: "#D6CEC2", roughness: 0.85 });
    const livingFloor = new THREE.MeshStandardMaterial({ color: "#E4DDD2", roughness: 0.7 });
    const woodFloor = new THREE.MeshStandardMaterial({ color: "#C8A988", roughness: 0.65 });
    const kitchenFloor = new THREE.MeshStandardMaterial({ color: "#D8E1E4", roughness: 0.55 });
    const navyMat = new THREE.MeshStandardMaterial({ color: "#123061", roughness: 0.7 });
    const tealMat = new THREE.MeshStandardMaterial({ color: "#2E6F7E", roughness: 0.5 });
    const oakMat = new THREE.MeshStandardMaterial({ color: "#B58B61", roughness: 0.6 });
    const bedMat = new THREE.MeshStandardMaterial({ color: "#ECEAE4", roughness: 0.9 });
    const redMat = new THREE.MeshStandardMaterial({ color: "#D63B2F", roughness: 0.45 });

    const root = new THREE.Group();
    scene.add(root);

    // Base plinth
    const base = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.24, 5.2), slabMat);
    base.position.set(0, -0.12, 0);
    base.receiveShadow = true;
    root.add(base);

    // Floor zones
    const livZone = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.04, 2.8), livingFloor);
    livZone.position.set(-1.55, 0.02, 1.05);
    livZone.receiveShadow = true;
    root.add(livZone);

    const kitZone = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.04, 2.0), kitchenFloor);
    kitZone.position.set(1.75, 0.02, 1.45);
    kitZone.receiveShadow = true;
    root.add(kitZone);

    const masterZone = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.04, 2.1), woodFloor);
    masterZone.position.set(-1.55, 0.02, -1.4);
    masterZone.receiveShadow = true;
    root.add(masterZone);

    const wallH = 1.05;
    const makeWall = (w: number, d: number, x: number, z: number) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, wallH, d), wallMat);
      m.position.set(x, wallH / 2 + 0.04, z);
      m.castShadow = true;
      m.receiveShadow = true;
      root.add(m);
    };

    // Perimeter low cutaway walls
    makeWall(6.6, 0.14, 0, -2.5);
    makeWall(0.14, 5.0, -3.3, 0);
    makeWall(0.14, 5.0, 3.3, 0);
    makeWall(6.6, 0.14, 0, 2.5);
    // Internal partition walls
    makeWall(6.4, 0.1, 0, -0.35);
    makeWall(0.1, 2.8, 0.2, 1.05);

    // Living room furniture
    const sofa = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.36, 0.72), navyMat);
    sofa.position.set(-1.5, 0.22, 1.65);
    root.add(sofa);
    const tvUnit = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.22, 0.32), oakMat);
    tvUnit.position.set(-1.5, 0.15, -0.08);
    root.add(tvUnit);

    // Kitchen L-counter
    const kBack = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.48, 0.5), tealMat);
    kBack.position.set(1.75, 0.28, 0.0);
    root.add(kBack);
    const kSide = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.48, 1.7), tealMat);
    kSide.position.set(2.85, 0.28, 1.05);
    root.add(kSide);

    // Master bedroom bed + loft wardrobe
    const mBed = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.3, 1.4), bedMat);
    mBed.position.set(-1.5, 0.2, -1.6);
    root.add(mBed);
    const mHead = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.55, 0.12), navyMat);
    mHead.position.set(-1.5, 0.34, -2.32);
    root.add(mHead);
    const mWardrobe = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.92, 1.6), oakMat);
    mWardrobe.position.set(-2.98, 0.5, -1.4);
    root.add(mWardrobe);

    // Subtle Invisible Balcony Safety Net demo on front living edge
    const railMat = new THREE.MeshStandardMaterial({ color: "#C5A059", metalness: 0.8, roughness: 0.3 });
    const rail = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.05, 0.05), railMat);
    rail.position.set(-1.5, 0.86, 2.52);
    root.add(rail);
    const wireMat = new THREE.LineBasicMaterial({ color: "#123061", transparent: true, opacity: 0.35 });
    for (let i = 0; i < 12; i++) {
      const x = -2.6 + i * 0.2;
      const pts = [new THREE.Vector3(x, 0.12, 2.52), new THREE.Vector3(x, 0.86, 2.52)];
      const lineGeo = new THREE.BufferGeometry().setFromPoints(pts);
      root.add(new THREE.Line(lineGeo, wireMat));
    }

    // 3rd Bedroom / Study toggleable wing
    const thirdGroup = new THREE.Group();
    const sZone = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.04, 2.1), woodFloor);
    sZone.position.set(1.75, 0.02, -1.4);
    thirdGroup.add(sZone);
    const sDesk = new THREE.Mesh(new THREE.BoxGeometry(1.3, 0.38, 0.45), oakMat);
    sDesk.position.set(2.2, 0.22, -2.1);
    thirdGroup.add(sDesk);
    const sBed = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.26, 1.2), bedMat);
    sBed.position.set(1.3, 0.18, -1.45);
    thirdGroup.add(sBed);
    const accent = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.18, 0.18), redMat);
    accent.position.set(2.2, 0.5, -2.1);
    thirdGroup.add(accent);
    root.add(thirdGroup);
    thirdBedGroupRef.current = thirdGroup;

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
    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const alpha = 1 - Math.exp(-4.6 * dt);

      if (camGoalRef.current.active) {
        camera.position.lerp(camGoalRef.current.pos, alpha);
        controls.target.lerp(camGoalRef.current.target, alpha);
        if (
          camera.position.distanceTo(camGoalRef.current.pos) < 0.05 &&
          controls.target.distanceTo(camGoalRef.current.target) < 0.05
        ) {
          camGoalRef.current.active = false;
        }
      }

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
  }, []);

  useEffect(() => {
    if (thirdBedGroupRef.current) {
      thirdBedGroupRef.current.visible = bhk === "3BHK";
    }
  }, [bhk]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
      <div className="relative h-[380px] overflow-hidden rounded-3xl border border-[#E7E2DA] bg-[#EFECE6] sm:h-[440px]">
        <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        <div className="pointer-events-none absolute top-4 left-4 flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-[#1B365D] shadow-sm backdrop-blur">
          <span className="h-2 w-2 rounded-full bg-[#D63B2F]" />
          <span>
            {bhk} Cutaway · {bhk === "2BHK" ? "2 Bedrooms + Living + Kitchen" : "3 Bedrooms + Living + Kitchen"}
          </span>
        </div>
        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-[#5E6673] backdrop-blur">
          <RotateCw className="h-3.5 w-3.5 text-[#123061]" />
          Rotate to view rooms &amp; invisible balcony net
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-3xl border border-[#E7E2DA] bg-white p-6">
        <div>
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
              <Layers className="h-3.5 w-3.5" />
              Layout Explorer
            </span>
            <div className="inline-flex rounded-full border border-[#E7E2DA] bg-[#FAF8F5] p-0.5">
              {(["2BHK", "3BHK"] as const).map((type) => (
                <button
                  key={type}
                  type="button"
                  onClick={() => setBhk(type)}
                  className={`rounded-full px-3 py-1 text-xs font-bold transition ${
                    bhk === type ? "bg-[#123061] text-white" : "text-[#5E6673]"
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <h3 className="mt-3 font-display text-2xl font-bold text-[#123061]">
            {selectedRoom.name}
          </h3>
          <p className="mt-1 text-xs font-semibold text-[#C5A059]">
            Typical size: {selectedRoom.area}
          </p>

          <ul className="mt-4 space-y-2">
            {selectedRoom.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2 text-sm text-[#1B2028]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#123061]" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-5 grid grid-cols-2 gap-2">
            {ROOM_HOTSPOTS.filter((r) => (bhk === "2BHK" ? r.id !== "study" : true)).map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setSelectedRoom(r)}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-semibold transition ${
                  selectedRoom.id === r.id
                    ? "border-[#1B365D] bg-[#1B365D] text-white"
                    : "border-[#E7E2DA] bg-[#FAF7F2] text-[#1B2028] hover:border-[#1B365D]/50"
                }`}
              >
                {r.name}
              </button>
            ))}
          </div>
          <p className="mt-3 text-[11px] font-medium text-[#475569]">
            Active layout: <strong className="text-[#1B365D]">{bhk}</strong> (
            {bhk === "2BHK" ? "Est. ₹8L – ₹11L full home" : "Est. ₹12L – ₹16L full home"})
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectPresetForQuote?.(`${bhk} Full Home (${selectedRoom.name})`)}
          className="mt-6 w-full rounded-xl bg-[#123061] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B1F40]"
        >
          Request {bhk} Package Estimate
        </button>
      </div>
    </div>
  );
}
