import "./style.css";
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import R from "@dimforge/rapier3d-compat";
import {
  createIcons,
  Castle,
  CircleHelp,
  Hammer,
  Eraser,
  RotateCw,
  Undo2,
  Redo2,
  LayoutGrid,
  Plus,
  Minus,
  RotateCcw,
  Focus,
  Grid3x3,
  Volume2,
  VolumeX,
  Play,
  CornerUpLeft,
} from "lucide";
import { valley, batch } from "./valley.js";

const $ = (id) => document.getElementById(id);
const icons = {
  Castle,
  CircleHelp,
  Hammer,
  Eraser,
  RotateCw,
  Undo2,
  Redo2,
  LayoutGrid,
  Plus,
  Minus,
  RotateCcw,
  Focus,
  Grid3x3,
  Volume2,
  VolumeX,
  Play,
  CornerUpLeft,
};
const refreshIcons = () => createIcons({ icons });
const canvas = $("world"),
  renderer = new T.WebGLRenderer({ canvas, antialias: true });
const scene = new T.Scene(),
  camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 190);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = T.PCFShadowMap;
scene.background = new T.Color(0xa6dce9);
scene.fog = new T.FogExp2(0xb7deeb, 0.014);
function light(scene, shadows) {
  scene.add(new T.HemisphereLight(0xfff8eb, 0xc9c4c0, 1.58));
  const sun = new T.DirectionalLight(0xffefcf, 2.22);
  sun.position.set(-15, 28, 10);
  sun.castShadow = shadows;
  Object.assign(sun.shadow.camera, {
    left: -26,
    right: 26,
    bottom: -26,
    top: 26,
    near: 0.1,
    far: 88,
  });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.normalBias = 0.033;
  sun.shadow.bias = -0.00022;
  scene.add(sun);
}
light(scene, true);
const kit = {},
  ghosts = {};
const specs = {
  Wall: [2, 1, 2, 3, 0],
  Tower: [1.94, 1.94, 3.5, 9, 2],
  Gate: [2, 1.2, 2.8, 5, 4],
  Block: [2, 2, 1, 2, 0],
  Deck: [2, 2, 1, 0, 3],
  Fence: [2, 0.4, 1.5, 0, 2],
};
const names = Object.keys(specs),
  storage = "castleforge.greenwood.layout.v1";
let yaw = 0.55,
  pitch = 0.58,
  zoom = 1,
  focus = new T.Vector3(0, 1.25, 0);
function view() {
  const ratio = innerWidth / innerHeight;
  const h = Math.max(20, 25 / ratio) / zoom;
  Object.assign(camera, {
    left: (-h * ratio) / 2,
    right: (h * ratio) / 2,
    top: h / 2,
    bottom: -h / 2,
  });
  camera.position
    .setFromSphericalCoords(48, Math.PI / 2 - pitch, yaw)
    .add(focus);
  camera.lookAt(focus);
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  scene.fog.density = 0.003;
}
function resize() {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.setSize(innerWidth, innerHeight, false);
  view();
}
addEventListener("resize", resize);
resize();
let audio,
  on = true;
function tone(f = 440, d = 0.09, wave = "sine") {
  if (!on || !window.AudioContext) return;
  audio ??= new AudioContext();
  if (audio.state === "suspended") audio.resume();
  const t = audio.currentTime,
    o = audio.createOscillator(),
    g = audio.createGain();
  o.type = wave;
  o.frequency.setValueAtTime(f, t);
  o.frequency.exponentialRampToValueAtTime(f * 0.67, t + d);
  g.gain.setValueAtTime(0.12, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + d);
  o.connect(g).connect(audio.destination);
  o.start();
  o.stop(t + d);
}
function soundIcon() {
  $("sound").innerHTML =
    '<i data-lucide="' + (on ? "volume-2" : "volume-x") + '"></i>';
  refreshIcons();
}
$("sound").onclick = () => {
  on = !on;
  soundIcon();
  tone();
};
const make = (type, x, z, r = 0, y = 0) => ({ type, x, z, r, y });
function starter() {
  const a = [];
  for (const z of [-2, 2])
    for (let x = -3; x <= 3; x++)
      a.push(
        make(
          Math.abs(x) === 3 ? "Tower" : x === 0 && z === 2 ? "Gate" : "Wall",
          x,
          z,
        ),
      );
  for (const x of [-3, 3])
    for (let z = -1; z <= 1; z++) a.push(make("Wall", x, z, 1));
  return a;
}
let layout = starter(),
  past = [],
  future = [],
  mode = "build",
  part = "Wall",
  rot = 0,
  showGrid = true,
  sim = null;
