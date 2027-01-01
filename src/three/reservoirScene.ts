import {
  BoxGeometry,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  CylinderGeometry,
  DirectionalLight,
  DoubleSide,
  Group,
  HemisphereLight,
  IcosahedronGeometry,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NeutralToneMapping,
  Object3D,
  PCFSoftShadowMap,
  PerspectiveCamera,
  Plane,
  PlaneGeometry,
  Quaternion,
  Raycaster,
  Scene,
  ShaderMaterial,
  SRGBColorSpace,
  Vector2,
  Vector3,
  Vector4,
  WebGLRenderer,
  type Material,
} from "three";
import { build, keys, sectionProgress, view } from "./timeline";

// World units are roughly two metres. The block is cut open at z = 0.
const LEFT = -6.2;
const RIGHT = 7.6;
const BACK = -9;
const BOTTOM = -3.4;
const BASIN_X = -1;
const HALF_FLOOR = 1.9;
const DEPTH = 2; // banks slope 1:1, so the rim is this much wider than the floor
const FLOOR_BACK = -5;
const RIM_HALF = HALF_FLOOR + DEPTH;
const RIM_BACK = FLOOR_BACK - DEPTH;
const ROAD_X = 5.5;
const STONE = 0.14;
const DROPS = 6;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

const seeded = (seed: number) => () => {
  seed = (seed * 16807) % 2147483647;
  return (seed - 1) / 2147483646;
};

const standard = (color: string, roughness = 0.9) => new MeshStandardMaterial({ color, roughness });

/** Full excavation depth at a point, 0 outside the basin. */
const basinDepth = (x: number, z: number) =>
  Math.min(clamp01((RIM_HALF - Math.abs(x - BASIN_X)) / DEPTH), clamp01((z - RIM_BACK) / DEPTH)) * DEPTH;

const strataTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 256;
  const ctx = canvas.getContext("2d")!;
  const random = seeded(11);
  const layers: [number, string][] = [
    [0, "#d8b98c"],
    [0.13, "#c39c6e"],
    [0.34, "#e0c9a2"],
    [0.47, "#ab8059"],
    [0.74, "#886246"],
  ];
  layers.forEach(([top, color], i) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 256);
    for (let x = 0; x <= 1024; x += 8) {
      const wobble = i === 0 ? 0 : Math.sin(x * 0.011 + i * 2) * 4 + Math.sin(x * 0.037 + i) * 2;
      ctx.lineTo(x, top * 256 + wobble);
    }
    ctx.lineTo(1024, 256);
    ctx.fill();
  });
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = random() > 0.5 ? "rgba(70,40,20,.16)" : "rgba(255,240,215,.2)";
    const size = 1 + random() * 3;
    ctx.fillRect(random() * 1024, random() * 256, size * 1.6, size);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 4;
  return texture;
};

const shadowTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const gradient = ctx.createRadialGradient(64, 64, 8, 64, 64, 64);
  gradient.addColorStop(0, "rgba(30,48,70,.5)");
  gradient.addColorStop(1, "rgba(30,48,70,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 128, 128);
  return new CanvasTexture(canvas);
};

