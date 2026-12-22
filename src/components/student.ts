import * as T from 'three';

export function seatStudent(scene: T.Scene) {
  const student = new T.Group();
  student.name = 'wave';
  student.position.set(0, 0, -13.78);
  scene.add(student);
  const skin = '#d58a58',
    hair = '#201a27',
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
  head.position.y = 1.84;
  student.add(head);
  oval(student, 'shirt', 0, 1.05, 0, 0.39, 0.55, 0.26);
  oval(student, skin, 0, 1.48, 0, 0.15, 0.16, 0.14);
  oval(student, blue, 0, 1.19, 0.25, 0.055, 0.27, 0.028);
  // A tapered jaw and swept fringe, with the eyes and frames following the head.
  const face = oval(head, skin, 0, 0, 0, 0.34, 0.405, 0.325);
  const points = face.geometry.attributes.position;
  for (let i = 0; i < points.count; i++) {
    const y = points.getY(i);
    points.setX(i, points.getX(i) * (1 + 0.16 * Math.min(y, 0)));
  }
  face.geometry.computeVertexNormals();
  oval(head, hair, 0, 0.124, -0.095, 0.376, 0.357, 0.316);
  oval(head, hair, -0.083, 0.295, 0.085, 0.309, 0.174, 0.256).rotation.z = 0.38;
  oval(head, hair, 0.19, 0.263, 0.045, 0.166, 0.157, 0.224).rotation.z = -0.46;
  for (let i = 0; i < 4; i++) {
    const lock = oval(
      head,
      i % 2 ? '#2d2231' : hair,
      -0.108 + i * 0.036,
      0.268 + i * 0.039,
      0.23 - i * 0.025,
      0.237,
      0.057,
      0.108,
    );
    lock.rotation.z = 0.47;
  }
  oval(head, '#ce744d', 0, -0.074, 0.323, 0.039, 0.036, 0.035);
  oval(head, hair, 0, -0.006, 0.366, 0.048, 0.011, 0.012);
  const eyes: T.Group[] = [];
  for (const side of [-1, 1]) {
    const glasses = new T.Group();
    glasses.position.set(side * 0.14, -0.018, 0.325);
    glasses.rotation.y = side * 0.24;
    head.add(glasses);
    const rim = new T.Mesh(
      new T.TorusGeometry(0.114, 0.012, 8, 48),
      new T.MeshStandardMaterial({ color: '#1b283c', metalness: 0.18 }),
    );
    rim.scale.y = 0.86;
    glasses.add(rim);
    oval(glasses, '#efb655', side * 0.119, 0, 0, 0.021, 0.013, 0.016);
    oval(head, hair, side * 0.29, -0.012, 0.144, 0.012, 0.013, 0.18).rotation.y = -side * 0.36;
    const eye = new T.Group();
    eye.position.set(side * 0.133, -0.02, 0.296);
    eye.rotation.y = 0.36 * side;
    eyes.push(eye);
    head.add(eye);
    oval(eye, '#fffaf2', 0, 0, 0, 0.059, 0.047, 0.016);
    oval(eye, '#4b271b', -side * 0.007, 0, 0.014, 0.037, 0.043, 0.016);
    oval(eye, '#17131b', -side * 0.007, 0.003, 0.024, 0.026, 0.03, 0.009);
    oval(eye, 'white', -0.013, 0.018, 0.034, 0.011, 0.012, 0.005);
    oval(head, hair, side * 0.137, 0.097, 0.282, 0.078, 0.017, 0.016).rotation.z = -side * 0.1;
    oval(head, '#b26046', side * 0.343, -0.045, 0, 0.026, 0.059, 0.034);
    oval(head, hair, side * 0.315, 0.135, 0, 0.043, 0.134, 0.092);
  }
  // Blazer, lapels, school badge and tie knot.
  for (const side of [-1, 1]) {
    oval(student, blue, side * 0.258, 1.157, 0.05, 0.169, 0.367, 0.233).rotation.z = -side * 0.12;
    oval(student, '#354669', side * 0.163, 1.27, 0.252, 0.056, 0.228, 0.027).rotation.z = -side * 0.39;
  }
  oval(student, '#982342', 0, 1.287, 0.275, 0.04, 0.151, 0.025);
  oval(student, '#aa2d48', 0, 1.408, 0.263, 0.065, 0.057, 0.036);
  oval(student, '#f2c765', 0.256, 1.204, 0.284, 0.054, 0.063, 0.014);
  oval(student, '#842b3e', 0.256, 1.206, 0.297, 0.035, 0.043, 0.007);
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
    oval(student, blue, 0.35 * s, 1.24, 0.093, 0.13, 0.245, 0.14).rotation.z = s * 0.31;
    oval(student, '#fafafa', s * 0.095, 1.405, 0.235, 0.077, 0.116, 0.04).rotation.z = -s * 0.54;
    oval(head, skin, 0.35 * s, -0.028, 0, 0.067, 0.096, 0.06);
  }
  const smile = new T.Mesh(
    new T.TorusGeometry(0.091, 0.011, 8, 22, 1.95),
    new T.MeshBasicMaterial({ color: '#642823' }),
  );
  smile.position.set(0, -0.074, 0.294);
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
    for (const eye of eyes) eye.scale.y = waving ? 1 - 0.92 * Math.exp(-Math.pow((time - 0.84) * 21, 2)) : 1;
    arm.rotation.z =
      -0.13 + (waving ? Math.sin((time * Math.PI) / 1.8) * (0.49 + 0.44 * Math.sin(time * 12)) : 0);
    head.rotation.z = waving ? 0.12 * Math.sin(time * 6) : 0.04;
    head.rotation.y = 0.09 * Math.sin(time * 2);
    shuttle.rotation.y = time;
  };
}