let saved = true,
  noticeUntil = 0;
try {
  const data = JSON.parse(localStorage.getItem(storage));
  if (
    Array.isArray(data) &&
    data.every(
      (p) =>
        names.includes(p.type) && [p.x, p.z, p.r, p.y].every(Number.isFinite),
    )
  )
    layout = data;
} catch {
  saved = false;
}
const placed = new T.Group(),
  grid = new T.GridHelper(18, 9, 0xfffbd6, 0xfffbd6);
grid.position.y = 0.06;
grid.material.transparent = true;
grid.material.opacity = 0.34;
scene.add(placed, grid);
const marker = new T.Mesh(
  new T.BoxGeometry(1, 1, 1),
  new T.MeshBasicMaterial({
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
  }),
);
marker.visible = false;
scene.add(marker);
function budget() {
  let stone = 200,
    wood = 100;
  for (const p of layout) {
    stone -= specs[p.type][3];
    wood -= specs[p.type][4];
  }
  return [stone, wood];
}
function hint() {
  if (Date.now() < noticeUntil) return;
  const [, , , s, w] = specs[part];
  const touch = matchMedia("(pointer: coarse)").matches;
  $("hint").textContent = sim
    ? (sim.shaking ? "Shaking" : "Physics test") +
      "  •  " +
      sim.fallen +
      (sim.fallen === 1 ? " piece" : " pieces") +
      " moved  •  Layout preserved"
    : mode === "erase"
      ? "Remove  ·  Select a piece to refund it"
      : part +
        "  ·  " +
        [s ? s + " stone" : "", w ? w + " timber" : ""]
          .filter(Boolean)
          .join(" + ") +
        "  ·  " +
        rot * 90 +
        "°  ·  " +
        (touch ? "Tap to build" : "Drag to build");
}
function say(msg) {
  $("hint").textContent = msg;
  noticeUntil = Date.now() + 1950;
  setTimeout(hint, 2010);
}
function interfaceState() {
  hidePreview();
  $("parts").hidden = !!sim;
  $("shake").hidden = !sim;
  $("shake").disabled = false;
  const [s, w] = budget();
  $("stone").textContent = s;
  $("wood").textContent = w;
  $("build").classList.toggle("active", mode === "build");
  $("erase").classList.toggle("active", mode === "erase");
  grid.visible = showGrid && !sim;
  $("grid").classList.toggle("active", grid.visible);
  for (const b of document.querySelectorAll("#tools button,#parts button"))
    b.disabled = !!sim;
  $("undo").disabled = !!sim || !past.length;
  $("redo").disabled = !!sim || !future.length;
  for (const b of $("parts").children)
    b.classList.toggle("chosen", b.dataset.type === part && mode === "build");
  $("test").innerHTML = sim
    ? '<i data-lucide="corner-up-left"></i>Restore'
    : '<i data-lucide="play"></i>Test build';
  refreshIcons();
  hint();
}
function draw() {
  placed.clear();
  for (const p of layout) {
    const m = kit[p.type].clone();
    m.position.set(p.x * 2, p.y, p.z * 2);
    m.rotation.y = (p.r * Math.PI) / 2;
    m.userData.p = p;
    placed.add(m);
  }
  placed.updateMatrixWorld(true);
  try {
    localStorage.setItem(storage, JSON.stringify(layout));
  } catch {
    saved = false;
  }
  interfaceState();
}
function change(a) {
  past.push(layout);
  if (past.length > 90) past.shift();
  future = [];
  layout = a;
  draw();
}
function choose(type) {
  part = type;
  mode = "build";
  noticeUntil = 0;
  interfaceState();
  tone(510);
}
function thumbnails() {
  const s = new T.Scene(),
    c = new T.OrthographicCamera(-2, 2, 2, -2, 0.1, 50);
  light(s, false);
  c.position.set(4, 3.6, 8);
  const r = new T.WebGLRenderer({ antialias: true, alpha: true });
  r.setSize(176, 140);
  for (const type of names) {
    const obj = kit[type].clone(),
      box = new T.Box3().setFromObject(obj),
      center = box.getCenter(new T.Vector3());
    obj.position.sub(center);
    s.add(obj);
    const h = Math.max(2.5, box.max.y + 0.75);
    c.top = h / 2;
    c.bottom = -h / 2;
    c.left = -h * 0.63;
    c.right = h * 0.63;
    c.lookAt(0, 0, 0);
    c.updateProjectionMatrix();
    r.render(s, c);
    const b = document.createElement("button");
    b.dataset.type = type;
    b.innerHTML = '<img alt="" src="' + r.domElement.toDataURL() + '">' + type;
    b.onclick = () => choose(type);
    $("parts").append(b);
    s.remove(obj);
  }
  r.dispose();
  r.forceContextLoss();
}
const ray = new T.Raycaster(),
  ground = new T.Plane(new T.Vector3(0, 1, 0), 0);