const createGround = (light: boolean) => {
  const columns = Math.round((RIGHT - LEFT) / 0.1);
  const rows = Math.round(-BACK / (light ? 0.5 : 0.2)); // both steps land on the edges of the basin
  const top = new PlaneGeometry(RIGHT - LEFT, -BACK, columns, rows);
  top.rotateX(-Math.PI / 2);
  top.translate((LEFT + RIGHT) / 2, 0, BACK / 2);
  const position = top.attributes.position as BufferAttribute;
  const count = position.count;
  const colors = new BufferAttribute(new Float32Array(count * 3), 3);
  top.setAttribute("color", colors);

  const random = seeded(5);
  const full = new Float32Array(count);
  const bumps = new Float32Array(count);
  const grain = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const x = position.getX(i);
    const z = position.getZ(i);
    full[i] = basinDepth(x, z);
    const fromRoad = clamp01((Math.abs(x - ROAD_X) - 1.3) * 2);
    const fromRim = clamp01(Math.max(Math.abs(x - BASIN_X) - RIM_HALF - 0.3, RIM_BACK - 0.3 - z) * 2);
    // Flat at the sides, where the block meets its straight-topped side walls.
    const fromSides = clamp01(Math.min(x - LEFT, RIGHT - x) * 2.5);
    bumps[i] = (Math.sin(x * 2.1 + z) * 0.05 + Math.sin(z * 3.3 - x * 1.3) * 0.04 + 0.05) * fromRoad * fromRim * fromSides;
    grain[i] = 0.93 + random() * 0.1 + Math.sin(x * 1.7 + z * 2.3) * 0.03;
  }

  const sand = new Color("#e0bb86");
  const soil = new Color("#b98552");
  const mortar = new Color("#a79d90");
  const color = new Color();

  const columnsCount = columns + 1;
  const faceCount = columnsCount * 2;
  const face = new BufferGeometry();
  const facePosition = new BufferAttribute(new Float32Array(faceCount * 3), 3);
  const faceUv = new BufferAttribute(new Float32Array(faceCount * 2), 2);
  const faceNormal = new BufferAttribute(new Float32Array(faceCount * 3), 3);
  const index: number[] = [];
  for (let c = 0; c < columnsCount; c++) {
    const x = LEFT + c * 0.1;
    facePosition.setXYZ(c, x, 0, 0);
    facePosition.setXYZ(c + columnsCount, x, BOTTOM, 0);
    faceUv.setXY(c, c / columns, 1);
    faceUv.setXY(c + columnsCount, c / columns, 0);
    faceNormal.setXYZ(c, 0, 0, 1);
    faceNormal.setXYZ(c + columnsCount, 0, 0, 1);
    if (c < columns) index.push(c, c + columnsCount, c + 1, c + 1, c + columnsCount, c + columnsCount + 1);
  }
  face.setAttribute("position", facePosition);
  face.setAttribute("uv", faceUv);
  face.setAttribute("normal", faceNormal);
  face.setIndex(index);

  let lastDig = -1;
  let lastStone = -1;
  const pose = (dig: number, stone: number) => {
    if (Math.abs(dig - lastDig) < 1e-4 && Math.abs(stone - lastStone) < 1e-4) return;
    const moved = dig !== lastDig;
    lastDig = dig;
    lastStone = stone;
    for (let i = 0; i < count; i++) {
      const depth = Math.min(full[i], dig * DEPTH);
      const y = bumps[i] - depth;
      position.setY(i, y);
      color.copy(sand).lerp(soil, clamp01(depth * 1.6));
      // Bedding goes down just ahead of the stones, from the floor upwards.
      if (full[i] > 0) color.lerp(mortar, clamp01((stone * 1.5 - (1 - full[i] / DEPTH)) * 5));
      colors.setXYZ(i, color.r * grain[i], color.g * grain[i], color.b * grain[i]);
      const c = i - (count - columnsCount);
      if (c >= 0) {
        facePosition.setY(c, y);
        faceUv.setY(c, (y - BOTTOM) / -BOTTOM);
      }
    }
    colors.needsUpdate = true;
    if (!moved) return;
    position.needsUpdate = true;
    facePosition.needsUpdate = true;
    faceUv.needsUpdate = true;
    top.computeVertexNormals();
  };

  const group = new Group();
  const topMesh = new Mesh(top, new MeshStandardMaterial({ vertexColors: true, roughness: 1 }));
  topMesh.receiveShadow = true;
  topMesh.castShadow = true;
  const strata = new MeshStandardMaterial({ map: strataTexture(), roughness: 1 });
  const side = new Mesh(new PlaneGeometry(-BACK, -BOTTOM), strata);
  side.rotation.y = Math.PI / 2;
  side.position.set(RIGHT, BOTTOM / 2, BACK / 2);
  const otherSide = side.clone();
  otherSide.rotation.y = -Math.PI / 2;
  otherSide.position.x = LEFT;
  group.add(topMesh, new Mesh(face, strata), side, otherSide);
  return { group, pose };
};

