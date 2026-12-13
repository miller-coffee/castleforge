import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

// Batch static scenery by material, including the Blender kit's separate primitives.
export function batch(root) {
  root.updateMatrixWorld(true);
  const groups = new Map();
  root.traverse((m) => {
    if (!m.isMesh) return;
    const g = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
    for (const key of Object.keys(g.attributes))
      if (!["position", "normal"].includes(key)) g.deleteAttribute(key);
    g.applyMatrix4(m.matrixWorld);
    if (!groups.has(m.material)) groups.set(m.material, []);
    groups.get(m.material).push(g);
  });
  const result = new T.Group();
  for (const [mat, gs] of groups) {
    const mesh = new T.Mesh(mergeGeometries(gs), mat);
    mesh.castShadow = mesh.receiveShadow = true;
    result.add(mesh);
  }
  return result;
}
export function valley(scene, kit) {
  let seed = 534;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (a) => a[Math.floor(rand() * a.length)];
  const land = new T.Group(),
    ripples = new T.Group(),
    mats = {};
  const cube = new T.BoxGeometry(),
    rock = new T.DodecahedronGeometry(0.5),
    cone = new T.ConeGeometry(0.5, 1, 6);
  function put(g, c, x, y, z, w, h, d, rot = 0, parent = land) {
    const m = new T.Mesh(
      g,
      (mats[c] ??= new T.MeshStandardMaterial({ color: c, flatShading: true })),
    );
    m.position.set(x, y, z);
    m.scale.set(w, h, d);
    m.rotation.y = rot;
    parent.add(m);
    return m;
  }
  const river = (z) => -15 + 2.25 * Math.sin(z * 0.24 + 0.45);
  const height = (x, z) =>
    Math.min(
      6,
      Math.max(0, Math.max(Math.abs(x) - 11, Math.abs(z) - 10)) * 0.18,
    ) *
    (1 + Math.sin(x * 0.32) * 0.32 + Math.cos(z * 0.45) * 0.22) *
    Math.min(1, Math.max(0, (Math.abs(x - river(z)) - 2.65) / 6));
  const coords = [],
    colors = [];
  function tri(a, b, c, tint) {
    coords.push(...a, ...b, ...c);
    const color = new T.Color(tint);
    for (let i = 0; i < 3; i++) colors.push(color.r, color.g, color.b);
  }
  function strip(a, b, c, d, p) {
    tri(a, b, c, pick(p));
    tri(c, b, d, pick(p));
  }
  const bank = (z, s, offset, y) => [river(z) + s * offset, y, z];
  for (let z = -110; z < 110; z++) {
    strip(
      bank(z, -1, 2.24, -0.23),
      bank(z + 1, -1, 2.24, -0.23),
      bank(z, 1, 2.24, -0.23),
      bank(z + 1, 1, 2.24, -0.23),
      [0x3eb6c3, 0x46bfca],
    );
    for (const s of [-1, 1]) {
      const line = (a, b, c, d, p) =>
        s === 1 ? strip(a, b, c, d, p) : strip(c, d, a, b, p);
      line(
        bank(z, s, 2.2, -0.28),
        bank(z + 1, s, 2.2, -0.28),
        bank(z, s, 2.65, 0),
        bank(z + 1, s, 2.65, 0),
        [0xd6ae74, 0xf4d69c],
      );
      const pt = (v, i) => {
        const edge = river(v) + s * 2.65;
        const x = edge + ((s * 110 - edge) * i) / 60;
        return [x, i === 0 ? 0 : height(x, v), v];
      };
      for (let i = 0; i < 60; i++) {
        const [x, , v] = pt(z, i);
        const shade =
          Math.sin(x * 0.66 + v * 0.41) + Math.sin(v * 0.87 - x * 0.36);
        line(
          pt(z, i),
          pt(z + 1, i),
          pt(z, i + 1),
          pt(z + 1, i + 1),
          shade > 1
            ? [0xa1c75b, 0xa6ca5d]
            : shade < -0.8
              ? [0x88b949, 0x90be50]
              : [0x99c454, 0x96c151],
        );
      }
    }
    for (let i = 0; i < 4; i++)
      put(
        cube,
        0x96e6e1,
        river(z) + rand() * 3.8 - 1.9,
        -0.213,
        z + rand(),
        0.055,
        0.009,
        rand() * 0.7 + 0.1,
        0.15,
        ripples,
      );
  }
  const path = (z) => Math.sin((z - 4) * 0.42) * Math.min(1.3, (z - 4) * 0.38);
  for (let z = 4; z < 38; z += 0.5) {
    const p = (a, s) => [
      path(a) + s * (1.07 + rand() * 0.16),
      height(path(a), a) + 0.038,
      a,
    ];
    strip(
      p(z, -1),
      p(z + 0.5, -1),
      p(z, 1),
      p(z + 0.5, 1),
      [0xdbab68, 0xe6b777, 0xe3b372],
    );
  }
  const geo = new T.BufferGeometry();
  geo.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
  geo.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  geo.computeVertexNormals();
  const terrain = new T.Mesh(
    geo,
    new T.MeshStandardMaterial({ vertexColors: true, flatShading: true }),
  );
  terrain.receiveShadow = true;
  scene.add(terrain);
  for (let i = 0; i < 520; i++) {
    const x = rand() * 76 - 38,
      z = rand() * 57 - 39;
    if (
      (Math.abs(x) < 10.9 && Math.abs(z) < 10.8) ||
      Math.abs(x - river(z)) < 3.1 ||
      (z > 6 && Math.abs(x) < 4) ||
      (z > 7 && Math.abs(x) < 11) ||
      (Math.abs(z + 2) < 1.7 && x < -9)
    )
      continue;
    const tree = kit["Pine" + (i % 3)].clone();
    tree.position.set(x, height(x, z) - 0.22, z);
    tree.scale.setScalar(0.51 + rand() * 0.95);
    tree.rotation.y = rand() * 6.28;
    land.add(tree);
  }
  const peaks = [];
  for (let i = 0; i < 72; i++) {
    const a = i * 0.43,
      r = 56 + rand() * 16,
      x = Math.sin(a) * r,
      z = Math.cos(a) * r,
      h = 14 + rand() * 12,
      w = h * 1.2;
    const peak = new T.Group();
    scene.add(peak);
    peaks.push({ peak, x, z });
    put(
      cone,
      pick([0x689183, 0x71968d, 0x527b78]),
      x,
      h * 0.5 - 1,
      z,
      w,
      h,
      w,
      0,
      peak,
    );
    put(
      cone,
      0xfff4df,
      x,
      h * 0.88 - 0.9,
      z,
      w * 0.25,
      h * 0.25,
      w * 0.25,
      0,
      peak,
    );
  }
  for (let i = 0; i < 2150; i++) {
    const x = rand() * 49 - 24,
      z = rand() * 36 - 19,
      y = height(x, z);
    if (
      Math.abs(x - river(z)) < 2.7 ||
      (Math.abs(x - path(z)) < 1.35 && z > 3) ||
      (Math.abs(x) < 7.1 && Math.abs(z) < 5.1)
    )
      continue;
    if (rand() < 0.062 && Math.max(Math.abs(x), Math.abs(z)) > 10) {
      const s = 0.42 + rand() * 1.8;
      put(
        rock,
        pick([0x929786, 0xadae99]),
        x,
        y,
        z,
        s,
        s * 0.86,
        s * 0.84,
        rand() * 6,
      );
      continue;
    }
    const flowers = rand() < 0.17;
    for (let j = 0; j < 3; j++) {
      const xx = x + rand() * 0.4,
        zz = z + rand() * 0.32;
      put(
        cone,
        pick([0x639934, 0x78a533, 0xb3cf50]),
        xx,
        y + 0.067,
        zz,
        0.09,
        0.16 + rand() * 0.15,
        0.09,
      ).rotation.z = rand() - 0.5;
      if (flowers)
        put(
          rock,
          pick([0xffd23e, 0xfff8df, 0xff9c32]),
          xx,
          y + 0.2,
          zz,
          0.14,
          0.12,
          0.14,
        );
    }
  }
  const bx = river(-2);
  for (let i = -10; i <= 10; i++)
    put(
      cube,
      i % 2 ? 0xae6837 : 0xc48747,
      bx + i * 0.34,
      0.15 + 0.34 * Math.cos(i * 0.15),
      -2,
      0.33,
      0.18,
      2.15,
    );
  for (const s of [-1, 1]) {
    for (let i = -3; i <= 3; i++)
      put(
        cube,
        0x824a2c,
        bx + i,
        0.48 + 0.34 * Math.cos(i * 0.45),
        -2 + s,
        0.16,
        1,
        0.16,
      );
    put(cube, 0x98592f, bx, 1.04, -2 + s, 6.35, 0.17, 0.16);
    for (let i = 0; i < 5; i++) {
      const z = 7 + i * 1.33,
        x = s * 3.1 + 1.1;
      put(cube, 0x925630, x, height(x, z) + 0.4, z, 0.18, 1, 0.18);
      if (i < 4)
        put(cube, 0xb7753b, x, height(x, z) + 0.63, z + 0.67, 0.12, 0.16, 1.35);
    }
  }
  const moving = batch(ripples);
  scene.add(batch(land), moving);
  return (time, camera) => {
    moving.position.z = Math.sin(time * 0.001) * 0.32;
    for (const { peak, x, z } of peaks)
      peak.visible = x * camera.position.x + z * camera.position.z < 0;
  };
}
