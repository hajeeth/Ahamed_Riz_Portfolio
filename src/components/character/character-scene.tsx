"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three-stdlib";
import { DRACOLoader } from "three-stdlib";

export default function CharacterScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 400;
    const height = container.clientHeight || 500;
    const aspect = width / height;

    const isMobile =
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
      (window.innerWidth <= 1024 && "ontouchstart" in window);

    // 1. Scene
    const scene = new THREE.Scene();

    // 2. Camera
    const camera = new THREE.PerspectiveCamera(30, aspect, 0.1, 100);
    camera.position.set(0, 0.15, isMobile ? 4.2 : 4.6);
    camera.lookAt(0, 0.25, 0);

    // 3. Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: isMobile ? "default" : "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // 4. Lighting
    const dirLight = new THREE.DirectionalLight(0xffffff, 1.4);
    dirLight.position.set(1.5, 3.5, 4.5);
    scene.add(dirLight);

    const ambLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 1.0, 15);
    cyanLight.position.set(-2, -1, 3);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 0.8, 15);
    purpleLight.position.set(3, 2.5, 3);
    scene.add(purpleLight);

    // 5. Load Character
    const characterGroup = new THREE.Group();
    scene.add(characterGroup);

    const dracoLoader = new DRACOLoader();
    dracoLoader.setDecoderPath("/draco/");

    const gltfLoader = new GLTFLoader();
    gltfLoader.setDRACOLoader(dracoLoader);

    let model: THREE.Group | null = null;
    let headGroup: THREE.Object3D = characterGroup;
    let torso: THREE.Object3D = characterGroup;

    gltfLoader.load(
      "/models/avatar.glb",
      (gltf) => {
        model = gltf.scene;
        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = !isMobile;
            mesh.receiveShadow = !isMobile;
          }
          if (child.name.toLowerCase().includes("head")) {
            headGroup = child;
          }
          if (child.name.toLowerCase().includes("spine") || child.name.toLowerCase().includes("torso")) {
            torso = child;
          }
        });

        model.scale.setScalar(1.55);
        model.position.set(0, -0.9, 0);
        characterGroup.add(model);
        setIsLoading(false);
        dracoLoader.dispose();
      },
      undefined,
      (err) => {
        console.warn("Character avatar model fallback:", err);
        setIsLoading(false);
        dracoLoader.dispose();
      }
    );

    // 6. Mouse Tracking & Smooth Lerp
    const mouse = { x: 0, y: 0 };
    const smoothMouse = { x: 0, y: 0 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // 7. Animation Loop
    let animId: number;
    let clock = new THREE.Clock();

    let blinkTimer = 0;
    let nextBlink = 3.0;

    const animate = () => {
      animId = requestAnimationFrame(animate);

      const time = clock.getElapsedTime();

      // Smooth mouse lerp
      smoothMouse.x = THREE.MathUtils.lerp(smoothMouse.x, mouse.x, 0.06);
      smoothMouse.y = THREE.MathUtils.lerp(smoothMouse.y, mouse.y, 0.06);

      // Head / upper body rotation toward cursor
      if (headGroup) {
        headGroup.rotation.y = THREE.MathUtils.lerp(
          headGroup.rotation.y,
          smoothMouse.x * 0.35,
          0.05
        );
        headGroup.rotation.x = THREE.MathUtils.lerp(
          headGroup.rotation.x,
          -smoothMouse.y * 0.25,
          0.05
        );
      }

      // Breathing and slight head bob
      characterGroup.position.y = Math.sin(time * 1.5) * 0.015;
      characterGroup.rotation.z = Math.sin(time * 0.8) * 0.005;

      renderer.render(scene, camera);
    };

    animate();

    // 8. Resize Handler
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      if (newW === 0 || newH === 0) return;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      dracoLoader.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[450px] sm:h-[500px] md:h-[580px] lg:h-[620px] flex items-center justify-center">
      {/* Ambient background glow ring */}
      <div className="absolute w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-tr from-cyan-500/20 via-primary/20 to-purple-500/20 blur-3xl -z-10 pointer-events-none" />

      {/* Thinking / Interactive indicator */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-10 pointer-events-none">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-background/80 border border-primary/20 backdrop-blur-md shadow-lg text-xs text-muted-foreground font-mono">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>Interactive 3D Avatar (Move Cursor)</span>
        </div>
      </div>

      {isLoading && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-mono text-muted-foreground">Loading 3D Character...</p>
        </div>
      )}

      {/* 3D WebGL Canvas Container */}
      <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />
    </div>
  );
}