const createStones = () => {
  const random = seeded(23);
  const courses = 8;
  const slope = Math.SQRT1_2;
  const height = (DEPTH * Math.SQRT2) / courses;
  const laid: { at: Vector3; turn: Quaternion; normal: Vector3; length: number; order: number }[] = [];
  const basis = new Matrix4();

  const bank = (
    along: Vector3,
    up: Vector3,
    normal: Vector3,
    start: (v: number) => Vector3,
    length: (v: number) => number,
  ) => {
    basis.makeBasis(along, up, normal);
    const turn = new Quaternion().setFromRotationMatrix(basis);
    for (let j = 0; j < courses; j++) {
      const v = (j + 0.5) / courses;
      const total = length(v);
      const n = Math.round(total / 0.46);
      const offset = j % 2 ? 0.5 : 0;
      for (let i = 0; i < n + (offset ? 1 : 0); i++) {
        const from = Math.max(0, (i - offset) / n);
        const to = Math.min(1, (i + 1 - offset) / n);
        laid.push({
          at: start(v)
            .addScaledVector(along, ((from + to) / 2) * total)
            .addScaledVector(normal, STONE * (0.4 + random() * 0.2)),
          turn,
          normal,
          length: (to - from) * total - 0.035,
          order: v * 0.86 + random() * 0.1,
        });
      }
    }
  };

  bank(
    new Vector3(1, 0, 0),
    new Vector3(0, slope, -slope),
    new Vector3(0, slope, slope),
    (v) => new Vector3(BASIN_X - HALF_FLOOR - v * DEPTH, -DEPTH + v * DEPTH, FLOOR_BACK - v * DEPTH),
    (v) => (HALF_FLOOR + v * DEPTH) * 2,
  );
  bank(
    new Vector3(0, 0, -1),
    new Vector3(-slope, slope, 0),
    new Vector3(slope, slope, 0),
    (v) => new Vector3(BASIN_X - HALF_FLOOR - v * DEPTH, -DEPTH + v * DEPTH, -0.01),
    (v) => -FLOOR_BACK + v * DEPTH,
  );
  bank(
    new Vector3(0, 0, 1),
    new Vector3(slope, slope, 0),
    new Vector3(-slope, slope, 0),
    (v) => new Vector3(BASIN_X + HALF_FLOOR + v * DEPTH, -DEPTH + v * DEPTH, FLOOR_BACK - v * DEPTH),
    (v) => -FLOOR_BACK + v * DEPTH - 0.01,
  );

  const mesh = new InstancedMesh(new BoxGeometry(1, height - 0.035, STONE), standard("#ffffff", 0.95), laid.length);
  const tones = ["#cdb9a2", "#bfa792", "#d8c8b3", "#b39c8a", "#c7b4a6"];
  const tone = new Color();
  laid.forEach((_, i) => mesh.setColorAt(i, tone.set(tones[Math.floor(random() * tones.length)])));
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;

  const dummy = new Object3D();
  let last = -1;
  const pose = (amount: number) => {
    if (Math.abs(amount - last) < 1e-4) return;
    last = amount;
    mesh.visible = amount > 0.001;
    laid.forEach((stone, i) => {
      const t = clamp01((amount * 1.14 - stone.order) / 0.14);
      const settle = 1 - (1 - t) ** 3;
      dummy.position.copy(stone.at).addScaledVector(stone.normal, (1 - settle) * 1.1);
      dummy.quaternion.copy(stone.turn);
      const size = t === 0 ? 0 : mix(0.5, 1, settle);
      dummy.scale.set(stone.length * size, size, size);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  };
  return { mesh, pose };
};

const box = (material: Material, w: number, h: number, d: number, x = 0, y = 0, z = 0) => {
  const mesh = new Mesh(new BoxGeometry(w, h, d), material);
  mesh.position.set(x, y, z);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
};

const createRim = () => {
  const group = new Group();
  const concrete = standard("#c3c1ba", 0.8);
  const wide = 0.36;
  const tall = 0.42;
  const walls = [
    box(concrete, wide, tall, -RIM_BACK + wide, BASIN_X - RIM_HALF - wide / 2, tall / 2, (RIM_BACK - wide) / 2 + 0.01),
    box(concrete, wide, tall, -RIM_BACK + wide, BASIN_X + RIM_HALF + wide / 2, tall / 2, (RIM_BACK - wide) / 2 + 0.01),
    box(concrete, RIM_HALF * 2, tall, wide, BASIN_X, tall / 2, RIM_BACK - wide / 2),
  ];
  const floor = box(concrete, HALF_FLOOR * 2, 0.1, -FLOOR_BACK, BASIN_X, -DEPTH + 0.05, FLOOR_BACK / 2 + 0.005);

  // Fence posts and two rails, as on the finished sites.
  const green = standard("#2f6b4a", 0.6);
  const fence = new Group();
  const leftX = BASIN_X - RIM_HALF - wide / 2;
  const rightX = BASIN_X + RIM_HALF + wide / 2;
  const backZ = RIM_BACK - wide / 2;
  const spots: [number, number][] = [];
  for (let z = -0.3; z > backZ + 0.4; z -= 1.15) spots.push([leftX, z], [rightX, z]);
  for (let i = 0; i <= 7; i++) spots.push([mix(leftX, rightX, i / 7), backZ]);
  const posts = new InstancedMesh(new CylinderGeometry(0.028, 0.028, 0.75, 6), green, spots.length);
  const matrix = new Matrix4();
  spots.forEach(([x, z], i) => posts.setMatrixAt(i, matrix.makeTranslation(x, 0.375, z)));
  posts.castShadow = true;
  fence.add(posts);
  [0.4, 0.68].forEach((y) =>
    fence.add(
      box(green, 0.016, 0.016, -backZ - 0.3, leftX, y, (backZ - 0.3) / 2),
      box(green, 0.016, 0.016, -backZ - 0.3, rightX, y, (backZ - 0.3) / 2),
      box(green, rightX - leftX, 0.016, 0.016, BASIN_X, y, backZ),
    ),
  );
  group.add(...walls, floor, fence);

  const pose = (rim: number, stone: number) => {
    const rise = clamp01(rim / 0.65);
    walls.forEach((wall) => {
      wall.visible = rise > 0.001;
      wall.scale.y = Math.max(0.001, rise);
      wall.position.y = (tall * rise) / 2;
    });
    floor.visible = stone > 0.02;
    floor.scale.z = Math.max(0.001, clamp01(stone / 0.25));
    floor.position.z = FLOOR_BACK + (-FLOOR_BACK * floor.scale.z) / 2 + 0.005;
    const up = clamp01((rim - 0.6) / 0.4);
    fence.visible = up > 0.001;
    fence.scale.y = Math.max(0.001, up);
    fence.position.y = tall;
  };
  return { group, pose };
};

const createWater = () => {
  const drops = Array.from({ length: DROPS }, () => new Vector4(0, 0, -100, 0));
  const uniforms = {
    uTime: { value: 0 },
    uEdge: { value: new Vector2(1, -1) },
    uDrops: { value: drops },
    uSun: { value: new Vector3(-0.45, 0.75, -0.48).normalize() },
    uFade: { value: 1 },
  };
  const material = new ShaderMaterial({
    uniforms,
    transparent: true,
    vertexShader: /* glsl */ `
      varying vec3 vLocal;
      varying vec3 vEye;
      varying mat3 vTurn;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vLocal = position * vec3(length(modelMatrix[0].xyz), 1.0, length(modelMatrix[2].xyz));
        vEye = cameraPosition - world.xyz;
        vTurn = mat3(normalize(modelMatrix[0].xyz), normalize(modelMatrix[1].xyz), normalize(modelMatrix[2].xyz));
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uFade;
      uniform vec2 uEdge;
      uniform vec4 uDrops[${DROPS}];
      uniform vec3 uSun;
      varying vec3 vLocal;
      varying vec3 vEye;
      varying mat3 vTurn;
      void main() {
        vec2 q = vLocal.xz;
        vec2 slope = vec2(0.0);
        slope += vec2(0.9, 0.4) * cos(dot(q, vec2(2.3, 1.0)) + uTime * 1.1) * 0.016;
        slope += vec2(-0.5, 0.8) * cos(dot(q, vec2(-1.9, 3.1)) + uTime * 1.4) * 0.014;
        slope += vec2(0.3, -0.9) * cos(dot(q, vec2(2.1, -6.3)) + uTime * 1.9) * 0.009;
        slope += vec2(0.8, 0.6) * cos(dot(q, vec2(7.7, 5.9)) + uTime * 2.3) * 0.006;
        for (int i = 0; i < ${DROPS}; i++) {
          float age = uTime - uDrops[i].z;
          if (age < 0.0 || age > 4.0) continue;
          vec2 away = q - uDrops[i].xy;
          float r = length(away) + 0.001;
          float front = r - age * 1.5;
          slope += away / r * sin(front * 13.0) * exp(-front * front * 5.0) * exp(-age * 1.1) * 0.3;
        }
        vec3 normal = normalize(vTurn * vec3(-slope.x, 1.0, -slope.y));
        vec3 eye = normalize(vEye);
        float facing = max(dot(normal, eye), 0.0);
        float fresnel = 0.05 + 0.95 * pow(1.0 - facing, 4.0);
        float inside = min(uEdge.x - abs(q.x), q.y + uEdge.y);
        vec3 body = mix(vec3(0.20, 0.47, 0.47), vec3(0.025, 0.20, 0.27), smoothstep(0.0, 1.7, inside));
        vec3 bounce = reflect(-eye, normal);
        vec3 sky = mix(vec3(0.80, 0.88, 0.94), vec3(0.30, 0.55, 0.82), clamp(bounce.y * 1.2, 0.0, 1.0));
        vec3 color = mix(body, sky, clamp(fresnel + 0.14, 0.0, 1.0));
        color += vec3(1.0, 0.94, 0.8) * pow(max(dot(bounce, uSun), 0.0), 160.0) * 1.3;
        gl_FragColor = vec4(color, mix(0.74, 0.95, smoothstep(0.0, 1.0, inside)) * uFade);
        #include <colorspace_fragment>
      }`,
  });
  const surface = new Mesh(new PlaneGeometry(1, 1).rotateX(-Math.PI / 2), material);

  const cut = new BufferGeometry();
  const corners = new BufferAttribute(new Float32Array(12), 3);
  cut.setAttribute("position", corners);
  cut.setAttribute(
    "color",
    new BufferAttribute(new Float32Array([0.01, 0.1, 0.15, 0.01, 0.1, 0.15, 0.08, 0.36, 0.42, 0.08, 0.36, 0.42]), 3),
  );
  cut.setIndex([0, 1, 2, 1, 3, 2]);
  const section = new Mesh(
    cut,
    new MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.86, side: DoubleSide, toneMapped: false }),
  );
  section.frustumCulled = false;

  const group = new Group();
  group.add(section, surface);
  let level = -DEPTH;
  const inset = STONE * 1.35;
  const pose = (amount: number, time: number) => {
    group.visible = amount > 0.004;
    level = -DEPTH + 0.1 + amount * 1.5;
    const half = HALF_FLOOR + (level + DEPTH) - inset;
    const back = FLOOR_BACK - (level + DEPTH) + inset;
    surface.scale.set(half * 2, 1, -back);
    surface.position.set(BASIN_X, level, back / 2);
    uniforms.uEdge.value.set(half, -back / 2);
    uniforms.uTime.value = time;
    uniforms.uFade.value = clamp01(amount * 12);
    const floorHalf = HALF_FLOOR - inset + 0.1;
    corners.setXYZ(0, BASIN_X - floorHalf, -DEPTH + 0.1, 0);
    corners.setXYZ(1, BASIN_X + floorHalf, -DEPTH + 0.1, 0);
    corners.setXYZ(2, BASIN_X - half, level, 0);
    corners.setXYZ(3, BASIN_X + half, level, 0);
    corners.needsUpdate = true;
  };
  let next = 0;
  /** Starts a ripple at a point in block space, if it is on the water. */
  const ripple = (x: number, z: number) => {
    const half = HALF_FLOOR + (level + DEPTH) - inset;
    const back = FLOOR_BACK - (level + DEPTH) + inset;
    if (!group.visible || Math.abs(x - BASIN_X) > half || z < back || z > 0) return false;
    drops[next].set(x - BASIN_X, z - back / 2, uniforms.uTime.value, 0);
    next = (next + 1) % DROPS;
    return true;
  };
  return { group, pose, ripple, level: () => level };
};

