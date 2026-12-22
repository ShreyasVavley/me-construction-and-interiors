"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { DoorOpen, DoorClosed, RotateCw } from "lucide-react";
import { WARDROBE_PRESETS, type WardrobePreset } from "@/lib/siteData";

export default function WardrobeStudy3D({
  onSelectPresetForQuote,
}: {
  onSelectPresetForQuote?: (presetName: string) => void;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [preset, setPreset] = useState<WardrobePreset>(WARDROBE_PRESETS[0]);
  const [doorsOpen, setDoorsOpen] = useState(false);

  const stateRef = useRef<{
    doorsOpen: boolean;
    leftDoor?: THREE.Group;
    rightDoor?: THREE.Group;
    doorMat?: THREE.MeshStandardMaterial;
    loftMat?: THREE.MeshStandardMaterial;
    deskMat?: THREE.MeshStandardMaterial;
    bodyMat?: THREE.MeshStandardMaterial;
    targetPreset: WardrobePreset;
    velLeft: number;
    velRight: number;
  }>({ doorsOpen: false, targetPreset: WARDROBE_PRESETS[0], velLeft: 0, velRight: 0 });

  useEffect(() => {
    stateRef.current.doorsOpen = doorsOpen;
  }, [doorsOpen]);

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
    renderer.toneMappingExposure = 1.08;
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#F3EFE8");

    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 40);
    camera.position.set(4.4, 2.95, 6.4);
    const entryGoal = new THREE.Vector3(3.2, 2.35, 5.2);
    let entryLerping = true;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.minDistance = 3.2;
    controls.maxDistance = 8.2;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.48;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.35;
    controls.target.set(0.25, 1.35, 0);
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

    scene.add(new THREE.HemisphereLight("#FFFFFF", "#CFC6B8", 0.95));
    const dir = new THREE.DirectionalLight("#FFF5E6", 1.25);
    dir.position.set(4.5, 6, 4.5);
    dir.castShadow = true;
    dir.shadow.mapSize.width = 1024;
    dir.shadow.mapSize.height = 1024;
    scene.add(dir);

    const bodyMat = new THREE.MeshStandardMaterial({ color: preset.bodyColor, roughness: 0.72 });
    const doorMat = new THREE.MeshStandardMaterial({ color: preset.doorColor, roughness: 0.36 });
    const loftMat = new THREE.MeshStandardMaterial({ color: preset.loftColor, roughness: 0.26 });
    const deskMat = new THREE.MeshStandardMaterial({ color: preset.deskColor, roughness: 0.48 });
    const brassMat = new THREE.MeshStandardMaterial({ color: "#C5A059", roughness: 0.28, metalness: 0.9 });
    const shelfInner = new THREE.MeshStandardMaterial({ color: "#DFD9CE", roughness: 0.75 });
    const wallMat = new THREE.MeshStandardMaterial({ color: "#F6F3EE", roughness: 0.88 });
    const floorMat = new THREE.MeshStandardMaterial({ color: "#D4C8B8", roughness: 0.65 });

    stateRef.current.bodyMat = bodyMat;
    stateRef.current.doorMat = doorMat;
    stateRef.current.loftMat = loftMat;
    stateRef.current.deskMat = deskMat;

    const root = new THREE.Group();
    scene.add(root);

    // Floor & Back Wall
    const floor = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.14, 3.6), floorMat);
    floor.position.set(0.2, -0.07, 0.2);
    floor.receiveShadow = true;
    root.add(floor);

    const wall = new THREE.Mesh(new THREE.BoxGeometry(5.6, 3.2, 0.14), wallMat);
    wall.position.set(0.2, 1.6, -0.95);
    wall.receiveShadow = true;
    root.add(wall);

    // Wardrobe carcass
    const wWidth = 2.0;
    const wHeight = 2.15;
    const wDepth = 0.66;
    const wx = -0.95;
    const wz = -0.55;

    const backPanel = new THREE.Mesh(new THREE.BoxGeometry(wWidth, wHeight, 0.04), shelfInner);
    backPanel.position.set(wx, wHeight / 2, wz - wDepth / 2 + 0.02);
    root.add(backPanel);

    const leftSide = new THREE.Mesh(new THREE.BoxGeometry(0.05, wHeight, wDepth), bodyMat);
    leftSide.position.set(wx - wWidth / 2 + 0.025, wHeight / 2, wz);
    leftSide.castShadow = true;
    root.add(leftSide);

    const rightSide = new THREE.Mesh(new THREE.BoxGeometry(0.05, wHeight, wDepth), bodyMat);
    rightSide.position.set(wx + wWidth / 2 - 0.025, wHeight / 2, wz);
    rightSide.castShadow = true;
    root.add(rightSide);

    const bottom = new THREE.Mesh(new THREE.BoxGeometry(wWidth, 0.08, wDepth), bodyMat);
    bottom.position.set(wx, 0.04, wz);
    root.add(bottom);

    const top = new THREE.Mesh(new THREE.BoxGeometry(wWidth, 0.05, wDepth), bodyMat);
    top.position.set(wx, wHeight - 0.025, wz);
    root.add(top);

    // Interior shelves + hanging rod
    for (const sy of [0.48, 0.92, 1.38]) {
      const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.03, 0.56), shelfInner);
      shelf.position.set(wx - 0.46, sy, wz - 0.02);
      root.add(shelf);
    }
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.92, 12), brassMat);
    rod.rotation.z = Math.PI / 2;
    rod.position.set(wx + 0.46, 1.72, wz);
    root.add(rod);

    // Center divider
    const divider = new THREE.Mesh(new THREE.BoxGeometry(0.04, wHeight - 0.1, 0.58), shelfInner);
    divider.position.set(wx, wHeight / 2, wz - 0.02);
    root.add(divider);

    // Hinged Left Door (pivot at left edge)
    const leftDoor = new THREE.Group();
    leftDoor.position.set(wx - wWidth / 2 + 0.04, wHeight / 2, wz + wDepth / 2);
    const lPanel = new THREE.Mesh(new THREE.BoxGeometry(0.95, wHeight - 0.08, 0.04), doorMat);
    lPanel.position.set(0.475, 0, 0);
    lPanel.castShadow = true;
    leftDoor.add(lPanel);
    const lHandle = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.48, 0.035), brassMat);
    lHandle.position.set(0.86, 0, 0.035);
    leftDoor.add(lHandle);
    root.add(leftDoor);

    // Hinged Right Door (pivot at right edge)
    const rightDoor = new THREE.Group();
    rightDoor.position.set(wx + wWidth / 2 - 0.04, wHeight / 2, wz + wDepth / 2);
    const rPanel = new THREE.Mesh(new THREE.BoxGeometry(0.95, wHeight - 0.08, 0.04), doorMat);
    rPanel.position.set(-0.475, 0, 0);
    rPanel.castShadow = true;
    rightDoor.add(rPanel);
    const rHandle = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.48, 0.035), brassMat);
    rHandle.position.set(-0.86, 0, 0.035);
    rightDoor.add(rHandle);
    root.add(rightDoor);

    stateRef.current.leftDoor = leftDoor;
    stateRef.current.rightDoor = rightDoor;

    // Overhead Loft Cabinets spanning wardrobe + study!
    const loftTotal = new THREE.Mesh(new THREE.BoxGeometry(3.85, 0.62, 0.64), loftMat);
    loftTotal.position.set(-0.02, 2.48, wz);
    loftTotal.castShadow = true;
    root.add(loftTotal);

    // Study Desk (integrated right next to wardrobe)
    const deskTop = new THREE.Mesh(new THREE.BoxGeometry(1.85, 0.06, 0.62), deskMat);
    deskTop.position.set(0.98, 0.78, wz);
    deskTop.castShadow = true;
    root.add(deskTop);

    // Study drawers under desk right side
    const drawerUnit = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.74, 0.56), loftMat);
    drawerUnit.position.set(1.66, 0.37, wz);
    drawerUnit.castShadow = true;
    root.add(drawerUnit);

    // Floating bookshelves above desk
    for (const sy of [1.45, 1.88]) {
      const s = new THREE.Mesh(new THREE.BoxGeometry(1.65, 0.04, 0.28), deskMat);
      s.position.set(0.98, sy, wz - 0.16);
      s.castShadow = true;
      root.add(s);
    }

    // Minimalist Study Chair
    const chairSeat = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.06, 0.46),
      new THREE.MeshStandardMaterial({ color: "#123061", roughness: 0.75 })
    );
    chairSeat.position.set(0.82, 0.46, 0.2);
    chairSeat.castShadow = true;
    root.add(chairSeat);

    const chairBack = new THREE.Mesh(
      new THREE.BoxGeometry(0.48, 0.44, 0.06),
      new THREE.MeshStandardMaterial({ color: "#123061", roughness: 0.75 })
    );
    chairBack.position.set(0.82, 0.72, 0.4);
    chairBack.castShadow = true;
    root.add(chairBack);

    for (const lx of [-0.2, 0.2]) {
      for (const lz of [-0.18, 0.18]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.015, 0.46, 8), brassMat);
        leg.position.set(0.82 + lx, 0.23, 0.2 + lz);
        root.add(leg);
      }
    }

    // Desk lamp with warm emissive glow
    const lampShade = new THREE.Mesh(
      new THREE.ConeGeometry(0.11, 0.14, 16),
      new THREE.MeshStandardMaterial({ color: "#D63B2F", emissive: "#FF845C", emissiveIntensity: 0.35 })
    );
    lampShade.position.set(1.42, 1.12, -0.58);
    root.add(lampShade);
    const lampStem = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.32, 8), brassMat);
    lampStem.position.set(1.42, 0.96, -0.58);
    root.add(lampStem);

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
    const tBody = new THREE.Color();
    const tDoor = new THREE.Color();
    const tLoft = new THREE.Color();
    const tDesk = new THREE.Color();

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const alpha = 1 - Math.exp(-5.4 * dt);

      if (entryLerping) {
        camera.position.lerp(entryGoal, alpha);
        if (camera.position.distanceTo(entryGoal) < 0.04) entryLerping = false;
      }

      const s = stateRef.current;
      // Spring-damped wardrobe door rotation
      const stiffness = 68;
      const damping = 12;
      const targetLeft = s.doorsOpen ? -Math.PI * 0.56 : 0;
      const targetRight = s.doorsOpen ? Math.PI * 0.56 : 0;

      if (s.leftDoor) {
        const forceL = (targetLeft - s.leftDoor.rotation.y) * stiffness - s.velLeft * damping;
        s.velLeft += forceL * dt;
        s.leftDoor.rotation.y += s.velLeft * dt;
      }
      if (s.rightDoor) {
        const forceR = (targetRight - s.rightDoor.rotation.y) * stiffness - s.velRight * damping;
        s.velRight += forceR * dt;
        s.rightDoor.rotation.y += s.velRight * dt;
      }

      // Smooth laminate color lerp
      const p = s.targetPreset;
      if (s.bodyMat) s.bodyMat.color.lerp(tBody.set(p.bodyColor), alpha);
      if (s.doorMat) s.doorMat.color.lerp(tDoor.set(p.doorColor), alpha);
      if (s.loftMat) s.loftMat.color.lerp(tLoft.set(p.loftColor), alpha);
      if (s.deskMat) s.deskMat.color.lerp(tDesk.set(p.deskColor), alpha);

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

  useEffect(() => {
    stateRef.current.targetPreset = preset;
  }, [preset]);

  return (
    <div className="grid gap-6 lg:grid-cols-[1.45fr_1fr]">
      <div className="relative h-[380px] overflow-hidden rounded-3xl border border-[#E7E2DA] bg-[#F3EFE8] sm:h-[440px]">
        <div ref={containerRef} className="h-full w-full cursor-grab active:cursor-grabbing" />
        <div className="pointer-events-none absolute top-4 left-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#123061] shadow-sm backdrop-blur">
          Loft Wardrobe &amp; Integrated Study Unit
        </div>
        <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-[11px] font-medium text-[#5E6673] backdrop-blur">
          <RotateCw className="h-3.5 w-3.5 text-[#123061]" />
          Toggle doors to inspect interior shelves
        </div>
      </div>

      <div className="flex flex-col justify-between rounded-3xl border border-[#E7E2DA] bg-white p-6">
        <div>
          <p className="text-xs font-bold tracking-wider text-[#D63B2F] uppercase">
            Bedroom Storage Preview
          </p>
          <h3 className="mt-1 font-display text-2xl font-bold text-[#123061]">{preset.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-[#5E6673]">
            Floor-to-ceiling loft wardrobes paired with a matching work-from-home study nook and brushed brass hardware.
          </p>

          <div className="mt-5 space-y-2.5">
            {WARDROBE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPreset(p)}
                className={`flex w-full items-center justify-between rounded-2xl border p-3 text-left transition ${
                  p.id === preset.id
                    ? "border-[#123061] bg-[#123061]/5"
                    : "border-[#E7E2DA] hover:border-[#123061]/40"
                }`}
              >
                <span className="text-sm font-semibold text-[#1B2028]">{p.name}</span>
                <span className="flex items-center gap-1">
                  <span className="h-4 w-4 rounded-full border border-black/10" style={{ backgroundColor: p.doorColor }} />
                  <span className="h-4 w-4 rounded-full border border-black/10" style={{ backgroundColor: p.loftColor }} />
                </span>
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setDoorsOpen((v) => !v)}
            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl border border-[#123061] bg-[#FAF8F5] px-4 py-2.5 text-sm font-semibold text-[#123061] transition hover:bg-[#123061]/10"
          >
            {doorsOpen ? <DoorClosed className="h-4 w-4" /> : <DoorOpen className="h-4 w-4" />}
            {doorsOpen ? "Close Wardrobe Doors" : "Open Wardrobe Doors"}
          </button>
        </div>

        <button
          type="button"
          onClick={() => onSelectPresetForQuote?.(`Wardrobe & Study Unit (${preset.name})`)}
          className="mt-6 w-full rounded-xl bg-[#123061] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#0B1F40]"
        >
          Include in My Home Quote
        </button>
      </div>
    </div>
  );
}
