import { useEffect, useRef } from 'react';
import type { Material, Mesh, Vector3 } from 'three';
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

      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.setClearColor(0x000000, 0);
      host.appendChild(renderer.domElement);
      disposers.push(() => {
        renderer.dispose();
        renderer.domElement.remove();
      });

      scene.add(new THREE.HemisphereLight(0xf7f1e4, 0x1f3d2b, 0.85));
      const sun = new THREE.DirectionalLight(0xfff6ea, 1.55);
      sun.position.set(6, 14, 8);
      scene.add(sun);
      const fill = new THREE.DirectionalLight(0xc9d7c4, 0.35);
      fill.position.set(-8, 6, -6);
      scene.add(fill);

      const trailer = new THREE.Group();
      scene.add(trailer);
      const shared: Material[] = [];
      const mat = (color: number, roughness: number, metalness = 0) => {
        const material = new THREE.MeshStandardMaterial({ color, roughness, metalness });
        shared.push(material);
        return material;
      };
      const forest = mat(0x1f3d2b, 0.62, 0.08);
      const forestDeep = mat(0x163024, 0.7, 0.05);
      const floorMat = mat(0x4e5852, 0.55, 0.28);
      const rail = mat(0xcfc6b4, 0.45, 0.2);
      const chassis = mat(0x1a1e1c, 0.55, 0.35);
      const tireMat = mat(0x17191a, 0.92);
      const rimMat = mat(0xd9d3c6, 0.35, 0.45);
      const tongueMat = mat(0x2a312c, 0.5, 0.3);
      disposers.push(() => shared.forEach((material) => material.dispose()));

      const addBox = (w: number, h: number, d: number, x: number, y: number, z: number, material: Material) => {
        const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), material);
        mesh.position.set(x, y, z);
        trailer.add(mesh);
        disposers.push(() => mesh.geometry.dispose());
        return mesh;
      };

      const shadow = new THREE.Mesh(
        new THREE.CircleGeometry(8.2, 40),
        new THREE.MeshBasicMaterial({ color: 0x1a211c, transparent: true, opacity: 0.16 }),
      );
      shadow.rotation.x = -Math.PI / 2;
      shadow.position.set(0.4, -0.72, 0);
      trailer.add(shadow);
      disposers.push(() => {
        shadow.geometry.dispose();
        (shadow.material as Material).dispose();
      });

      addBox(13.2, 0.14, 6.35, 0.1, 0.22, 0, floorMat);
      addBox(13.6, 0.16, 0.18, 0, -0.05, 1.15, chassis);
      addBox(13.6, 0.16, 0.18, 0, -0.05, -1.15, chassis);
      for (const x of [-4, 0, 4]) addBox(0.16, 0.16, 2.5, x, -0.05, 0, chassis);

      const boardYs = [0.72, 1.52, 2.32, 3.12];
      for (const side of [-1, 1]) {
        for (const y of boardYs) {
          addBox(13.15, 0.62, 0.16, 0.05, y, side * 3.28, forest);
        }
        addBox(13.3, 0.1, 0.28, 0.05, 3.58, side * 3.28, rail);
        for (const x of [-6.2, -3.1, 0, 3.1, 6.2]) {
          addBox(0.14, 3.35, 0.2, x, 2.05, side * 3.22, forestDeep);
        }
        addBox(2.6, 0.12, 0.7, 3.3, 0.95, side * 3.55, forestDeep);
      }
      for (const y of boardYs) addBox(0.16, 0.62, 6.2, -6.62, y, 0, forest);
      addBox(0.18, 0.1, 6.35, -6.62, 3.58, 0, rail);

      const gate = new THREE.Group();
      for (const y of [0.35, 1.15, 1.95]) {
        const board = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 6.15), forest);
        board.position.set(0, y, 0);
        gate.add(board);
        disposers.push(() => board.geometry.dispose());
      }
      gate.position.set(6.72, 0.55, 0);
      gate.rotation.z = -0.42;
      trailer.add(gate);

      const tongue = new THREE.Group();
      const beamA = new THREE.Mesh(new THREE.BoxGeometry(4.4, 0.12, 0.16), tongueMat);
      beamA.position.set(-9.1, 0.02, 0.42);
      beamA.rotation.y = 0.18;
      const beamB = beamA.clone();
      beamB.position.z = -0.42;
      beamB.rotation.y = -0.18;
      tongue.add(beamA, beamB);
      const hitch = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.28, 16), rimMat);
      hitch.rotation.z = Math.PI / 2;
      hitch.position.set(-11.25, 0.02, 0);
      tongue.add(hitch);
      trailer.add(tongue);
      disposers.push(() => {
        beamA.geometry.dispose();
        hitch.geometry.dispose();
      });

      const tireGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.36, 20);
      const rimGeo = new THREE.CylinderGeometry(0.3, 0.3, 0.38, 16);
      disposers.push(() => {
        tireGeo.dispose();
        rimGeo.dispose();
      });
      for (const x of [2.15, 3.85]) {
        for (const z of [-3.72, 3.72]) {
          const wheel = new THREE.Mesh(tireGeo, tireMat);
          const rim = new THREE.Mesh(rimGeo, rimMat);
          wheel.rotation.x = Math.PI / 2;
          rim.rotation.x = Math.PI / 2;
          wheel.position.set(x, 0.02, z);
          rim.position.set(x, 0.02, z);
          trailer.add(wheel, rim);
        }
      }

      // Same 3/4 view as the previous fixed camera (position 12.5, 8.2, 11.5 looking at -0.4, 1.5, 0).
      const viewDirection = new THREE.Vector3(12.9, 6.7, 11.5).normalize();
      const cameraX = new THREE.Vector3().crossVectors(new THREE.Vector3(0, 1, 0), viewDirection).normalize();
      const cameraY = new THREE.Vector3().crossVectors(viewDirection, cameraX).normalize();
      trailer.updateWorldMatrix(true, true);
      const fitBox = new THREE.Box3().setFromObject(trailer);
      // Sides are 4 ft off the bed (y = 0.3). Keep about 1.25 ft above them so a stack stays in frame.
      const bedY = 0.3;
      fitBox.max.y = Math.max(fitBox.max.y, bedY + 4 + 1.25);
      const fitCenter = fitBox.getCenter(new THREE.Vector3());
      const fitCorners: Vector3[] = [];
      for (const x of [fitBox.min.x, fitBox.max.x]) {
        for (const y of [fitBox.min.y, fitBox.max.y]) {
          for (const z of [fitBox.min.z, fitBox.max.z]) fitCorners.push(new THREE.Vector3(x, y, z));
        }
      }
      const cornerOffset = new THREE.Vector3();

      const frameCamera = (width: number, height: number) => {
        const aspect = width / Math.max(height, 1);
        camera.aspect = aspect;
        const margin = 0.06;
        const tanY = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) * (1 - margin);
        const tanX = tanY * aspect;
        let distance = 0.1;
        let nearest = Infinity;
        for (const corner of fitCorners) {
          cornerOffset.subVectors(corner, fitCenter);
          const lx = cornerOffset.dot(cameraX);
          const ly = cornerOffset.dot(cameraY);
          const lz = cornerOffset.dot(viewDirection);
          if (lz < nearest) nearest = lz;
          distance = Math.max(distance, lz + Math.abs(lx) / tanX, lz + Math.abs(ly) / tanY);
        }
        camera.position.copy(fitCenter).addScaledVector(viewDirection, distance);
        camera.lookAt(fitCenter);
        const farDepth = distance - nearest;
        if (farDepth + 2 > camera.far) camera.far = farDepth + 5;
        camera.updateProjectionMatrix();
      };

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
          const targetY = 0.3 + item.y + item.h / 2;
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
        frameCamera(width, height);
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
