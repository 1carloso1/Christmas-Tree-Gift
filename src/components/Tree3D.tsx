"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

export const BULB_COUNT = 14;
/** Orden en que se encienden los focos (repartido para que se vea parejo) */
const ORDER = [3, 10, 6, 12, 0, 8, 13, 4, 9, 1, 11, 5, 7, 2];
const BULB_COLORS = ["#ffc94d", "#fff3d1", "#ff7f9a", "#8fd4ff"];

type Props = {
  lit: number;
  flashing: boolean;
  onTap?: () => void;
  onFail?: () => void;
};

function glowTexture() {
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const g = c.getContext("2d")!;
  const grd = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grd.addColorStop(0, "rgba(255,255,255,1)");
  grd.addColorStop(0.25, "rgba(255,255,255,0.55)");
  grd.addColorStop(0.6, "rgba(255,255,255,0.12)");
  grd.addColorStop(1, "rgba(255,255,255,0)");
  g.fillStyle = grd;
  g.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Un piso del árbol: cono con puntas que caen como ramas */
function tierGeometry(radius: number, height: number, seed: number) {
  const r = rng(seed);
  const g = new THREE.ConeGeometry(radius, height, 56, 7, true);
  const pos = g.attributes.position;
  const colors: number[] = [];
  const dark = new THREE.Color("#06251c");
  const mid = new THREE.Color("#0f4a38");
  const tip = new THREE.Color("#2a7d58");
  const tmp = new THREE.Color();
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    const z = pos.getZ(i);
    const t = (y + height / 2) / height; // 0 abajo, 1 punta
    const ang = Math.atan2(z, x);
    const lobe = Math.pow(Math.abs(Math.cos(ang * 7)), 1.6); // 14 ramas
    const jitter = (r() - 0.5) * 0.05;
    const k = (1 - t) * (1 - t);
    const radial = 1 + (0.16 * lobe - 0.04) * (1 - t) + jitter * (1 - t);
    pos.setX(i, x * radial);
    pos.setZ(i, z * radial);
    pos.setY(i, y - 0.22 * lobe * Math.pow(1 - t, 1.4) + jitter * 0.3 * k);
    tmp.copy(dark).lerp(mid, Math.min(1, t * 0.9 + 0.25)).lerp(tip, lobe * (1 - t) * 0.85);
    colors.push(tmp.r, tmp.g, tmp.b);
  }
  g.setAttribute("color", new THREE.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  return g;
}

function starShape(outer: number, inner: number) {
  const s = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? outer : inner;
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    const x = Math.cos(a) * rad;
    const y = Math.sin(a) * rad;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  s.closePath();
  return s;
}

export function Tree3D({ lit, flashing, onTap, onFail }: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const litRef = useRef(lit);
  const flashRef = useRef(flashing);
  const tapRef = useRef(onTap);
  const failRef = useRef(onFail);

  useEffect(() => {
    litRef.current = lit;
  }, [lit]);
  useEffect(() => {
    flashRef.current = flashing;
  }, [flashing]);
  useEffect(() => {
    tapRef.current = onTap;
    failRef.current = onFail;
  }, [onTap, onFail]);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch {
      failRef.current?.();
      return;
    }
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    const canvas = renderer.domElement;
    canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;touch-action:none;cursor:grab;display:block";
    host.appendChild(canvas);

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.55;

    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
    camera.position.set(0, 4.6, 13.2);
    camera.lookAt(0, 2.75, 0);

    // ---- Luces
    scene.add(new THREE.HemisphereLight(0x8fc4a6, 0x0a2018, 0.55));
    const key = new THREE.DirectionalLight(0xffe2b0, 1.1);
    key.position.set(-5, 7, 6);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x5f8fff, 1.4);
    rim.position.set(6, 4, -6);
    scene.add(rim);
    const heart = new THREE.PointLight(0xffb45a, 0, 9, 1.6);
    heart.position.set(0, 2.6, 0);
    scene.add(heart);
    const starLight = new THREE.PointLight(0xffd36b, 0, 6, 1.8);
    starLight.position.set(0, 5.3, 0.4);
    scene.add(starLight);

    const glowMap = glowTexture();
    const disposables: { dispose: () => void }[] = [glowMap, envTex];
    const track = <T extends { dispose: () => void }>(o: T) => {
      disposables.push(o);
      return o;
    };

    const tree = new THREE.Group();
    scene.add(tree);

    // ---- Podio
    const podiumMat = track(new THREE.MeshStandardMaterial({ color: 0x3b0d18, roughness: 0.45, metalness: 0.6 }));
    const podium = new THREE.Mesh(track(new THREE.CylinderGeometry(2.75, 2.9, 0.16, 96)), podiumMat);
    podium.position.y = -0.08;
    tree.add(podium);
    const goldMat = track(
      new THREE.MeshStandardMaterial({ color: 0xf2c25a, roughness: 0.28, metalness: 1, emissive: 0x4a3100, emissiveIntensity: 0.25 }),
    );
    const ring = new THREE.Mesh(track(new THREE.TorusGeometry(2.78, 0.035, 12, 128)), goldMat);
    ring.rotation.x = Math.PI / 2;
    ring.position.y = 0.0;
    tree.add(ring);

    // ---- Tronco
    const trunk = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.22, 0.3, 0.9, 20)),
      track(new THREE.MeshStandardMaterial({ color: 0x3a2417, roughness: 0.9 })),
    );
    trunk.position.y = 0.45;
    tree.add(trunk);

    // ---- Núcleo oscuro (evita ver a través de las ramas)
    const coreMat = track(new THREE.MeshStandardMaterial({ color: 0x041a14, roughness: 1 }));
    const core = new THREE.Mesh(track(new THREE.ConeGeometry(1.55, 4.9, 40, 1, true)), coreMat);
    core.position.y = 2.95;
    tree.add(core);

    // ---- Pisos de follaje
    const foliageMat = track(
      new THREE.MeshStandardMaterial({
        vertexColors: true,
        roughness: 0.82,
        metalness: 0.02,
        flatShading: true,
        side: THREE.DoubleSide,
        emissive: new THREE.Color(0xff9a3a),
        emissiveIntensity: 0,
      }),
    );
    const TIERS = 6;
    const tierBottom = (i: number) => 0.75 + i * 0.6;
    const tierR = [1.95, 1.65, 1.38, 1.1, 0.84, 0.58];
    const TIER_H = 1.4;
    for (let i = 0; i < TIERS; i++) {
      const m = new THREE.Mesh(track(tierGeometry(tierR[i], TIER_H, 11 + i)), foliageMat);
      m.position.y = tierBottom(i) + TIER_H / 2;
      m.rotation.y = i * 0.33;
      tree.add(m);
    }
    const TOP_Y = tierBottom(TIERS - 1) + TIER_H;
    /** radio aproximado de la silueta a una altura dada */
    const envelope = (y: number) => {
      const t = Math.min(1, Math.max(0, (y - 0.7) / (TOP_Y - 0.7)));
      return 2.0 * (1 - t) + 0.05;
    };

    // ---- Guirnalda dorada en espiral
    const garlandPts: THREE.Vector3[] = [];
    const TURNS = 4.6;
    for (let i = 0; i <= 420; i++) {
      const t = i / 420;
      const y = 0.95 + t * (TOP_Y - 0.55 - 0.95);
      const a = t * Math.PI * 2 * TURNS;
      const rr = envelope(y) + 0.1 + Math.sin(t * 60) * 0.04;
      garlandPts.push(new THREE.Vector3(Math.cos(a) * rr, y - Math.pow(Math.abs(Math.sin(t * Math.PI * 2 * TURNS * 3.5)), 2) * 0.1, Math.sin(a) * rr));
    }
    const garland = new THREE.Mesh(
      track(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(garlandPts), 900, 0.028, 8, false)),
      goldMat,
    );
    tree.add(garland);

    // ---- Focos tocables
    const bulbGlassOff = new THREE.Color("#1b2536");
    const glowMats: THREE.SpriteMaterial[] = [];
    type Bulb = { glass: THREE.Mesh; mat: THREE.MeshStandardMaterial; sprite: THREE.Sprite; color: THREE.Color; litAt: number; rank: number; phi: number };
    const bulbs: Bulb[] = [];
    const bulbCapGeo = track(new THREE.CylinderGeometry(0.035, 0.045, 0.07, 10));
    const bulbGeo = track(new THREE.SphereGeometry(0.085, 20, 16));
    for (let i = 0; i < BULB_COUNT; i++) {
      const t = 0.07 + 0.88 * (i / (BULB_COUNT - 1));
      const y = 0.95 + t * (TOP_Y - 0.55 - 0.95);
      const a = t * Math.PI * 2 * TURNS + Math.PI * 0.9 + (i % 2) * 0.35;
      const rr = envelope(y) + 0.16;
      const color = new THREE.Color(BULB_COLORS[i % BULB_COLORS.length]);
      const mat = track(
        new THREE.MeshStandardMaterial({ color: bulbGlassOff.clone(), roughness: 0.15, metalness: 0.2, emissive: color.clone(), emissiveIntensity: 0 }),
      );
      const g = new THREE.Group();
      g.position.set(Math.cos(a) * rr, y, Math.sin(a) * rr);
      const glass = new THREE.Mesh(bulbGeo, mat);
      glass.position.y = -0.07;
      const cap = new THREE.Mesh(bulbCapGeo, goldMat);
      cap.position.y = 0.01;
      const sm = track(
        new THREE.SpriteMaterial({ map: glowMap, color, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }),
      );
      glowMats.push(sm);
      const sprite = new THREE.Sprite(sm);
      sprite.position.y = -0.07;
      sprite.scale.setScalar(0.01);
      g.add(glass, cap, sprite);
      tree.add(g);
      bulbs.push({ glass, mat, sprite, color, litAt: -1, rank: ORDER.indexOf(i), phi: Math.atan2(g.position.z, g.position.x) });
    }

    // ---- Adornos (esferas metálicas colgando de las puntas)
    const baubleColors = [0xb3122e, 0xd9a232, 0xcfe3ff, 0x1f4aa8, 0xb3122e, 0xd9a232];
    const baubleMats = baubleColors.map((c) => track(new THREE.MeshStandardMaterial({ color: c, roughness: 0.18, metalness: 1 })));
    const baubleGeo = track(new THREE.SphereGeometry(1, 28, 20));
    const baubleCapGeo = track(new THREE.CylinderGeometry(0.03, 0.035, 0.06, 8));
    const rb = rng(99);
    let bi = 0;
    for (let i = 0; i < TIERS - 1; i++) {
      const n = 6 - Math.floor(i / 2);
      for (let k = 0; k < n; k++) {
        const a = ((k + 0.5 * (i % 2)) / n) * Math.PI * 2 + rb() * 0.25 + i * 0.33;
        const lobe = Math.pow(Math.abs(Math.cos((a - i * 0.33) * 7)), 1.6);
        const rr = tierR[i] * (1.12 + 0.12 * lobe - 0.04) * 0.97;
        const s = 0.095 + rb() * 0.04;
        const m = new THREE.Mesh(baubleGeo, baubleMats[bi++ % baubleMats.length]);
        m.scale.setScalar(s);
        m.position.set(Math.cos(a) * rr, tierBottom(i) - 0.12 - s * 0.6 - 0.1 * lobe, Math.sin(a) * rr);
        const cap = new THREE.Mesh(baubleCapGeo, goldMat);
        cap.position.set(m.position.x, m.position.y + s + 0.02, m.position.z);
        tree.add(m, cap);
      }
    }

    // ---- Regalos
    const presentBox = (w: number, h: number, d: number, color: number, ribbon: number, x: number, z: number, rot: number) => {
      const grp = new THREE.Group();
      const box = new THREE.Mesh(track(new THREE.BoxGeometry(w, h, d)), track(new THREE.MeshStandardMaterial({ color, roughness: 0.4, metalness: 0.25 })));
      box.position.y = h / 2;
      const rm = track(new THREE.MeshStandardMaterial({ color: ribbon, roughness: 0.3, metalness: 0.9 }));
      const r1 = new THREE.Mesh(track(new THREE.BoxGeometry(w * 1.02, h * 1.02, d * 0.16)), rm);
      const r2 = new THREE.Mesh(track(new THREE.BoxGeometry(w * 0.16, h * 1.02, d * 1.02)), rm);
      r1.position.y = r2.position.y = h / 2;
      const bow = new THREE.Mesh(track(new THREE.TorusKnotGeometry(0.07, 0.022, 40, 8, 2, 3)), rm);
      bow.position.y = h + 0.05;
      bow.scale.setScalar(Math.max(0.9, w * 2));
      grp.add(box, r1, r2, bow);
      grp.position.set(x, 0, z);
      grp.rotation.y = rot;
      tree.add(grp);
    };
    presentBox(0.62, 0.5, 0.62, 0x9e1b32, 0xf2c25a, 2.05, 0.9, 0.4);
    presentBox(0.5, 0.38, 0.5, 0x1d3f7a, 0xe8eefc, -1.75, 1.45, -0.3);
    presentBox(0.7, 0.42, 0.55, 0xf2c25a, 0xb3122e, -0.5, -2.15, 0.7);

    // ---- Estrella de la punta
    const starGroup = new THREE.Group();
    const starGeo = track(
      new THREE.ExtrudeGeometry(starShape(0.36, 0.16), { depth: 0.12, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 3 }),
    );
    starGeo.translate(0, 0, -0.06);
    const starMat = track(
      new THREE.MeshStandardMaterial({ color: 0xf6c453, roughness: 0.22, metalness: 1, emissive: new THREE.Color(0xffb020), emissiveIntensity: 0.05 }),
    );
    starGroup.add(new THREE.Mesh(starGeo, starMat));
    starGroup.position.y = TOP_Y + 0.12;
    tree.add(starGroup);
    const starGlowMat = track(
      new THREE.SpriteMaterial({ map: glowMap, color: 0xffd36b, transparent: true, opacity: 0.0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }),
    );
    const starGlow = new THREE.Sprite(starGlowMat);
    starGlow.position.copy(starGroup.position);
    starGlow.scale.setScalar(1.5);
    tree.add(starGlow);

    // ---- Brillo en el suelo
    const floorGlowMat = track(
      new THREE.SpriteMaterial({ map: glowMap, color: 0xffb45a, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }),
    );
    const floorGlow = new THREE.Sprite(floorGlowMat);
    floorGlow.position.set(0, 0.25, 0);
    floorGlow.scale.set(9, 3.4, 1);
    scene.add(floorGlow);

    // ---- Destellos en el follaje
    const sparkN = 160;
    const sp = new Float32Array(sparkN * 3);
    const rs = rng(5);
    for (let i = 0; i < sparkN; i++) {
      const y = 0.9 + rs() * (TOP_Y - 1.1);
      const a = rs() * Math.PI * 2;
      const rr = envelope(y) * (0.55 + rs() * 0.5) + 0.05;
      sp.set([Math.cos(a) * rr, y, Math.sin(a) * rr], i * 3);
    }
    const sparkGeo = track(new THREE.BufferGeometry());
    sparkGeo.setAttribute("position", new THREE.BufferAttribute(sp, 3));
    const sparkMat = track(
      new THREE.PointsMaterial({ map: glowMap, color: 0xffe9a8, size: 0.09, transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }),
    );
    tree.add(new THREE.Points(sparkGeo, sparkMat));

    // ---- Nieve
    const snowN = 240;
    const snowPos = new Float32Array(snowN * 3);
    const snowSpeed = new Float32Array(snowN);
    const rn = rng(77);
    for (let i = 0; i < snowN; i++) {
      snowPos.set([(rn() - 0.5) * 11, rn() * 9 - 1, (rn() - 0.5) * 9], i * 3);
      snowSpeed[i] = 0.25 + rn() * 0.55;
    }
    const snowGeo = track(new THREE.BufferGeometry());
    snowGeo.setAttribute("position", new THREE.BufferAttribute(snowPos, 3));
    const snow = new THREE.Points(
      snowGeo,
      track(new THREE.PointsMaterial({ map: glowMap, color: 0xdfeaff, size: 0.11, transparent: true, opacity: 0.8, depthWrite: false })),
    );
    scene.add(snow);

    // ---- Tamaño
    const resize = () => {
      const w = host.clientWidth || 1;
      const h = host.clientHeight || 1;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // si el contenedor es angosto, alejamos un poco para que quepa el árbol completo
      const needW = 6.3;
      const vfov = (camera.fov * Math.PI) / 180;
      const distForWidth = needW / (2 * Math.tan(vfov / 2) * camera.aspect);
      const dist = Math.max(13.2, distForWidth);
      camera.position.set(0, 2.75 + (4.6 - 2.75) * (13.2 / dist), dist);
      camera.lookAt(0, 2.75, 0);
      camera.updateProjectionMatrix();
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);

    // ---- Interacción: arrastrar para girar / tocar para encender
    let angle = 0.6;
    let vel = 0;
    /** Ángulo al que debe girar el árbol para dejar de frente el último foco encendido */
    let faceTarget: number | null = null;
    let holdUntil = 0; // segundos: hasta cuándo no se retoma el giro automático
    let lastUser = -1e9; // última vez (ms) que el usuario tocó o arrastró
    const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));
    let dragging = false;
    let moved = 0;
    let downT = 0;
    let lastX = 0;
    let lastT = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      faceTarget = null;
      lastUser = performance.now();
      moved = 0;
      downT = performance.now();
      lastX = e.clientX;
      lastT = downT;
      canvas.setPointerCapture(e.pointerId);
      canvas.style.cursor = "grabbing";
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      const now = performance.now();
      const dx = e.clientX - lastX;
      moved += Math.abs(dx);
      angle += dx * 0.011;
      vel = (dx * 0.011) / Math.max(0.001, (now - lastT) / 1000);
      vel = Math.max(-6, Math.min(6, vel));
      lastX = e.clientX;
      lastT = now;
      lastUser = now;
    };
    const onUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      lastUser = performance.now();
      canvas.style.cursor = "grab";
      if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId);
      if (moved < 9 && performance.now() - downT < 600) {
        vel = 0;
        tapRef.current?.();
      }
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);

    // ---- Animación
    let raf = 0;
    let prev = performance.now();
    let shown = 0; // progreso suavizado 0..1
    let lastLit = 0;
    let boost = 0;
    const reduceMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const clock0 = prev;
    const probe = new THREE.Vector3();

    const frame = () => {
      raf = requestAnimationFrame(frame);
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0, (now - prev) / 1000));
      prev = now;
      const time = (now - clock0) / 1000;
      const L = litRef.current;
      const flash = flashRef.current;

      if (L !== lastLit) {
        for (const b of bulbs) {
          if (b.rank < L && b.litAt < 0) b.litAt = time;
          if (b.rank >= L) b.litAt = -1;
        }
        if (L > lastLit && !flash) {
          const newest = bulbs.find((b) => b.rank === L - 1);
          if (newest) {
            faceTarget = newest.phi - Math.PI / 2;
            holdUntil = Infinity; // se fija al llegar
          }
        }
        lastLit = L;
      }
      const target = flash ? 1 : L / BULB_COUNT;
      shown += (target - shown) * Math.min(1, dt * 3);
      if (flash) boost = Math.min(1, boost + dt * 3);
      else boost = Math.max(0, boost - dt * 2);

      // giro
      if (flash) faceTarget = null;
      if (dragging) {
        // el usuario manda
      } else if (faceTarget !== null) {
        const diff = wrap(faceTarget - angle);
        angle += diff * Math.min(1, dt * 4.5);
        vel = 0;
        if (Math.abs(diff) < 0.012) {
          angle = faceTarget;
          faceTarget = null;
          holdUntil = time + 2.4; // el foco se queda de frente un rato antes de seguir girando
        }
      } else {
        const resting = !flash && (time < holdUntil || now - lastUser < 1800);
        const auto = reduceMotion || resting ? 0 : 0.32 + boost * 3.2;
        vel += (auto - vel) * Math.min(1, dt * (Math.abs(vel) > 1 ? 1.2 : 2.2));
        angle += vel * dt;
      }
      tree.rotation.y = angle;
      if (process.env.NODE_ENV !== "production") {
        const nb = bulbs.find((b) => b.rank === lastLit - 1);
        if (nb) {
          tree.updateMatrixWorld();
          nb.glass.getWorldPosition(probe);
          probe.project(camera);
          host.dataset.frontX = probe.x.toFixed(3);
          host.dataset.frontZ = nb.glass.getWorldPosition(probe.clone()).z.toFixed(3);
        }
        host.dataset.turning = faceTarget !== null ? "1" : "0";
      }
      starGroup.rotation.y = -time * 0.9 - angle;

      // focos
      for (const b of bulbs) {
        if (b.litAt >= 0) {
          const age = time - b.litAt;
          const pop = Math.min(1, age / 0.35);
          const ease = 1 - Math.pow(1 - pop, 3);
          const flick = 1 + 0.06 * Math.sin(time * 9 + b.rank * 2.1) + (age < 0.5 ? 0.35 * Math.sin(age * 40) * (1 - age * 2) : 0);
          b.mat.emissiveIntensity = 2.6 * ease * flick;
          b.mat.color.copy(b.color).multiplyScalar(0.4 + 0.6 * ease);
          b.sprite.material.opacity = 0.95 * ease;
          b.sprite.scale.setScalar((0.6 + 0.5 * ease + (flash ? 0.3 : 0)) * flick);
        } else {
          b.mat.emissiveIntensity = 0;
          b.mat.color.copy(bulbGlassOff);
          b.sprite.material.opacity = 0;
        }
      }

      // resplandor global
      foliageMat.emissiveIntensity = shown * (flash ? 0.1 : 0.04);
      heart.intensity = shown * 4.5 * (flash ? 1.6 : 1);
      starLight.intensity = shown * 4;
      starMat.emissiveIntensity = 0.05 + shown * 1.2 + boost * 1.2;
      starGlowMat.opacity = 0.1 + shown * 0.55 + boost * 0.4;
      starGlow.scale.setScalar(1.1 + shown * 0.9 + boost * 1.6 + Math.sin(time * 3) * 0.05);
      floorGlowMat.opacity = shown * 0.5 + boost * 0.25;
      sparkMat.opacity = shown * (0.55 + 0.35 * Math.sin(time * 4));
      sparkMat.size = 0.08 + 0.03 * Math.sin(time * 5);
      scene.environmentIntensity = 0.45 + shown * 0.08;

      // nieve
      const sa = snowGeo.attributes.position as THREE.BufferAttribute;
      for (let i = 0; i < snowN; i++) {
        let y = sa.getY(i) - snowSpeed[i] * dt;
        let x = sa.getX(i) + Math.sin(time * 0.6 + i) * 0.1 * dt;
        if (y < -1.2) {
          y = 8;
          x = (rn() - 0.5) * 11;
        }
        sa.setY(i, y);
        sa.setX(i, x);
      }
      sa.needsUpdate = true;

      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      for (const d of disposables) d.dispose();
      glowMats.forEach((m) => m.dispose());
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    };
  }, []);

  return <div ref={hostRef} className="absolute inset-0" />;
}
