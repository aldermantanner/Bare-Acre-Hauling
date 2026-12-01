import { useEffect, useRef } from 'react';
import type { Material, Mesh } from 'three';
import type { Placement } from './loadItems';

type TrailerCanvasProps = {
  placements: Placement[];
  onReady: () => void;
};

/**
 * Lazy 3D view of the 7×14 dump trailer. The parent only mounts this on a
 * wide screen, after the section is near the viewport.
 */
export function TrailerCanvas({ placements, onReady }: TrailerCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const placementsRef = useRef(placements);
  const onReadyRef = useRef(onReady);
  placementsRef.current = placements;
  onReadyRef.current = onReady;
  const kickRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    kickRef.current?.();
  }, [placements]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;
    let dead = false;
    let raf = 0;
    const disposers: Array<() => void> = [];

    (async () => {
      const THREE = await import('three');
      if (dead || !hostRef.current) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
      camera.position.set(16, 11, 11);

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      disposers.push(() => {
        renderer.dispose();
        renderer.domElement.remove();
      });

      scene.add(new THREE.HemisphereLight(0xf5f1e8, 0x2c4a35, 1.15));
      const sun = new THREE.DirectionalLight(0xfff4e5, 1.35);
      sun.position.set(8, 14, 6);
      scene.add(sun);

      const trailer = new THREE.Group();
      scene.add(trailer);
      const steel = new THREE.MeshStandardMaterial({ color: 0x3c443f, roughness: 0.72, metalness: 0.18 });
      const floorMat = new THREE.MeshStandardMaterial({ color: 0x5a625c, roughness: 0.9, metalness: 0.05 });
      disposers.push(() => {
        steel.dispose();
        floorMat.dispose();
      });

      const addBox = (w: number, h: number, d: number, x: number, y: number, z: number, material: Material) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
        mesh.position.set(x, y, z);
        trailer.add(mesh);
        disposers.push(() => mesh.geometry.dispose());
      };

      addBox(14, 0.16, 7, 0, 0.08, 0, floorMat);
      addBox(14, 4, 0.16, 0, 2.08, -3.42, steel);
      addBox(14, 4, 0.16, 0, 2.08, 3.42, steel);
      addBox(0.16, 4, 7, -6.92, 2.08, 0, steel);
      const stripe = new THREE.MeshStandardMaterial({ color: 0x1f3d2b, roughness: 0.6 });
      disposers.push(() => stripe.dispose());
      addBox(0.14, 3.2, 6.5, 6.9, 1.7, 0, steel);
      addBox(14, 0.12, 0.35, 0, 3.2, -3.42, stripe);

      const axleGeo = new THREE.CylinderGeometry(0.42, 0.42, 0.35, 16);
      const tire = new THREE.MeshStandardMaterial({ color: 0x1c211e, roughness: 0.9 });
      disposers.push(() => {
        axleGeo.dispose();
        tire.dispose();
      });
      for (const x of [2.2, 3.6]) {
        for (const z of [-3.7, 3.7]) {
          const wheel = new THREE.Mesh(axleGeo, tire);
          wheel.rotation.x = Math.PI / 2;
          wheel.position.set(x, 0.42, z);
          trailer.add(wheel);
        }
      }

      camera.lookAt(0, 1.4, 0);

      const boxGeo = new THREE.BoxGeometry(1, 1, 1);
      disposers.push(() => boxGeo.dispose());
      const meshes = new Map<string, Mesh>();
      const targets = new Map<string, number>();
      const materials: Material[] = [];
      disposers.push(() => {
        materials.forEach((material) => material.dispose());
      });

      const sync = () => {
        const list = placementsRef.current;
        const ids = new Set(list.map((item) => item.id));
        for (const [id, mesh] of meshes) {
          if (ids.has(id)) continue;
          trailer.remove(mesh);
          const material = mesh.material;
          if (material instanceof Object && 'dispose' in material && typeof material.dispose === 'function') material.dispose();
          meshes.delete(id);
          targets.delete(id);
        }
        for (const item of list) {
          let mesh = meshes.get(item.id);
          const targetY = item.y + item.h / 2;
          if (!mesh) {
            const material = new THREE.MeshStandardMaterial({ color: item.color, roughness: 0.82 });
            materials.push(material);
            mesh = new THREE.Mesh(boxGeo, material);
            mesh.position.y = targetY + 2.4;
            trailer.add(mesh);
            meshes.set(item.id, mesh);
          }
          mesh.scale.set(item.d, item.h, item.w);
          mesh.position.x = item.z + item.d / 2 - 6.8;
          mesh.position.z = item.x + item.w / 2 - 3.35;
          targets.set(item.id, targetY);
        }
      };

      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let running = false;
      const frame = () => {
        running = true;
        sync();
        let moving = false;
        for (const [id, mesh] of meshes) {
          const target = targets.get(id) ?? mesh.position.y;
          if (reduce) {
            mesh.position.y = target;
            continue;
          }
          const delta = target - mesh.position.y;
          if (Math.abs(delta) > 0.03) {
            mesh.position.y += delta * 0.2;
            moving = true;
          } else {
            mesh.position.y = target;
          }
        }
        renderer.render(scene, camera);
        if (moving) {
          raf = requestAnimationFrame(frame);
        } else {
          running = false;
        }
      };

      const kick = () => {
        if (!running) frame();
      };
      kickRef.current = kick;

      const resize = () => {
        const width = host.clientWidth || 640;
        const height = host.clientHeight || 420;
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
        renderer.setSize(width, height, false);
        renderer.render(scene, camera);
      };
      const observer = new ResizeObserver(resize);
      observer.observe(host);
      disposers.push(() => observer.disconnect());
      resize();
      kick();
      onReadyRef.current();
    })().catch(() => {
      /* Keep the flat trailer if WebGL fails. */
    });

    return () => {
      dead = true;
      cancelAnimationFrame(raf);
      kickRef.current = null;
      disposers.forEach((dispose) => dispose());
    };
  }, []);

  return <div ref={hostRef} className="absolute inset-0" aria-hidden="true" />;
}
