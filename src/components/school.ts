import { seatStudent } from './student';
import * as T from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export function buildSchool(canvas: HTMLCanvasElement, refresh: () => void) {
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  const scene = new T.Scene();
  scene.background = new T.Color('#b6e4ff');
  const camera = new T.PerspectiveCamera(52, 1, 0.03, 95);
  scene.add(new T.HemisphereLight(0xfff9ef, 0xffe3dd, 1.85));
  const sun = new T.DirectionalLight(0xfff6d9, 2.1);
  sun.position.set(-5, 9, 5);
  scene.add(sun);
  const groups = new Map<string, T.BufferGeometry[]>();
  function shape(g: T.BufferGeometry, color: string, x: number, y: number, z: number) {
    if (!groups.has(color)) groups.set(color, []);
    groups.get(color)!.push(g.translate(x, y, z));
  }
  function box(color: string, x: number, y: number, z: number, w: number, h: number, d: number) {
    shape(new T.BoxGeometry(w, h, d), color, x, y, z);
  }
  function panel(texture: T.Texture, x: number, y: number, z: number, w: number, h: number) {
    texture.colorSpace = T.SRGBColorSpace;
    const mesh = new T.Mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: texture }));
    mesh.position.set(x, y, z);
    scene.add(mesh);
  }
  function sign(text: string, y: number, z: number, w: number, h: number, bg: string) {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = Math.round((1024 * h) / w);
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.fillStyle = 'white';
    ctx.font = 'bold ' + Math.round(c.height * 0.58) + 'px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 512, c.height * 0.53, 940);
    panel(new T.CanvasTexture(c), 0, y, z, w, h);
  }
  const cream = '#ffe7bf',
    red = '#bc4936',
    wood = '#cb8050',
    navy = '#253654';
  box('#90c871', 0, -0.12, 0, 100, 0.2, 100);
  box('#ecceab', 0, -0.04, 14, 4, 0.08, 28);
  box('#e4c2a5', 0, -0.04, -9, 20, 0.08, 18);
  box(cream, 0, 4.4, -8, 19, 0.2, 16);
  for (const side of [-1, 1]) {
    box(cream, side * 5.6, 3.6, 0, 8, 7.2, 0.3);
    box(red, side * 1.55, 2, 0.1, 0.44, 4, 0.8);
    box(cream, side * 5, 2, -6, 7.6, 4, 0.2);
    box(navy, side * 1.2, 1.65, -5.8, 0.16, 3.3, 0.3);
    box(cream, side * 5, 2, -11, 0.2, 5, 11);
    box('#94c1ba', side * 4.9, 0.57, -11, 0.1, 1.14, 11);
    for (const x of [3, 5.6, 8.2]) {
      for (const y of [2, 5.55]) {
        box(navy, x * side, y, 0.21, 1.9, 1.9, 0.14);
        for (const dx of [-0.44, 0.44]) box('#86b9d1', x * side + dx, y, 0.3, 0.78, 1.68, 0.08);
        box(red, x * side, y - 1, 0.35, 2.15, 0.16, 0.5);
      }
      box('#efcc86', side * x, 1.92, -5.85, 1.7, 1.45, 0.18);
      box('#35847a', side * x, 1.92, -5.74, 1.52, 1.28, 0.1);
      for (let j = 0; j < 3; j++) box('#fff6ce', side * x - 0.45 + j * 0.45, 2, -5.67, 0.32, 0.5, 0.04);
    }
    for (let i = 0; i < 5; i++) {
      const x = side * (4 + i * 0.84),
        z = 2 + i * 2.15;
      box('#935842', x, 1, z, 0.34, 2, 0.34);
      shape(new T.IcosahedronGeometry(1.36, 1), i % 2 ? '#57a876' : '#79b44f', x, 2.9, z);
      shape(new T.IcosahedronGeometry(0.93, 1), '#96c762', x - 0.52, 3.46, z + 0.2);
    }
    for (const z of [-8, -10.4, -12.8, -15.2]) {
      desk(side * 2.5, z);
      box('#a3d8ec', side * 4.84, 2.52, z, 0.08, 2, 1.76);
      box(cream, side * 4.75, 2.52, z, 0.1, 2, 0.08);
    }
  }
  box(cream, 0, 5.56, 0, 3.3, 3.4, 0.4);
  for (const y of [3.9, 7.2]) box(red, 0, y, 0.21, 19.6, 0.32, 0.75);
  box(red, 0, 5.65, 0.5, 7.7, 1.48, 0.65);
  sign('KENDRIYA VIDYALAYA', 5.65, 0.84, 7.5, 1.25, '#982d28');
  box(cream, 0, 3.86, -6, 3, 1.16, 0.3);
  sign('CLASS 8', 3.72, -5.78, 2.65, 0.78, navy);
  box(cream, 0, 2, -16, 10, 5, 0.2);
  box(wood, 0, 2.48, -15.8, 6.4, 2.58, 0.16);
  box('#20554b', 0, 2.48, -15.69, 6.15, 2.35, 0.1);
  sign('Class 8', 3.1, -15.62, 2, 0.56, '#20554b');
  for (let i = 1; i < 16; i++) box('#c69e82', 0, 0.003, -i, 10, 0.006, 0.015);
  function desk(x: number, z: number) {
    box(wood, x, 0.89, z, 1.96, 0.12, 0.98);
    box('#995034', x, 0.68, z + 0.33, 1.88, 0.32, 0.09);
    for (const dx of [-0.85, 0.85])
      for (const dz of [-0.31, 0.31]) box(navy, x + dx, 0.43, z + dz, 0.08, 0.86, 0.08);
    box(wood, x, 0.5, z - 0.84, 1.52, 0.12, 0.38);
    for (const dx of [-0.63, 0.63]) box(navy, x + dx, 0.25, z - 0.84, 0.08, 0.5, 0.08);
    box('#415ba9', x - 0.62, 0.99, z, 0.5, 0.08, 0.65);
    box('#ffefca', x - 0.62, 1.044, z, 0.46, 0.03, 0.58);
  }
  desk(0, -13);
  // Hinges sit on the jambs so the doors swing into the classroom.
  const doors = [-1, 1].map((side) => {
    const hinge = new T.Group();
    hinge.position.set(side * 1.14, 0, -6);
    scene.add(hinge);
    function slab(color: string, x: number, y: number, z: number, w: number, h: number, d: number) {
      const mesh = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshLambertMaterial({ color }));
      mesh.position.set(-side * x, y, z);
      hinge.add(mesh);
    }
    slab('#206278', 0.57, 1.62, 0, 1.14, 3.24, 0.09);
    slab('#174a60', 0.57, 0.78, 0.06, 0.88, 1.18, 0.05);
    for (const x of [0.35, 0.79]) for (const y of [1.95, 2.65]) slab('#95d7e4', x, y, 0.06, 0.39, 0.64, 0.05);
    slab('#ffb753', 1, 1.49, 0.12, 0.08, 0.32, 0.12);
    return { hinge, side };
  });
  for (const side of [-1, 1]) {
    for (const z of [-7.6, -11, -14.4]) {
      box('#fffce8', side * 2.35, 4.23, z, 2.6, 0.12, 0.25);
      box('#357175', side * 4.73, 2.55, z, 0.12, 2.16, 0.075);
    }
    for (const x of [1.52, 2, 2.48]) {
      box('#e6effa', side * x, 2.7, -15.59, 0.33, 0.52, 0.025);
      box(side < 0 ? '#efb475' : '#6b94c7', side * x, 2.84, -15.56, 0.24, 0.085, 0.02);
    }
    for (const z of [-8, -10.4, -12.8, -15.2]) {
      box('#984b31', side * 2.5, 0.94, z - 1, 1.52, 0.45, 0.09);
      for (const dx of [-0.62, 0.62]) box(navy, side * 2.5 + dx, 0.67, z - 1, 0.07, 0.7, 0.07);
    }
  }
  const animate = seatStudent(scene);
  const book = new T.Mesh(
    new T.BoxGeometry(0.54, 0.06, 0.69),
    new T.MeshLambertMaterial({ color: '#7d52ee' }),
  );
  book.position.set(-0.62, 1.09, -13);
  book.name = 'book';
  scene.add(book);
  sign('ANUBHAV', 0.744, -12.585, 1.22, 0.18, navy);
  sign('Designer & Maker', 0.56, -12.585, 1.22, 0.18, '#6a3421');
  const ray = new T.Raycaster();
  function pick(x: number, y: number) {
    ray.setFromCamera(new T.Vector2(x, y), camera);
    let obj: T.Object3D | undefined = ray.intersectObjects(scene.children, true)[0]?.object;
    while (obj && !obj.name) obj = obj.parent ?? undefined;
    return obj?.name;
  }
  let animation = 0;
  function wave() {
    cancelAnimationFrame(animation);
    const start = performance.now();
    function tick(now: number) {
      const elapsed = (now - start) / 1000;
      animate(elapsed, elapsed < 1.8);
      renderer.render(scene, camera);
      if (elapsed < 1.8) animation = requestAnimationFrame(tick);
    }
    tick(start);
  }
  // Batch static architecture by colour to keep mobile draw calls low.
  for (const [color, parts] of groups) {
    scene.add(new T.Mesh(mergeGeometries(parts), new T.MeshLambertMaterial({ color })));
    parts.forEach((part) => part.dispose());
  }
  groups.clear();
  function draw(t: number) {
    const w = canvas.clientWidth,
      h = canvas.clientHeight;
    if (!w || !h) return;
    if (camera.aspect !== w / h || canvas.width !== Math.floor(w * renderer.getPixelRatio())) {
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    }
    const narrow = Math.max(1, h / w);
    const stops = [
      [0, 15 * narrow, 4.4, 3.15],
      [0.32, 5.2, 2.05, 2.2],
      [0.52, 1.2 * narrow, 1.9, 2.24],
      [0.73, -5, 1.72, 1.65],
      [1, -13 + 2.58 * narrow, 1.89, 1.32],
    ];
    const i = stops.findIndex((s) => s[0] >= t);
    const a = stops[Math.max(i - 1, 0)],
      b = stops[i];
    const f = (t - a[0]) / (b[0] - a[0] || 1);
    const mix = (j: number) => T.MathUtils.lerp(a[j], b[j], f);
    for (const { hinge, side } of doors)
      hinge.rotation.y = -side * T.MathUtils.smoothstep(t, 0.53, 0.71) * Math.PI * 0.49;
    camera.position.set(0, mix(2), mix(1));
    camera.lookAt(0, mix(3), mix(1) - Math.max(3, 10 - 22 * t));
    renderer.render(scene, camera);
  }
  return {
    draw,
    pick,
    wave,
    dispose() {
      cancelAnimationFrame(animation);
      scene.traverse((obj) => {
        if (obj instanceof T.Mesh) {
          obj.material.map?.dispose();
          obj.material.dispose();
          obj.geometry.dispose();
        }
      });
      renderer.dispose();
    },
  };
}