const createTruck = () => {
  const truck = new Group();
  const amber = standard("#f0981a", 0.5);
  const dark = standard("#20262e", 0.7);
  const steel = standard("#dfe3e6", 0.5);
  const glass = standard("#33506b", 0.2);
  truck.add(
    box(dark, 0.62, 0.1, 2.2, 0, 0.3, 0),
    box(steel, 0.78, 0.62, 0.62, 0, 0.66, 0.78),
    box(glass, 0.7, 0.24, 0.02, 0, 0.78, 1.095),
    box(glass, 0.8, 0.22, 0.3, 0, 0.78, 0.84),
    box(amber, 0.88, 0.52, 1.42, 0, 0.64, -0.38),
    box(standard("#d6ae78"), 0.76, 0.1, 1.28, 0, 0.91, -0.38),
  );
  const wheel = new CylinderGeometry(0.2, 0.2, 0.16, 14).rotateZ(Math.PI / 2);
  const wheels = new InstancedMesh(wheel, dark, 6);
  const matrix = new Matrix4();
  [0.76, -0.38, -0.84].forEach((z, i) => {
    wheels.setMatrixAt(i * 2, matrix.makeTranslation(-0.36, 0.2, z));
    wheels.setMatrixAt(i * 2 + 1, matrix.makeTranslation(0.36, 0.2, z));
  });
  wheels.castShadow = true;
  truck.add(wheels);
  return truck;
};