function aim(e) {
  ray.setFromCamera(
    new T.Vector2(
      (e.clientX / innerWidth) * 2 - 1,
      1 - (e.clientY / innerHeight) * 2,
    ),
    camera,
  );
  let m = ray.intersectObjects(placed.children, true)[0]?.object;
  while (m && !m.userData.p) m = m.parent;
  const p = m?.userData.p;
  if (mode === "erase") return p ? { p, valid: true } : null;
  const loc = ray.ray.intersectPlane(ground, new T.Vector3());
  if (!loc) return null;
  const x = p ? p.x : Math.round(loc.x / 2),
    z = p ? p.z : Math.round(loc.z / 2);
  if (Math.abs(x) > 4 || Math.abs(z) > 4) return null;
  const stack = layout.filter((a) => a.x === x && a.z === z);
  const top = stack.sort((a, b) => b.y - a.y)[0];
  const y = top ? top.y + specs[top.type][2] : 0;
  const [s, w] = budget(),
    [, , h, cost, timber] = specs[part];
  let error = "";
  if (Math.abs(x) <= 1 && Math.abs(z) <= 1) error = "The keep needs this space";
  else if (top && ["Tower", "Fence", "Gate"].includes(top.type))
    error = "Choose a flat support";
  else if (y + h > 10) error = "Height limit reached";
  else if (s < cost || w < timber) error = "Not enough materials";
  return { p: make(part, x, z, rot, y), valid: !error, error };
}
function hidePreview() {
  marker.visible = false;
  for (const g of Object.values(ghosts)) g.visible = false;
}
function preview(a) {
  hidePreview();
  marker.visible = !!a && !sim;
  if (!marker.visible) return;
  const { x, y, z, r, type } = a.p,
    [w, d, h] = specs[type];
  if (mode === "build" && a.valid) {
    const g = ghosts[type];
    g.position.set(x * 2, y, z * 2);
    g.rotation.y = (r * Math.PI) / 2;
    g.visible = true;
    marker.visible = false;
    return;
  }
  marker.scale.set(w + 0.04, h + 0.04, d + 0.04);
  marker.position.set(x * 2, y + h / 2, z * 2);
  marker.rotation.y = (r * Math.PI) / 2;
  marker.material.color.set(mode === "erase" || !a.valid ? 0xff4931 : 0xfaffb3);
}
let drag = null;
function edit(e) {
  const a = aim(e);
  if (!a) {
    if (!drag.changed)
      say(
        mode === "erase"
          ? "Select a removable piece"
          : "Build inside the 9 × 9 meadow",
      );
    return;
  }
  const k = a.p.x + "," + a.p.z;
  if (drag.cells.has(k)) return;
  drag.cells.add(k);
  if (!a.valid) {
    say(a.error);
    return;
  }
  const next =
    mode === "erase" ? layout.filter((q) => q !== a.p) : [...layout, a.p];
  if (!drag.changed) change(next);
  else {
    layout = next;
    draw();
  }
  drag.changed = true;
  tone(mode === "erase" ? 145 : specs[part][3] ? 230 : 330, 0.13, "triangle");
  marker.visible = false;
}
canvas.oncontextmenu = (e) => e.preventDefault();
canvas.onpointerdown = (e) => {
  if (drag) return;
  canvas.setPointerCapture(e.pointerId);
  drag = {
    id: e.pointerId,
    x: e.clientX,
    y: e.clientY,
    orbit: e.button !== 0 || e.altKey || sim,
    pan: e.shiftKey,
    cells: new Set(),
  };
  marker.visible = false;
  if (!drag.orbit && !drag.pan && e.pointerType !== "touch") edit(e);
};
canvas.onpointermove = (e) => {
  if (!drag) {
    preview(aim(e));
    return;
  }
  if (e.pointerId !== drag.id) return;
  const dx = e.clientX - drag.x,
    dy = e.clientY - drag.y;
  if (e.pointerType === "touch" && !drag.orbit && !drag.pan) {
    if (Math.hypot(dx, dy) < 8) return;
    drag.orbit = true;
  }
  if (drag.pan) {
    const rate = (camera.top * 2) / innerHeight;
    focus.x -= rate * (dx * Math.cos(yaw) + dy * Math.sin(yaw));
    focus.z += rate * (dx * Math.sin(yaw) - dy * Math.cos(yaw));
    focus.x = T.MathUtils.clamp(focus.x, -10, 10);
    focus.z = T.MathUtils.clamp(focus.z, -10, 10);
    view();
  } else if (drag.orbit) {
    yaw -= dx * 0.009;
    pitch = T.MathUtils.clamp(pitch + dy * 0.008, 0.28, 1.43);
    view();
  } else edit(e);
  drag.x = e.clientX;
  drag.y = e.clientY;
};
canvas.onpointerup = (e) => {
  if (drag?.id !== e.pointerId) return;
  if (e.pointerType === "touch" && !drag.orbit && !drag.pan) edit(e);
  drag = null;
};
canvas.onlostpointercapture = () => (drag = null);
canvas.onpointerleave = hidePreview;
function magnify(n) {
  zoom = T.MathUtils.clamp(zoom * n, 0.52, 2.9);
  view();
}
canvas.onwheel = (e) => {
  e.preventDefault();
  magnify(Math.exp(-e.deltaY * 0.001));
};
$("home").onclick = () => {
  yaw = 0.55;
  pitch = 0.58;
  zoom = 1;
  focus.set(0, 1.25, 0);
  view();
};
$("left").onclick = () => {
  yaw -= Math.PI / 4;
  view();
};
$("right").onclick = () => {
  yaw += Math.PI / 4;
  view();
};
$("plus").onclick = () => magnify(1.2);
$("minus").onclick = () => magnify(1 / 1.2);
$("grid").onclick = () => {
  showGrid = !showGrid;
  interfaceState();
};
$("build").onclick = () => choose(part);
$("erase").onclick = () => {
  mode = "erase";
  noticeUntil = 0;
  interfaceState();
};
$("rotate").onclick = () => {
  rot = (rot + 1) % 4;
  choose(part);
};
$("undo").onclick = () => {
  future.push(layout);
  layout = past.pop();
  draw();
  tone(340);
};
$("redo").onclick = () => {
  past.push(layout);
  layout = future.pop();
  draw();
  tone(460);
};
const dialog = document.querySelector("dialog");
function pop(title, html) {
  dialog.querySelector("h2").textContent = title;
  dialog.querySelector("section").innerHTML = html;
  dialog.showModal();
}
$("help").onclick = () =>
  pop(
    "Builder’s field guide",
    "<b>Build</b> · Pick a part, then click or tap a tile. Drag with a mouse to paint. Stack on a wall, deck or block. The keep is fixed.<p><b>Camera</b> · Right-drag or swipe to orbit. Scroll to zoom. Shift-drag to pan. Q / E turn the view.</p><p><b>Tools</b> · R rotates a part. X removes pieces, B builds and G toggles the grid. Ctrl Z / Y undo and redo.</p><b>Try it</b> · Stack two blocks and remove the bottom one. Test build runs gravity. Shake ground tests how the structure handles sideways motion. Restore brings your design back.<p>" +
      (saved
        ? "Changes save automatically in this browser."
        : "Storage unavailable. Keep this tab open.") +
      "</p>",
  );
