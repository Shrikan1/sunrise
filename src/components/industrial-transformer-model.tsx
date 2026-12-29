"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export function IndustrialTransformerModel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [webglAvailable, setWebglAvailable] = useState(true);

  useEffect(() => {
    const refCanvas = canvasRef.current;
    if (refCanvas === null) return;
    const canvas: HTMLCanvasElement = refCanvas;

    const context = canvas.getContext("webgl2", {
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    if (!context) {
      setWebglAvailable(false);
      return;
    }

    const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(6.6, 5.3, 7.4);
    camera.lookAt(0, 1.45, 0);

    scene.add(new THREE.HemisphereLight(0xf8fbf2, 0x6a786c, 2.2));

    const keyLight = new THREE.DirectionalLight(0xfff0d7, 3.3);
    keyLight.position.set(5, 8, 6);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.left = -5;
    keyLight.shadow.camera.right = 5;
    keyLight.shadow.camera.top = 6;
    keyLight.shadow.camera.bottom = -4;
    keyLight.shadow.bias = -0.0002;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xdce9ee, 1.4);
    fillLight.position.set(-5, 4, -4);
    scene.add(fillLight);

    const ground = new THREE.Mesh(
      new THREE.PlaneGeometry(24, 24),
      new THREE.ShadowMaterial({ opacity: 0.16 }),
    );
    ground.rotation.x = -Math.PI / 2;
    ground.position.y = 0.015;
    ground.receiveShadow = true;
    scene.add(ground);

    const model = new THREE.Group();
    model.rotation.y = -0.12;
    scene.add(model);

    const materials = {
      enamel: new THREE.MeshStandardMaterial({ color: 0x315747, metalness: 0.54, roughness: 0.32 }),
      enamelLight: new THREE.MeshStandardMaterial({ color: 0x4c755d, metalness: 0.48, roughness: 0.3 }),
      radiator: new THREE.MeshStandardMaterial({ color: 0x294838, metalness: 0.52, roughness: 0.36 }),
      dark: new THREE.MeshStandardMaterial({ color: 0x263832, metalness: 0.62, roughness: 0.34 }),
      steel: new THREE.MeshStandardMaterial({ color: 0xaeb8ae, metalness: 0.76, roughness: 0.24 }),
      ceramic: new THREE.MeshStandardMaterial({ color: 0xe9e5d7, metalness: 0.18, roughness: 0.26 }),
      brass: new THREE.MeshStandardMaterial({ color: 0xc3a766, metalness: 0.72, roughness: 0.24 }),
      black: new THREE.MeshStandardMaterial({ color: 0x17221e, metalness: 0.35, roughness: 0.42 }),
      label: new THREE.MeshStandardMaterial({ color: 0xe3e9dc, metalness: 0.48, roughness: 0.38 }),
    };

    function addBox(
      width: number,
      height: number,
      depth: number,
      x: number,
      y: number,
      z: number,
      material: THREE.Material,
    ) {
      const mesh = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), material);
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      model.add(mesh);
      return mesh;
    }

    function addCylinder(
      radiusTop: number,
      radiusBottom: number,
      height: number,
      x: number,
      y: number,
      z: number,
      material: THREE.Material,
      segments = 20,
    ) {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(radiusTop, radiusBottom, height, segments),
        material,
      );
      mesh.position.set(x, y, z);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      model.add(mesh);
      return mesh;
    }

    addBox(3.9, 0.16, 2.55, 0, 0.16, 0, materials.dark);
    addBox(3.48, 0.11, 0.12, 0, 0.29, 0.95, materials.steel);
    addBox(3.48, 0.11, 0.12, 0, 0.29, -0.95, materials.steel);
    addBox(3.22, 1.56, 1.56, 0, 1.05, 0, materials.enamel);
    addBox(3.34, 0.14, 1.7, 0, 1.9, 0, materials.enamelLight);
    addBox(3.06, 0.17, 1.49, 0, 0.34, 0, materials.dark);

    for (const z of [-0.94, 0.94]) {
      addBox(2.72, 0.11, 0.38, 0, 1.66, z, materials.dark);
      addBox(2.72, 0.11, 0.38, 0, 0.48, z, materials.dark);
      for (let index = 0; index < 23; index += 1) {
        const x = -1.19 + index * 0.108;
        addBox(0.065, 1.16, 0.38, x, 1.07, z, materials.radiator);
      }
    }

    for (const x of [-1.46, 1.46]) {
      for (const z of [-0.78, 0.78]) {
        const wheel = addCylinder(0.15, 0.15, 0.12, x, 0.17, z, materials.black, 24);
        wheel.rotation.x = Math.PI / 2;
        addCylinder(0.065, 0.065, 0.13, x, 0.17, z + (z > 0 ? 0.015 : -0.015), materials.steel, 16)
          .rotation.x = Math.PI / 2;
      }
    }

    const controlPanel = addBox(0.68, 0.67, 0.06, -0.95, 1.2, 0.82, materials.dark);
    controlPanel.castShadow = false;
    addBox(0.59, 0.58, 0.025, -0.95, 1.2, 0.862, materials.enamelLight);

    const gauge = addCylinder(0.115, 0.115, 0.035, -0.95, 1.42, 0.89, materials.ceramic, 32);
    gauge.rotation.x = Math.PI / 2;
    const gaugeRim = addCylinder(0.13, 0.13, 0.025, -0.95, 1.42, 0.91, materials.brass, 32);
    gaugeRim.rotation.x = Math.PI / 2;
    addBox(0.035, 0.17, 0.025, -0.95, 1.16, 0.89, materials.label);
    addBox(0.22, 0.025, 0.025, -0.95, 0.99, 0.89, materials.label);

    for (let index = 0; index < 4; index += 1) {
      addBox(0.08, 0.025, 0.025, -0.95 + (index - 1.5) * 0.13, 0.93, 0.89, materials.brass);
    }

    addBox(1.48, 0.06, 0.06, 0, 2.06, -0.45, materials.dark);
    for (const x of [-0.58, 0, 0.58]) {
      addCylinder(0.16, 0.19, 0.12, x, 2.05, -0.45, materials.dark);
      addCylinder(0.085, 0.085, 0.48, x, 2.33, -0.45, materials.steel);
      for (let ring = 0; ring < 6; ring += 1) {
        const y = 2.14 + ring * 0.075;
        addCylinder(0.15 - ring * 0.006, 0.19 - ring * 0.006, 0.045, x, y, -0.45, materials.ceramic, 24);
      }
      addCylinder(0.1, 0.12, 0.12, x, 2.61, -0.45, materials.brass);
      addCylinder(0.07, 0.07, 0.1, x, 2.72, -0.45, materials.steel);
    }

    const conservator = addCylinder(0.19, 0.19, 1.38, 0, 2.31, -0.76, materials.enamelLight, 32);
    conservator.rotation.z = Math.PI / 2;
    addCylinder(0.12, 0.12, 0.05, -0.72, 2.31, -0.76, materials.steel, 24).rotation.z = Math.PI / 2;
    addCylinder(0.12, 0.12, 0.05, 0.72, 2.31, -0.76, materials.steel, 24).rotation.z = Math.PI / 2;
    for (const x of [-0.48, 0.48]) {
      addBox(0.11, 0.24, 0.11, x, 2.13, -0.76, materials.dark);
    }

    for (const x of [-1.28, 1.28]) {
      addCylinder(0.1, 0.1, 0.1, x, 2.02, 0.42, materials.brass);
      addCylinder(0.075, 0.075, 0.26, x, 2.17, 0.42, materials.steel);
    }

    for (const x of [-1.22, 1.22]) {
      const liftingEye = new THREE.Mesh(new THREE.TorusGeometry(0.12, 0.027, 10, 24), materials.steel);
      liftingEye.position.set(x, 2.04, 0);
      liftingEye.rotation.x = Math.PI / 2;
      liftingEye.castShadow = true;
      model.add(liftingEye);
    }

    for (const x of [-1.25, 1.25]) {
      addBox(0.09, 0.44, 0.09, x, 1.35, 0.83, materials.brass);
    }

    let frame: number | null = null;
    let visible = false;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;
    let lastFrameTime = 0;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function renderFrame(time: number) {
      frame = null;
      if (!visible) return;
      if (!reduceMotion && !dragging) {
        const delta = Math.min((time - lastFrameTime) / 1000, 0.05);
        model.rotation.y += delta * 0.035;
      }
      lastFrameTime = time;
      renderer.render(scene, camera);
      if (!reduceMotion) frame = window.requestAnimationFrame(renderFrame);
    }

    function startRendering() {
      if (!visible) return;
      if (reduceMotion) {
        renderer.render(scene, camera);
        return;
      }
      if (frame === null) {
        lastFrameTime = performance.now();
        frame = window.requestAnimationFrame(renderFrame);
      }
    }

    function resize() {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (!width || !height) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      startRendering();
    }

    function onPointerDown(event: PointerEvent) {
      dragging = true;
      lastX = event.clientX;
      lastY = event.clientY;
      canvas.setPointerCapture(event.pointerId);
      canvas.style.cursor = "grabbing";
    }

    function onPointerMove(event: PointerEvent) {
      if (!dragging) return;
      model.rotation.y += (event.clientX - lastX) * 0.008;
      model.rotation.x = THREE.MathUtils.clamp(
        model.rotation.x + (event.clientY - lastY) * 0.004,
        -0.18,
        0.18,
      );
      lastX = event.clientX;
      lastY = event.clientY;
      startRendering();
    }

    function onPointerUp() {
      dragging = false;
      canvas.style.cursor = "grab";
      startRendering();
    }

    const visibilityObserver = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        startRendering();
      } else if (frame !== null) {
        window.cancelAnimationFrame(frame);
        frame = null;
      }
    }, { threshold: 0.05 });
    visibilityObserver.observe(canvas);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointercancel", onPointerUp);
    canvas.style.cursor = "grab";
    resize();

    return () => {
      visibilityObserver.disconnect();
      resizeObserver.disconnect();
      if (frame !== null) window.cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointercancel", onPointerUp);
      scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh)) return;
        object.geometry.dispose();
        const meshMaterials = Array.isArray(object.material) ? object.material : [object.material];
        meshMaterials.forEach((material) => material.dispose());
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div className={`industrial-model${webglAvailable ? "" : " is-unavailable"}`} role="img" aria-label="Interactive 3D model of an industrial power transformer">
      <canvas ref={canvasRef} aria-hidden="true" />
      {!webglAvailable && <span className="industrial-model-fallback">3D preview unavailable in this browser.</span>}
    </div>
  );
}