const createRoad = () => {
  const group = new Group();
  const length = -BACK;
  const layers = [
    { mesh: box(standard("#9b8d7a"), 2.7, 0.3, length), y: -0.27, delay: 0 },
    { mesh: box(standard("#6f6a64"), 2.45, 0.18, length), y: -0.03, delay: 0.16 },
    { mesh: box(standard("#30353c", 0.85), 2.2, 0.1, length), y: 0.11, delay: 0.32 },
  ];
  const white = standard("#f2f0ea", 0.7);
  const lines = [-0.98, 0.98].map((x) => box(white, 0.05, 0.012, length, x, 0.164, 0));
  const dashes = Array.from({ length: 8 }, (_, i) => box(white, 0.07, 0.012, 0.6, 0, 0.164, BACK + 0.65 + i * 1.12));
  const truck = createTruck();
  group.add(...layers.map((l) => l.mesh), ...lines, ...dashes, truck);
  group.position.x = ROAD_X;

  const roll = (mesh: Mesh, t: number, lip: number) => {
    mesh.visible = t > 0.001;
    mesh.scale.z = Math.max(0.001, t);
    mesh.position.z = BACK + (length * t) / 2 + lip;
  };
  const pose = (amount: number) => {
    layers.forEach(({ mesh, y, delay }, i) => {
      mesh.position.y = y;
      roll(mesh, clamp01((amount - delay) / 0.42), 0.012 + i * 0.006);
    });
    const painted = clamp01((amount - 0.56) / 0.3);
    lines.forEach((line) => roll(line, painted, 0.02));
    dashes.forEach((dash, i) => {
      dash.visible = painted > (i + 1) / dashes.length - 0.01;
    });
    const drive = clamp01((amount - 0.6) / 0.4);
    truck.visible = drive > 0.001;
    truck.scale.setScalar(Math.max(0.001, clamp01(drive * 5)) * 1.12);
    truck.position.set(0, 0.16, mix(BACK + 1.3, -3.1, 1 - (1 - drive) ** 2));
  };
  return { group, pose };
};