$("layouts").onclick = () => {
  pop(
    "Choose a layout",
    'The keep stays in place. Undo restores your last design.<button id="starter">Starter castle</button><button id="empty">Clear to keep</button>',
  );
  for (const id of ["starter", "empty"])
    $(id).onclick = () => {
      change(id === "starter" ? starter() : []);
      dialog.close();
    };
};
$("close").onclick = () => dialog.close();
addEventListener("keydown", (e) => {
  if (dialog.open || drag) return;
  const k = e.key.toLowerCase();
  const id =
    e.ctrlKey || e.metaKey
      ? { z: e.shiftKey ? "redo" : "undo", y: "redo" }[k]
      : {
          b: "build",
          r: "rotate",
          x: "erase",
          g: "grid",
          q: "left",
          e: "right",
          "+": "plus",
          "-": "minus",
        }[k];
  if (id) {
    e.preventDefault();
    $(id).click();
  }
});
function gravity() {
  const world = new R.World({ x: 0, y: -9.81, z: 0 });
  world.createCollider(
    R.ColliderDesc.cuboid(45, 0.5, 45).setTranslation(0, -0.5, 0),
  );
  world.createCollider(
    R.ColliderDesc.cuboid(2, 2, 1.6).setTranslation(0, 2, 0),
  );
  const pieces = placed.children.map((obj) => {
    const { type, x, y, z } = obj.userData.p,
      [w, d, h] = specs[type];
    const body = world.createRigidBody(
      R.RigidBodyDesc.dynamic()
        .setTranslation(x * 2, y + h / 2, z * 2)
        .setRotation(obj.quaternion),
    );
    const collider =
      type === "Tower"
        ? R.ColliderDesc.cylinder(h / 2, 0.96)
        : R.ColliderDesc.cuboid(w / 2 - 0.006, h / 2, d / 2 - 0.006);
    world.createCollider(
      collider.setFriction(0.8).setDensity(specs[type][3] ? 2 : 0.6),
      body,
    );
    return { body, obj, h, origin: obj.position.clone(), moved: false };
  });
  return { world, pieces, fallen: 0, shaking: 0 };
}
$("shake").onclick = () => {
  if (!sim || sim.shaking) return;
  sim.shaking = 108;
  for (const { body } of sim.pieces) body.wakeUp();
  $("shake").disabled = true;
  hint();
  tone(88, 0.8, "triangle");
};
function step() {
  if (sim.shaking) {
    // In the ground's reference frame a lateral acceleration acts on every body.
    const t = (108 - sim.shaking) / 60;
    sim.shaking--;
    sim.world.gravity.x = sim.shaking ? 13 * Math.sin(t * 8) : 0;
    sim.world.gravity.z = sim.shaking ? 5 * Math.sin(t * 11) : 0;
    if (!sim.shaking) {
      $("shake").disabled = false;
      hint();
    }
  }
  sim.world.step();
}
$("test").onclick = () => {
  noticeUntil = 0;
  marker.visible = false;
  if (sim) {
    sim.world.free();
    sim = null;
    draw();
    tone(560);
  } else {
    sim = gravity();
    interfaceState();
    tone(165, 0.27, "triangle");
  }
};
let last = 0,
  acc = 0;
