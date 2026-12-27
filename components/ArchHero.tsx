"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { HERO_CONTENT } from "@/lib/content";
import { ActionLink } from "./ActionLink";

const CREAM = 0xf2deb8;
const LAVENDER = 0xa98cdb;
const INTRO_SECONDS = 2.4;
const BG = 0x0b1024;
const DEPTH_ARCHES = 14;

const REVEAL =
  "transition duration-700 ease-out group-data-[reveal=pending]:translate-y-8 group-data-[reveal=pending]:opacity-0 motion-reduce:!translate-y-0 motion-reduce:!opacity-100 motion-reduce:transition-none";

const BTN =
  "inline-flex min-h-12 items-center justify-center rounded-full border px-7 font-medium transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#9d7bff]/25 active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bba8d8] motion-reduce:transition-none";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const easeOut = (n: number) => 1 - Math.pow(1 - n, 3);
const smooth = (n: number) => n * n * (3 - 2 * n);

export function ArchHero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const capRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLElement>(null);

  // Heading, copy and buttons rise in one after another when scrolled into view.
  useEffect(() => {
    const el = introRef.current;
    if (!el) return;
    el.dataset.reveal = "pending";
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.dataset.reveal = "shown";
        io.disconnect();
      },
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;
    let cleanup: (() => void) | undefined;

    (async () => {
      const [THREE, { RoomEnvironment }] = await Promise.all([
        import("three"),
        import("three/examples/jsm/environments/RoomEnvironment.js"),
      ]);
      const stage = stageRef.current;
      const hero = heroRef.current;
      const cap = capRef.current;
      if (cancelled || !stage || !hero || !cap) return;

      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      } catch {
        stage.classList.add("no3d");
        return;
      }

      renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 768 ? 1.5 : 2));
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.1;
      renderer.domElement.setAttribute("aria-hidden", "true");
      stage.prepend(renderer.domElement);

      const disposables: Array<{ dispose: () => void }> = [];
      const track = <T extends { dispose: () => void }>(item: T) => {
        disposables.push(item);
        return item;
      };

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      const group = new THREE.Group();
      scene.add(group);
      // Fog fades the far arches into the background, which sells the depth.
      const fog = new THREE.Fog(BG, 10, 24);
      scene.fog = fog;

      // Studio reflections make the arches read as polished metal, not flat plastic.
      const pmrem = new THREE.PMREMGenerator(renderer);
      const room = new RoomEnvironment();
      scene.environment = track(pmrem.fromScene(room, 0.04)).texture;
      pmrem.dispose();

      const makeMat = (color: number) =>
        track(
          new THREE.MeshStandardMaterial({
            color,
            roughness: 0.32,
            metalness: 0.6,
            emissive: color,
            emissiveIntensity: 0.12,
            envMapIntensity: 0.4,
          })
        );
      const cream = makeMat(CREAM);
      const lav = makeMat(LAVENDER);

      const keyLight = new THREE.DirectionalLight(0xffffff, 0.55);
      keyLight.position.set(3, 4, 6);
      scene.add(keyLight);
      const glow = new THREE.PointLight(0x9d7bff, 4, 14);
      scene.add(glow);

      const addMesh = (
        geo: import("three").BufferGeometry,
        mat: InstanceType<typeof THREE.Material>,
        x = 0,
        y = 0,
        z = 0,
        parent: InstanceType<typeof THREE.Object3D> = group
      ) => {
        const mesh = new THREE.Mesh(track(geo), mat);
        mesh.position.set(x, y, z);
        parent.add(mesh);
        return mesh;
      };

      // Each arch is drawn on during the intro, front to back.
      const strokes: Array<{
        geo: InstanceType<typeof THREE.BufferGeometry>;
        total: number;
        delay: number;
        feet: InstanceType<typeof THREE.Mesh>[];
      }> = [];

      const createArch = (
        r: number,
        t: number,
        mat: InstanceType<typeof THREE.Material>,
        z: number,
        delay: number
      ) => {
        const pts: InstanceType<typeof THREE.Vector3>[] = [];
        for (let y = -2.5; y < 0; y += 0.25) pts.push(new THREE.Vector3(-r, y, z));
        for (let i = 0; i <= 40; i++) {
          const a = Math.PI * (1 - i / 40);
          pts.push(new THREE.Vector3(r * Math.cos(a), r * Math.sin(a), z));
        }
        for (let y = -0.25; y >= -2.5; y -= 0.25) pts.push(new THREE.Vector3(r, y, z));

        const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 200, t, 16);
        addMesh(geo, mat);
        const feet = [-r, r].map((x) =>
          addMesh(new THREE.SphereGeometry(t, 16, 12), mat, x, -2.5, z)
        );
        strokes.push({ geo, total: geo.index!.count, delay, feet });
      };

      createArch(1.85, 0.11, cream, 0, 0);
      createArch(1.5, 0.05, lav, 0, 0.12);
      const pulses: InstanceType<typeof THREE.MeshStandardMaterial>[] = [];
      for (let i = 1; i <= DEPTH_ARCHES; i++) {
        const mat = makeMat(LAVENDER);
        pulses.push(mat);
        createArch(1.85 + i * 0.04, 0.018, mat, -i * 0.9, 0.12 + i * 0.03);
      }

      const bars = [-0.27, 0.27].map((x) => {
        const bar = new THREE.Group();
        bar.position.x = x;
        group.add(bar);
        addMesh(new THREE.CylinderGeometry(0.08, 0.08, 1.6, 24), cream, 0, -0.75, 0, bar);
        [0.05, -1.55].forEach((y) => {
          addMesh(new THREE.SphereGeometry(0.08, 16, 12), cream, 0, y, 0, bar);
        });
        return bar;
      });

      const star = addMesh(new THREE.OctahedronGeometry(0.2), lav, 0, 2.55);

      // Soft round sprite, so stars are dots rather than hard squares.
      const dot = document.createElement("canvas");
      dot.width = dot.height = 32;
      const ctx = dot.getContext("2d")!;
      const fade = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
      fade.addColorStop(0, "rgba(255,255,255,1)");
      fade.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = fade;
      ctx.fillRect(0, 0, 32, 32);
      const sprite = track(new THREE.CanvasTexture(dot));

      const additive = (color: number, opacity: number) => ({
        color,
        opacity,
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });

      const halo = new THREE.Sprite(
        track(new THREE.SpriteMaterial({ map: sprite, ...additive(0x9d7bff, 0.6) }))
      );
      group.add(halo);

      const orbits = [0.36, 0.48].map((radius) =>
        addMesh(new THREE.TorusGeometry(radius, 0.006, 8, 96), cream, 0, 2.55)
      );

      // Slow ripples on an implied floor ground the structure in space.
      const ripples = [0, 1, 2].map(() => {
        const mat = track(new THREE.MeshBasicMaterial(additive(LAVENDER, 0)));
        const ring = addMesh(new THREE.TorusGeometry(1, 0.006, 8, 128), mat, 0, -2.62);
        ring.rotation.x = Math.PI / 2;
        return { ring, mat };
      });

      const count = window.innerWidth < 768 ? 350 : 700;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < positions.length; i++) {
        positions[i] = (Math.random() - 0.5) * (i % 3 === 2 ? 30 : 22);
      }
      const skyGeo = track(new THREE.BufferGeometry());
      skyGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const sky = new THREE.Points(
        skyGeo,
        track(
          new THREE.PointsMaterial({
            color: 0xd8ccf0,
            size: 0.08,
            map: sprite,
            transparent: true,
            opacity: 0.8,
            depthWrite: false,
          })
        )
      );
      scene.add(sky);

      let width = 0;
      let height = 0;
      let capHeight = 0;
      let mx = 0;
      let my = 0;
      let px = 0;
      let py = 0;
      let p = 0;
      let elapsed = calm ? 10 : 0;
      let last = 0;
      let rafId = 0;

      const render = (dt: number) => {
        elapsed += dt;
        const box = hero.getBoundingClientRect();
        const goal = calm ? 0 : clamp01(-box.top / (box.height - height || 1));
        // Frame-rate independent damping: same feel at 60Hz and 144Hz.
        const k = 1 - Math.exp(-6 * dt);
        p += (goal - p) * k;
        px += (mx - px) * k;
        py += (my - py) * k;

        const e = smooth(p);
        const s = calm ? 0 : elapsed;
        const intro = clamp01(elapsed / INTRO_SECONDS);

        strokes.forEach(({ geo, total, delay, feet }) => {
          const d = easeOut(clamp01((intro - delay) / 0.5));
          geo.setDrawRange(0, Math.floor((total * d) / 3) * 3);
          feet[0].visible = d > 0;
          feet[1].visible = d >= 1;
        });

        // Fit the whole structure into the space left above the caption, on any screen shape.
        const free = Math.max(height - capHeight, height * 0.45);
        const tan = Math.tan((camera.fov * Math.PI) / 360);
        const far = Math.max(10, 5.4 / (2 * tan * camera.aspect), (6 * height) / (2 * tan * free));
        const pxPerUnit = height / (2 * tan * far);
        const lift = height / 2 - 0.7 * pxPerUnit - free / 2;
        // The offset eases away on scroll so the fly-through ends up centred.
        camera.setViewOffset(width, height, 0, lift * (1 - e), width, height);
        const rise = easeOut(clamp01((intro - 0.35) / 0.65));
        // Scroll flies the camera through the arches and deep into the tunnel.
        const dolly = far - (far + 8) * e;
        const swoop = calm ? 0 : 1 - easeOut(intro);
        camera.position.set(
          px * 0.6 * (1 - e),
          0.15 - 0.75 * e - py * 0.4 * (1 - e) + swoop * 1.2,
          dolly + swoop * 5
        );
        camera.rotation.z = Math.sin(e * Math.PI) * 0.05;
        fog.near = far;
        fog.far = far + 14;

        pulses.forEach((mat, i) => {
          const wave = Math.max(0, Math.sin(s * 2 - i * 0.5));
          mat.emissiveIntensity = 0.08 + Math.pow(wave, 6) * 0.9;
        });
        ripples.forEach(({ ring, mat }, i) => {
          const t = (s * 0.18 + i / 3) % 1;
          ring.scale.setScalar(0.4 + t * 2.4);
          mat.opacity = calm ? 0 : Math.sin(t * Math.PI) * 0.14 * rise;
        });
        group.rotation.y = (Math.sin(s * 0.4) * 0.12 + px * 0.5) * (1 - e);
        group.rotation.x = py * 0.18 * (1 - e);
        bars.forEach((bar, i) => {
          bar.position.x = (i ? 1 : -1) * (0.27 + e * 0.85);
          bar.scale.y = Math.max(0.001, rise);
        });
        star.scale.set(0.7 * rise, 1.3 * rise, 0.7 * rise);
        star.rotation.y = s * 0.8;
        star.position.y = 2.55 + Math.sin(s * 1.4) * 0.06;
        orbits.forEach((orbit, i) => {
          orbit.position.y = star.position.y;
          orbit.rotation.set(s * (0.7 + i * 0.3) + 1.2, s * (i ? -0.5 : 0.6), 0);
          orbit.scale.setScalar(Math.max(0.001, rise));
        });
        halo.position.copy(star.position);
        halo.scale.setScalar(rise * (1.5 + Math.sin(s * 1.8) * 0.15));
        sky.rotation.z = s * 0.01 + e * 0.6;
        sky.position.z = e * 3;
        glow.position.set(Math.sin(s * 0.7) * 2, 0, 1.5);

        cap.style.opacity = String(clamp01((intro - 0.5) * 2) * clamp01(1 - p * 3));
        cap.style.translate = `0 ${-p * 80}px`;
        renderer.domElement.style.opacity = String(clamp01((1 - p) * 6));
        renderer.render(scene, camera);
      };

      const loop = (now: number) => {
        render(last ? Math.min((now - last) / 1000, 0.05) : 0);
        last = now;
        rafId = requestAnimationFrame(loop);
      };
      const stop = () => {
        cancelAnimationFrame(rafId);
        rafId = 0;
        last = 0;
      };

      const resizer = new ResizeObserver(() => {
        width = stage.clientWidth;
        height = stage.clientHeight;
        // Caption height plus its bottom gap.
        capHeight = height - cap.offsetTop;
        renderer.setSize(width, height, false);
        camera.aspect = width / height || 1;
        camera.updateProjectionMatrix();
        render(0);
      });
      resizer.observe(stage);
      resizer.observe(cap); // web fonts can change its height after first paint

      // Only animate while the hero is on screen. Reduced motion gets a still frame.
      const watcher = new IntersectionObserver(([entry]) => {
        if (calm) return;
        if (!entry.isIntersecting) stop();
        else if (!rafId) rafId = requestAnimationFrame(loop);
      });
      watcher.observe(hero);

      const onPointerMove = (ev: PointerEvent) => {
        if (ev.pointerType === "touch") return;
        mx = ev.clientX / window.innerWidth - 0.5;
        my = ev.clientY / window.innerHeight - 0.5;
      };
      window.addEventListener("pointermove", onPointerMove, { passive: true });

      cleanup = () => {
        stop();
        resizer.disconnect();
        watcher.disconnect();
        window.removeEventListener("pointermove", onPointerMove);
        disposables.forEach((item) => item.dispose());
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return (
    <div className="bg-[#0b1024] text-[#f4ebdc]">
      <div id="hero" ref={heroRef} className="relative h-[300svh] motion-reduce:h-svh">
        <div
          ref={stageRef}
          className="sticky top-0 h-svh overflow-hidden [&>canvas]:absolute [&>canvas]:inset-0 [&>canvas]:size-full"
        >
          <Image
            className="absolute left-[max(1rem,env(safe-area-inset-left))] top-[max(1rem,env(safe-area-inset-top))] z-10 size-14 sm:size-20 lg:size-24 [@media(max-height:500px)]:size-12"
            src={HERO_CONTENT.logoSrc}
            alt={HERO_CONTENT.logoAlt}
            width={115}
            height={115}
            priority
          />
          <div
            ref={capRef}
            className="absolute inset-x-0 bottom-[max(3svh,env(safe-area-inset-bottom))] z-10 px-4 text-center text-2xl lg:text-4xl [@media(max-height:500px)]:text-lg tracking-wide [text-shadow:0_0_12px_#0b1024,0_0_4px_#0b1024] sm:text-3xl"
          >
            {HERO_CONTENT.captionTitle}
            <span className="mt-3 block text-sm leading-relaxed opacity-80 sm:text-base [@media(max-height:500px)]:mt-1 [@media(max-height:500px)]:text-xs">
              {HERO_CONTENT.taglineLine1}
              <br />
              {HERO_CONTENT.taglineLine2}
            </span>
            <small className="mt-6 block text-xs uppercase tracking-[0.24em] opacity-65 [@media(max-height:500px)]:mt-2">
              {HERO_CONTENT.scrollCue}
              <span
                aria-hidden="true"
                className="mx-auto mt-3 block h-8 w-px bg-gradient-to-b from-current to-transparent motion-safe:animate-pulse [@media(max-height:500px)]:hidden"
              />
            </small>
          </div>
        </div>
      </div>

      <header ref={introRef} className="group mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-24 lg:max-w-4xl lg:py-32 text-center">
        <h1 className={`${REVEAL} text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl`}>
          {HERO_CONTENT.heading}
        </h1>
        <p className={`${REVEAL} delay-150 mx-auto mt-5 max-w-[60ch] text-pretty text-base sm:text-lg leading-relaxed`}>
          {HERO_CONTENT.description}
        </p>
        <div className={`${REVEAL} delay-300 mt-8 flex flex-col justify-center gap-3 sm:flex-row`}>
          <ActionLink
            formKey={HERO_CONTENT.primaryCta.form}
            className={`${BTN} border-[#f4ebdc] bg-[#f4ebdc] text-[#0b1024]`}
          >
            {HERO_CONTENT.primaryCta.label}
          </ActionLink>
          <ActionLink
            formKey={HERO_CONTENT.secondaryCta.form}
            className={`${BTN} border-[#f4ebdc]/40 hover:border-[#f4ebdc]`}
          >
            {HERO_CONTENT.secondaryCta.label}
          </ActionLink>
        </div>
      </header>
    </div>
  );
}