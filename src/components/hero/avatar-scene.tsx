"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import { AnimationMixer, Group, MathUtils, Mesh, type Material } from "three";
import { GLTFLoader, type GLTF } from "three/addons/loaders/GLTFLoader.js";

type AvatarSceneProps = {
  active: boolean;
  interactive: boolean;
  onReady: () => void;
  onFailure: () => void;
};

function disposeModel(model: Group) {
  const geometries = new Set();
  const materials = new Set<Material>();
  model.traverse((node) => {
    if (!(node instanceof Mesh)) return;
    if (!geometries.has(node.geometry)) { node.geometry.dispose(); geometries.add(node.geometry); }
    for (const material of Array.isArray(node.material) ? node.material : [node.material]) materials.add(material);
  });
  materials.forEach((material) => material.dispose());
}

function AvatarModel({ active, interactive, onReady, onFailure }: AvatarSceneProps) {
  const [gltf, setGltf] = useState<GLTF | null>(null);
  const root = useRef<Group>(null);
  const mixer = useRef<AnimationMixer | null>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const firstFrame = useRef(false);
  const readyNotification = useRef<number | null>(null);
  const { invalidate, gl } = useThree();

  useEffect(() => {
    const controller = new AbortController();
    let disposed = false;
    let ownedScene: Group | null = null;
    const load = async () => {
      try {
        const response = await fetch("/models/rahul-avatar.glb", { signal: controller.signal });
        if (!response.ok) throw new Error("Model unavailable");
        const data = await response.arrayBuffer();
        if (disposed) return;
        const loaded = await new GLTFLoader().parseAsync(data, "/models/");
        if (disposed) { disposeModel(loaded.scene); return; }
        ownedScene = loaded.scene;
        const animation = loaded.animations.find((clip) => clip.name === "Idle");
        if (animation) {
          mixer.current = new AnimationMixer(loaded.scene);
          mixer.current.clipAction(animation).play();
          mixer.current.setTime(0);
        }
        setGltf(loaded);
        invalidate();
      } catch (error) {
        if (!disposed && !(error instanceof DOMException && error.name === "AbortError")) onFailure();
      }
    };
    void load();
    return () => {
      disposed = true;
      controller.abort();
      if (readyNotification.current !== null) cancelAnimationFrame(readyNotification.current);
      mixer.current?.stopAllAction();
      if (ownedScene) {
        mixer.current?.uncacheRoot(ownedScene);
        disposeModel(ownedScene);
      }
      mixer.current = null;
    };
  }, [invalidate, onFailure]);

  useEffect(() => {
    const canvas = gl.domElement;
    const onLost = (event: Event) => { event.preventDefault(); onFailure(); };
    canvas.addEventListener("webglcontextlost", onLost);
    return () => canvas.removeEventListener("webglcontextlost", onLost);
  }, [gl, onFailure]);

  useEffect(() => {
    if (!interactive) { pointer.current = { x: 0, y: 0 }; return; }
    const stage = gl.domElement.closest(".hero-visual__stage");
    if (!stage) return;
    const move = (event: Event) => {
      const e = event as PointerEvent;
      const bounds = stage.getBoundingClientRect();
      pointer.current = {
        x: MathUtils.clamp(((e.clientX - bounds.left) / bounds.width - 0.5) * 2, -1, 1),
        y: MathUtils.clamp(((e.clientY - bounds.top) / bounds.height - 0.5) * 2, -1, 1),
      };
    };
    const leave = () => { pointer.current = { x: 0, y: 0 }; };
    stage.addEventListener("pointermove", move);
    stage.addEventListener("pointerleave", leave);
    return () => {
      stage.removeEventListener("pointermove", move);
      stage.removeEventListener("pointerleave", leave);
    };
  }, [gl, interactive]);

  useEffect(() => { invalidate(); }, [active, invalidate]);

  useFrame((_, delta) => {
    if (!gltf) return;
    if (!firstFrame.current) {
      firstFrame.current = true;
      // Reveal only after a frame containing geometry has been submitted.
      readyNotification.current = requestAnimationFrame(() => {
        readyNotification.current = null;
        onReady();
      });
    }
    if (!active) return;
    const dt = Math.min(delta, 0.05);
    mixer.current?.update(dt);
    if (root.current) {
      root.current.rotation.y = MathUtils.damp(root.current.rotation.y, -0.06 + pointer.current.x * 0.07, 3.5, dt);
      root.current.rotation.x = MathUtils.damp(root.current.rotation.x, pointer.current.y * 0.035, 3.5, dt);
    }
  });

  return gltf ? <group ref={root} position={[0, -1.367, 0]} rotation={[0, -0.06, 0]}>
    <primitive object={gltf.scene} dispose={null} />
  </group> : null;
}

export default function AvatarScene(props: AvatarSceneProps) {
  return <Canvas
    camera={{ position: [0, 0.07, 5.5], fov: 32, near: 0.1, far: 20 }}
    dpr={[1, 1.5]}
    frameloop={props.active ? "always" : "demand"}
    gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
    fallback={null}
    onCreated={({ gl }) => { gl.setClearColor(0x000000, 0); gl.toneMappingExposure = 1.1; }}
    style={{ pointerEvents: "none" }}
  >
    <hemisphereLight args={["#eff4ff", "#8e9bab", 2]} />
    <directionalLight color="#fff3e3" position={[-3, 4, 5]} intensity={3} />
    <directionalLight color="#c4dafa" position={[3, 1.5, 3]} intensity={1.5} />
    <directionalLight color="#e0e8f4" position={[1, 3, -3]} intensity={2} />
    <AvatarModel {...props} />
  </Canvas>;
}