const offset = new T.Vector3();
function frame(t) {
  if (sim) {
    acc += Math.min((t - last) / 1000, 0.1);
    while (acc >= 1 / 60) {
      step();
      acc -= 1 / 60;
    }
    for (const item of sim.pieces) {
      const { body, obj, h, origin } = item;
      obj.quaternion.copy(body.rotation());
      obj.position
        .copy(body.translation())
        .add(offset.set(0, -h / 2, 0).applyQuaternion(obj.quaternion));
      if (!item.moved && origin.distanceTo(obj.position) > 0.2) {
        item.moved = true;
        sim.fallen++;
        hint();
        tone(97, 0.2, "triangle");
      }
    }
  }
  last = t;
  water(t, camera);
  renderer.render(scene, camera);
}
let water;
async function boot() {
  const [glb] = await Promise.all([
    new GLTFLoader().loadAsync("./greenwood.glb"),
    R.init(),
  ]);
  for (const child of glb.scene.children) kit[child.name] = batch(child);
  const previewMat = new T.MeshBasicMaterial({
    color: 0xfff6ad,
    transparent: true,
    opacity: 0.58,
  });
  for (const type of names) {
    const g = (ghosts[type] = kit[type].clone());
    g.traverse((m) => {
      if (m.isMesh) {
        m.material = previewMat;
        m.castShadow = false;
      }
    });
    scene.add(g);
    g.visible = false;
  }
  water = valley(scene, kit);
  scene.add(kit.Keep);
  for (const b of document.querySelectorAll("button[title]"))
    b.setAttribute("aria-label", b.title);
  soundIcon();
  thumbnails();
  draw();
  renderer.setAnimationLoop(frame);
  $("loading").remove();
}
boot().catch((e) => {
  $("loading").textContent = "Could not load Greenwood. " + e.message;
  console.error(e);
});