const createTrees = (light: boolean) => {
  const random = seeded(42);
  const spots: [number, number, number][] = [
    [-5.6, -8.2, 1.1], [-4.3, -8.4, 0.9], [-2.9, -8.1, 1.2], [-1.4, -8.5, 0.95], [0.2, -8.2, 1.15],
    [1.7, -8.45, 0.9], [3.1, -8.1, 1], [-5.75, -6.2, 0.8], [-5.8, -3.4, 0.9], [7.15, -7.7, 0.8], [7.2, -4.6, 0.7],
  ];
  const perTree = 5;
  const blob = new IcosahedronGeometry(0.42, light ? 1 : 2);
  const position = blob.attributes.position as BufferAttribute;
  for (let i = 0; i < position.count; i++) {
    const [x, y, z] = [position.getX(i), position.getY(i), position.getZ(i)];
    const push = 1 + Math.sin(x * 17 + y * 9) * 0.09 + Math.sin(z * 15 - y * 13) * 0.08;
    position.setXYZ(i, x * push, y * push, z * push);
  }
  blob.computeVertexNormals();
  const leaves = new InstancedMesh(blob, standard("#ffffff"), spots.length * perTree);
  const trunks = new InstancedMesh(new CylinderGeometry(0.04, 0.07, 0.8, 6), standard("#6b4d36"), spots.length);
  const greens = ["#5d7a3f", "#6c8848", "#4f6c39", "#7a924f"];
  const dummy = new Object3D();
  const color = new Color();
  spots.forEach(([x, z, size], t) => {
    dummy.rotation.set(0, 0, 0);
    dummy.scale.setScalar(size);
    dummy.position.set(x, 0.4 * size, z);
    dummy.updateMatrix();
    trunks.setMatrixAt(t, dummy.matrix);
    for (let b = 0; b < perTree; b++) {
      const angle = (b / perTree) * Math.PI * 2 + random();
      const reach = b === 0 ? 0 : 0.34 * size;
      dummy.position.set(
        x + Math.cos(angle) * reach,
        (0.92 + random() * 0.18 + (b === 0 ? 0.16 : 0)) * size,
        z + Math.sin(angle) * reach,
      );
      dummy.scale.set(size, size * 0.72, size);
      dummy.rotation.y = random() * 6;
      dummy.updateMatrix();
      leaves.setMatrixAt(t * perTree + b, dummy.matrix);
      leaves.setColorAt(t * perTree + b, color.set(greens[Math.floor(random() * greens.length)]));
    }
  });
  leaves.castShadow = trunks.castShadow = true;
  const group = new Group();
  group.add(trunks, leaves);
  return group;
};

interface SceneOptions {
  canvas: HTMLCanvasElement;
  section: HTMLElement;
  /** Phones and tablets: less geometry, smaller shadows, fewer idle frames. */
  light: boolean;
  onReady: () => void;
  onLost: () => void;
}

/** Lets the page answer taps and scrolls between the heavy steps of the setup. */
const breathe = () => new Promise((resolve) => setTimeout(resolve));

/**
 * Starts the scene and resolves to a function that stops it.
 * Rejects if the device has no WebGL, or would have to draw it without a graphics chip.
 */
