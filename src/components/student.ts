import * as T from 'three';

export function seatStudent(scene: T.Scene) {
  const student = new T.Group();
  student.name = 'wave';
  student.position.set(0, 0, -13.78);
  scene.add(student);
  const skin = '#b86e45',
    hair = '#211d27',
    blue = '#202b4c';
  const cloth = document.createElement('canvas');
  cloth.width = cloth.height = 64;
  const ctx = cloth.getContext('2d')!;
  ctx.fillStyle = '#e5dfd9';
  ctx.fillRect(0, 0, 64, 64);
  for (const [color, pos, width] of [
    ['#223e64bb', 5, 14],
    ['#a1243dbb', 34, 11],
    ['#334367bb', 53, 3],
  ] as const) {
    ctx.fillStyle = color;
    ctx.fillRect(pos, 0, width, 64);
    ctx.fillRect(0, pos, 64, width);
  }
  const plaid = new T.CanvasTexture(cloth);
  plaid.colorSpace = T.SRGBColorSpace;
  plaid.wrapS = plaid.wrapT = T.RepeatWrapping;
  plaid.repeat.set(12, 6);
  function oval(
    parent: T.Group,
    color: string,
    x: number,
    y: number,
    z: number,
    w: number,
    h: number,
    d: number,
  ) {
    const m = new T.Mesh(
      new T.SphereGeometry(1, 24, 16),
      new T.MeshStandardMaterial(color === 'shirt' ? { map: plaid } : { color }),
    );
    m.scale.set(w, h, d);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  const head = new T.Group();
  head.position.y = 1.78;
  student.add(head);
  oval(student, 'shirt', 0, 1.05, 0, 0.39, 0.55, 0.26);
  oval(student, skin, 0, 1.48, 0, 0.15, 0.16, 0.14);
  oval(student, blue, 0, 1.19, 0.25, 0.055, 0.27, 0.028);
  oval(head, skin, 0, 0, 0, 0.36, 0.39, 0.33);
  oval(head, hair, 0, 0.2, -0.055, 0.39, 0.29, 0.37);
  for (let i = 0; i < 7; i++)
    oval(head, hair, (i - 3) * 0.093, 0.23 + 0.025 * i, 0.2, 0.115, 0.165, 0.13).rotation.z = -0.5;
  const arm = new T.Group();
  arm.position.set(0.39, 1.14, 0.21);
  student.add(arm);
  oval(arm, skin, 0.13, 0.16, 0.15, 0.08, 0.26, 0.087).rotation.z = -0.46;
  oval(arm, skin, 0.235, 0.39, 0.15, 0.093, 0.12, 0.064);
  for (let i = 0; i < 4; i++) oval(arm, skin, 0.176 + i * 0.042, 0.49, 0.15, 0.021, 0.086, 0.029);
  oval(arm, skin, 0.147, 0.405, 0.15, 0.035, 0.074, 0.04).rotation.z = 0.6;
  oval(student, skin, -0.36, 1.03, 0.434, 0.09, 0.09, 0.27).rotation.y = 0.22;
  oval(student, skin, -0.286, 1.03, 0.71, 0.104, 0.07, 0.12);
  for (const s of [-1, 1]) {
    oval(student, blue, 0.17 * s, 0.62, 0.26, 0.144, 0.14, 0.42);
    oval(student, blue, 0.17 * s, 0.36, 0.59, 0.11, 0.34, 0.115);
    oval(student, hair, 0.17 * s, 0.088, 0.69, 0.12, 0.083, 0.23);
    oval(student, 'shirt', 0.35 * s, 1.24, 0.093, 0.13, 0.245, 0.14).rotation.z = s * 0.31;
    oval(student, '#fafafa', s * 0.095, 1.405, 0.188, 0.077, 0.116, 0.04).rotation.z = -s * 0.54;
    oval(head, skin, 0.35 * s, -0.028, 0, 0.067, 0.096, 0.06);
    oval(head, hair, 0.137 * s, 0, 0.306, 0.035, 0.054, 0.022);
    oval(head, 'white', 0.137 * s - 0.01, 0.019, 0.328, 0.01, 0.012, 0.005);
    oval(head, hair, 0.135 * s, 0.088, 0.295, 0.069, 0.016, 0.02).rotation.z = -0.1 * s;
  }
  const smile = new T.Mesh(
    new T.TorusGeometry(0.097, 0.012, 8, 22, 1.95),
    new T.MeshBasicMaterial({ color: '#642823' }),
  );
  smile.position.set(0, -0.069, 0.307);
  smile.rotation.z = 3.74;
  head.add(smile);
  const shuttle = new T.Group();
  shuttle.position.set(0.65, 0.999, -12.73);
  shuttle.name = 'play';
  scene.add(shuttle);
  oval(shuttle, blue, 0, 0.02, 0, 0.077, 0.077, 0.077);
  const skirt = new T.Mesh(
    new T.CylinderGeometry(0.16, 0.062, 0.24, 14, 1, true),
    new T.MeshLambertMaterial({ color: '#faffef', side: T.DoubleSide }),
  );
  skirt.position.y = 0.179;
  shuttle.add(skirt);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    oval(shuttle, '#d9f342', Math.sin(a) * 0.15, 0.285, Math.cos(a) * 0.15, 0.02, 0.052, 0.02);
  }
  return (time: number, waving: boolean) => {
    arm.rotation.z = waving ? 0.35 + 0.47 * Math.sin(time * 12) : -0.13;
    head.rotation.z = waving ? 0.12 * Math.sin(time * 6) : 0.04;
    head.rotation.y = 0.09 * Math.sin(time * 2);
    shuttle.rotation.y = time;
  };
}
