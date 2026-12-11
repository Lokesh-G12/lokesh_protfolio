import { useEffect, useRef } from "react";
import * as THREE from "three";

// One 3D object (core + rings) that stays behind every section, follows the mouse and drifts as you scroll.
export default function Background3D() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    let renderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch { return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
    cam.position.z = 9;
    const group = new THREE.Group();
    scene.add(group);
    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.7, 1), new THREE.MeshBasicMaterial({ color: 0x8b6fe0, wireframe: true, transparent: true, opacity: 0.32 }));
    const gem = new THREE.Mesh(new THREE.IcosahedronGeometry(0.8, 0), new THREE.MeshBasicMaterial({ color: 0xb9a3f5, transparent: true, opacity: 0.55 }));
    group.add(core, gem);
    const rings = [2.6, 3.3, 4.0].map((r, i) => {
      const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 120), new THREE.MeshBasicMaterial({ color: i === 1 ? 0xf2a900 : 0x8b6fe0, transparent: true, opacity: 0.4 }));
      m.rotation.set(i * 1.0, i * 0.6, 0);
      group.add(m);
      return m;
    });
    const pos = new Float32Array(1000 * 3);
    for (let i = 0; i < pos.length; i++) pos[i] = (Math.random() - 0.5) * 32;
    const pg = new THREE.BufferGeometry();
    pg.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    const stars = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xb9a3f5, size: 0.04, transparent: true, opacity: 0.5 }));
    scene.add(stars);

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => { mouse.x = (e.clientX / innerWidth - 0.5) * 2; mouse.y = (e.clientY / innerHeight - 0.5) * 2; };
    const resize = () => { renderer.setSize(innerWidth, innerHeight, false); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix(); };
    addEventListener("pointermove", onMove); addEventListener("resize", resize); resize();

    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0, t = 0;
    const frame = () => {
      t += 0.008;
      const h = document.documentElement;
      const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
      const wide = innerWidth > 900;
      group.position.x = (wide ? Math.cos(p * Math.PI * 3) * 3.4 : 0) - mouse.x * 0.3;
      group.position.y = 0.3 - p * 1.2 - mouse.y * 0.3;
      group.scale.setScalar(wide ? 1 : 0.75);
      group.rotation.y = t * 0.5 + p * 6 + mouse.x * 0.4;
      group.rotation.x = mouse.y * 0.3;
      gem.rotation.x = t * 1.5; gem.rotation.z = t;
      rings.forEach((r, i) => { r.rotation.z = t * (0.5 + i * 0.3); });
      stars.rotation.y = t * 0.04 + p * 1.2;
      renderer.render(scene, cam);
      if (!still) raf = requestAnimationFrame(frame);
    };
    frame();
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", onMove); removeEventListener("resize", resize); renderer.dispose(); };
  }, []);
  return <canvas ref={ref} className="bg3d" aria-hidden="true" />;
}