export const startReservoir = async ({ canvas, section, light, onReady, onLost }: SceneOptions) => {
  const pixelRatio = window.devicePixelRatio || 1;
  const renderer = new WebGLRenderer({
    canvas,
    alpha: true,
    antialias: !light || pixelRatio < 2,
    powerPreference: "high-performance",
    failIfMajorPerformanceCaveat: true,
  });
  // Reading shader logs back makes phones wait for the graphics driver.
  renderer.debug.checkShaderErrors = import.meta.env.DEV;
  renderer.toneMapping = NeutralToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;

  const scene = new Scene();
  const camera = new PerspectiveCamera(26, 1, 1, 120);
  scene.add(new HemisphereLight("#dcebfa", "#c69a66", 1.7));
  const sun = new DirectionalLight("#fff0d6", 2.9);
  sun.position.set(-9, 13, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.setScalar(light ? 1024 : 2048);
  sun.shadow.camera.left = sun.shadow.camera.bottom = -11;
  sun.shadow.camera.right = sun.shadow.camera.top = 11;
  sun.shadow.camera.far = 40;
  sun.shadow.normalBias = 0.04;
  scene.add(sun);

  await breathe();
  const ground = createGround(light);
  await breathe();
  const stones = createStones();
  await breathe();
  const rim = createRim();
  const water = createWater();
  const road = createRoad();
  const block = new Group();
  const centre = new Vector3((LEFT + RIGHT) / 2, 0, BACK / 2);
  block.position.copy(centre).negate();
  block.add(ground.group, stones.mesh, rim.group, water.group, road.group, createTrees(light));
  const turntable = new Group();
  turntable.add(block);
  const floorShadow = new Mesh(
    new PlaneGeometry(24, 18).rotateX(-Math.PI / 2),
    new MeshBasicMaterial({ map: shadowTexture(), transparent: true, depthWrite: false, toneMapped: false }),
  );
  floorShadow.position.y = BOTTOM - 0.5;
  turntable.add(floorShadow);
  scene.add(turntable);

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 0;
  let height = 0;
  let ratio = Math.min(pixelRatio, light ? 1.5 : 1.75);
  let distance = 30;
  let progress: number | null = null;
  let posed = -1;
  let time = 0;
  let last = 0;
  let raf = 0;
  let visible = true;
  let stopped = false;
  let dirty = true;
  let slow = 0;
  let seen = 0;
  let nextDrop = 1.5;
  const lean = { x: 0, y: 0, toX: 0, toY: 0 };
  const turn = { value: 0, speed: 0, dragging: false };

  const fit = () => {
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    if (!width || !height) return;
    renderer.setPixelRatio(ratio);
    renderer.setSize(width, height, false);
    const portrait = width < height * 0.95;
    camera.aspect = width / height;
    // Big enough to fill its side of the screen, never so big that it is cut off.
    const span = 2 * Math.tan((camera.fov * Math.PI) / 360);
    distance = portrait
      ? Math.max(16.5 / (span * camera.aspect), 23 / span)
      : Math.max(29.5 / (span * camera.aspect), 14 / span);
    if (portrait) camera.setViewOffset(width, height, 0, height * 0.235, width, height);
    else camera.setViewOffset(width, height, -width * 0.215, -height * 0.02, width, height);
    dirty = true;
  };

  const draw = (dt: number) => {
    const target = sectionProgress(section);
    const before = progress;
    progress = progress === null || motion.matches ? target : progress + (target - progress) * (1 - Math.exp(-dt * 7));
    if (Math.abs(target - progress) < 0.0002) progress = target;
    const p = progress;
    if (p !== posed) {
      posed = p;
      const stone = keys(p, build.stone);
      ground.pose(keys(p, build.dig), stone);
      stones.pose(stone);
      rim.pose(keys(p, build.rim), stone);
      road.pose(keys(p, build.road));
      renderer.shadowMap.needsUpdate = true;
    }
    water.pose(keys(p, build.water), time);
    if (!motion.matches && time > nextDrop) {
      nextDrop = time + 2.6;
      water.ripple(BASIN_X + Math.sin(time * 3.7) * 2.4, -3 + Math.cos(time * 2.3) * 2.2);
    }

    const ease = 1 - Math.exp(-dt * 5);
    lean.x += (lean.toX - lean.x) * ease;
    lean.y += (lean.toY - lean.y) * ease;
    if (!turn.dragging) {
      turn.value += turn.speed * dt;
      turn.speed *= Math.exp(-dt * 4);
      // Scrolling on brings the block back to the view chosen for that stage.
      if (before !== null) turn.value *= Math.exp(-Math.abs(p - before) * 22);
    }
    turn.value = Math.min(0.75, Math.max(-0.55, turn.value));
    turntable.rotation.y = keys(p, view.yaw) + turn.value + lean.x * 0.06;
    const pitch = keys(p, view.pitch) + lean.y * 0.03;
    const away = distance / keys(p, view.zoom);
    camera.position.set(0, Math.sin(pitch) * away - 0.9, Math.cos(pitch) * away);
    camera.lookAt(0, -0.9, 0);
    renderer.render(scene, camera);
  };

  const watch = (ms: number) => {
    if (++seen < 40 || ms > 250) return;
    slow = ms > 22 ? slow + 1 : Math.max(0, slow - 0.5);
    if (slow <= 30) return;
    slow = seen = 0;
    if (ratio > 0.75) {
      ratio = Math.max(0.75, ratio * 0.8);
      fit();
    } else if (ms > 40) {
      // Still under 25 frames a second at the lowest sharpness: still pictures serve this device better.
      stopped = true;
      onLost();
    }
  };

  const loop = (now: number) => {
    raf = 0;
    if (!visible || document.hidden || stopped) return;
    const ms = last ? now - last : 16;
    // Only the water moves while nobody scrolls or drags, so phones save battery at half the frames.
    const idle = light && !turn.dragging && progress !== null && Math.abs(sectionProgress(section) - progress) < 0.0005;
    if (idle && ms < 30) {
      raf = requestAnimationFrame(loop);
      return;
    }
    last = now;
    if (motion.matches) {
      if (dirty || sectionProgress(section) !== progress) {
        dirty = false;
        draw(1);
      }
    } else {
      const dt = Math.min(ms / 1000, 0.05);
      time += dt;
      draw(dt);
      if (!idle) watch(ms);
    }
    raf = requestAnimationFrame(loop);
  };
  const wake = () => {
    if (raf || stopped) return;
    last = seen = 0;
    raf = requestAnimationFrame(loop);
  };

  const raycaster = new Raycaster();
  const surface = new Plane(new Vector3(0, 1, 0));
  const pointer = new Vector2();
  const hit = new Vector3();
  const touchWater = (event: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, 1 - ((event.clientY - rect.top) / rect.height) * 2);
    raycaster.setFromCamera(pointer, camera);
    surface.constant = -water.level();
    if (raycaster.ray.intersectPlane(surface, hit)) {
      block.worldToLocal(hit);
      water.ripple(hit.x, hit.z);
    }
  };

  let startX = 0;
  let lastX = 0;
  let lastRipple = 0;
  const down = (event: PointerEvent) => {
    turn.dragging = true;
    turn.speed = 0;
    startX = lastX = event.clientX;
    canvas.setPointerCapture(event.pointerId);
  };
  const move = (event: PointerEvent) => {
    if (turn.dragging) {
      const by = (event.clientX - lastX) * 0.005;
      lastX = event.clientX;
      turn.value += by;
      turn.speed = by * 30;
      dirty = true;
    } else if (event.pointerType !== "touch" && !motion.matches) {
      lean.toX = (event.clientX / window.innerWidth) * 2 - 1;
      lean.toY = (event.clientY / window.innerHeight) * 2 - 1;
      if (event.timeStamp - lastRipple > 220) {
        lastRipple = event.timeStamp;
        touchWater(event);
      }
    }
  };
  const up = (event: PointerEvent) => {
    if (turn.dragging && event.type === "pointerup" && Math.abs(event.clientX - startX) < 6) touchWater(event);
    turn.dragging = false;
  };
  const lost = (event: Event) => {
    event.preventDefault();
    stopped = true;
    onLost();
  };

  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("webglcontextlost", lost);
  document.addEventListener("visibilitychange", wake);
  const sizes = new ResizeObserver(() => {
    fit();
    if (width && !stopped) draw(0);
  });
  sizes.observe(canvas);
  const views = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) wake();
  });
  views.observe(canvas);

  // The first frame is prepared in small steps, so none of them freezes the page.
  const showFirstFrame = async () => {
    const opening = sectionProgress(section);
    const stone = keys(opening, build.stone);
    ground.pose(keys(opening, build.dig), stone);
    await breathe();
    stones.pose(stone);
    await breathe();
    if (stopped) return;
    fit();
    await renderer.compileAsync(scene, camera);
    await breathe();
    if (stopped) return;
    renderer.render(scene, camera); // uploads everything, still without shadows
    await breathe();
    if (stopped) return;
    draw(1);
    onReady();
    wake();
  };
  void showFirstFrame();

  return () => {
    stopped = true;
    cancelAnimationFrame(raf);
    sizes.disconnect();
    views.disconnect();
    document.removeEventListener("visibilitychange", wake);
    canvas.removeEventListener("pointerdown", down);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerup", up);
    canvas.removeEventListener("pointercancel", up);
    canvas.removeEventListener("webglcontextlost", lost);
    scene.traverse((object) => {
      if (!(object instanceof Mesh)) return;
      object.geometry.dispose();
      [object.material].flat().forEach((material: Material & { map?: CanvasTexture | null }) => {
        material.map?.dispose();
        material.dispose();
      });
    });
    renderer.dispose();
  };
};
