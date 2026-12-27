"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { HERO_CONTENT } from "@/lib/content";
import { ActionLink } from "./ActionLink";

export function ArchHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    let rafId = 0;
    let cleanupFns: Array<() => void> = [];

    (async () => {
      const THREE = await import("three");
      if (cancelled) return;

      const stage = stageRef.current;
      const hero = heroRef.current;
      const cap = capRef.current;
      if (!stage || !hero || !cap) return;

      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        stage.classList.add("no3d");
        return;
      }

      const geometries: Array<{ dispose: () => void }> = [];
      const materials: Array<{ dispose: () => void }> = [];

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      stage.prepend(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      const group = new THREE.Group();
      scene.add(group);

      const makeMat = (color: number) => {
        const m = new THREE.MeshStandardMaterial({
          color,
          roughness: 0.3,
          metalness: 0.35,
          emissive: color,
          emissiveIntensity: 0.18,
        });
        materials.push(m);
        return m;
      };

      const cream = makeMat(0xf4ebdc);
      const lav = makeMat(0xbba8d8);

      scene.add(new THREE.AmbientLight(0xffffff, 0.55));
      const keyLight = new THREE.DirectionalLight(0xffffff, 0.8);
      keyLight.position.set(3, 4, 6);
      scene.add(keyLight);
      const glow = new THREE.PointLight(0x9d7bff, 1.5, 14);
      scene.add(glow);

      const addMesh = (
        geo: InstanceType<typeof THREE.BufferGeometry>,
        mat: InstanceType<typeof THREE.Material>,
        x = 0,
        y = 0,
        z = 0,
        parent: InstanceType<typeof THREE.Object3D> = group
      ) => {
        geometries.push(geo);
        const mesh = new THREE.Mesh(geo, mat);
        mesh.position.set(x, y, z);
        parent.add(mesh);
        return mesh;
      };

      const createArch = (
        r: number,
        t: number,
        mat: InstanceType<typeof THREE.Material>,
        z: number
      ) => {
        const pts: InstanceType<typeof THREE.Vector3>[] = [];
        for (let y = -2.5; y < 0; y += 0.25) {
          pts.push(new THREE.Vector3(-r, y, z));
        }
        for (let i = 0; i <= 40; i++) {
          const a = Math.PI * (1 - i / 40);
          pts.push(new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), z));
        }
        for (let y = -0.25; y >= -2.5; y -= 0.25) {
          pts.push(new THREE.Vector3(r, y, z));
        }
        addMesh(
          new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 200, t, 16),
          mat
        );
        [-r, r].forEach((x) => {
          addMesh(new THREE.SphereGeometry(t, 16, 12), mat, x, -2.5, z);
        });
      };

      createArch(1.85, 0.12, cream, 0);
      createArch(1.5, 0.065, lav, 0);
      for (let i = 1; i < 7; i++) {
        createArch(1.85 + i * 0.04, 0.018, lav, -i * 0.8);
      }

      const bars = [-0.27, 0.27].map((x) => {
        const b = new THREE.Group();
        b.position.x = x;
        group.add(b);
        addMesh(
          new THREE.CylinderGeometry(0.09, 0.09, 1.6, 24),
          cream,
          0,
          -0.75,
          0,
          b
        );
        [0.05, -1.55].forEach((y) => {
          addMesh(new THREE.SphereGeometry(0.09, 16, 12), cream, 0, y, 0, b);
        });
        return b;
      });

      const star = addMesh(new THREE.OctahedronGeometry(0.22), lav, 0, 2.55);
      star.scale.set(0.7, 1.3, 0.7);

      const n = 700;
      const v = new Float32Array(n * 3);
      for (let i = 0; i < v.length; i++) {
        v[i] = (Math.random() - 0.5) * (i % 3 === 2 ? 30 : 22);
      }
      const skyGeo = new THREE.BufferGeometry();
      skyGeo.setAttribute("position", new THREE.BufferAttribute(v, 3));
      geometries.push(skyGeo);
      const skyMat = new THREE.PointsMaterial({ color: 0xd8ccf0, size: 0.045 });
      materials.push(skyMat);
      const sky = new THREE.Points(skyGeo, skyMat);
      scene.add(sky);

      let W = 0;
      let H = 0;
      let mx = 0;
      let my = 0;
      let p = 0;

      const handleResize = () => {
        W = stage.clientWidth;
        H = stage.clientHeight;
        renderer.setSize(W, H, false);
        camera.aspect = W / H || 1;
        camera.updateProjectionMatrix();
      };

      const handlePointerMove = (e: PointerEvent) => {
        mx = e.clientX / window.innerWidth - 0.5;
        my = e.clientY / window.innerHeight - 0.5;
      };

      handleResize();
      window.addEventListener("resize", handleResize);
      window.addEventListener("pointermove", handlePointerMove);

      const draw = (t: number) => {
        if (cancelled) return;
        const box = hero.getBoundingClientRect();
        if (box.bottom > 0) {
          const goal = calm
            ? 0
            : Math.min(1, Math.max(0, -box.top / (box.height - H || 1)));
          p += (goal - p) * 0.1;
          const e = p * p * (3 - 2 * p);
          const far = Math.max(10, 6 / camera.aspect);
          const s = calm ? 0 : t / 1000;

          camera.position.set(0, -0.5 - 0.1 * e, far - (far + 2) * e);
          group.rotation.y = (Math.sin(s * 0.6) * 0.3 + mx * 0.8) * (1 - e);
          group.rotation.x = my * 0.3 * (1 - e);
          bars.forEach((b, i) => {
            b.position.x = (i ? 1 : -1) * (0.27 + e * 0.85);
          });
          star.rotation.y = s * 1.5;
          star.position.y = 2.55 + Math.sin(s * 2) * 0.08;
          sky.rotation.z = s * 0.015;
          glow.position.set(Math.sin(s) * 2, 0, 1.5);
          cap.style.opacity = String(1 - p * 3);
          renderer.domElement.style.opacity = String(Math.min(1, (1 - p) * 6));
          renderer.render(scene, camera);
        }
        rafId = window.requestAnimationFrame(draw);
      };

      rafId = window.requestAnimationFrame(draw);

      cleanupFns = [
        () => window.cancelAnimationFrame(rafId),
        () => window.removeEventListener("resize", handleResize),
        () => window.removeEventListener("pointermove", handlePointerMove),
        () => {
          geometries.forEach((g) => g.dispose());
          materials.forEach((m) => m.dispose());
          renderer.dispose();
          if (renderer.domElement.parentNode === stage) {
            stage.removeChild(renderer.domElement);
          }
        },
      ];
    })();

    return () => {
      cancelled = true;
      cleanupFns.forEach((fn) => fn());
    };
  }, []);

  return (
    <>
      <div id="hero" ref={heroRef}>
        <div className="stage" id="stage" ref={stageRef}>
          <Image
            className="logo"
            src={HERO_CONTENT.logoSrc}
            alt={HERO_CONTENT.logoAlt}
            width={115}
            height={115}
            priority
          />
          <div className="cap" id="cap" ref={capRef}>
            {HERO_CONTENT.captionTitle}
            <span className="tag">
              {HERO_CONTENT.taglineLine1}
              <br />
              {HERO_CONTENT.taglineLine2}
            </span>
            <small>{HERO_CONTENT.scrollCue}</small>
          </div>
        </div>
      </div>

      <header className="w">
        <h1>{HERO_CONTENT.heading}</h1>
        <p style={{ marginTop: "1.5rem" }}>{HERO_CONTENT.description}</p>
        <ActionLink formKey={HERO_CONTENT.primaryCta.form} className="btn">
          {HERO_CONTENT.primaryCta.label}
        </ActionLink>
        <ActionLink formKey={HERO_CONTENT.secondaryCta.form} className="btn alt">
          {HERO_CONTENT.secondaryCta.label}
        </ActionLink>
      </header>
    </>
  );
}
