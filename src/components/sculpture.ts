import {
  Mesh,
  OrthographicCamera,
  Scene,
  ShaderMaterial,
  SphereGeometry,
  TorusKnotGeometry,
  WebGLRenderer,
} from 'three';

// Reflected studio strips and a tinted interior with a bright refractive rim.
const materialOptions = {
  vertexShader: `
    varying vec3 n;
    varying vec3 p;
    void main(){
      n = normalMatrix * normal;
      vec4 pos = modelViewMatrix * vec4(position,1.);
      p = pos.xyz;
      gl_Position = projectionMatrix * pos;
    }`,
  fragmentShader: `
    varying vec3 n;
    varying vec3 p;
    void main(){
      vec3 N = normalize(n);
      vec3 R = reflect(vec3(0.,0.,-1.),N);
      float edge = 1. - max(0.,N.z);
      float hue = p.x*.95 + p.y*1.3 + R.x + .6*R.y;
      vec3 color = mix(vec3(.23,.18,.96),vec3(.29,.89,1.),.5+.5*sin(hue));
      color = mix(color,vec3(1.,.57,.95),smoothstep(.35,1.,cos(hue*1.6)));
      float band = R.y+.24*R.x+.22*sin(3.*R.z+p.x);
      color = mix(color,vec3(.96,.96,1.),.72*pow(abs(cos(band*3.)),4.));
      color *= 1.6+.12*p.z;
      color *= 1.-.6*exp(-abs(edge-.6)*12.);
      color += .85*exp(-abs(band-.61)*40.)+.72*exp(-abs(band+.8)*65.);
      color += .72*pow(max(0.,dot(R,normalize(vec3(-.6,.65,.5)))),14.);
      color += .75*smoothstep(.66,.94,edge);
      gl_FragColor = vec4(color,1.);
    }`,
};

export function mount(canvas: HTMLCanvasElement) {
  const renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
  const camera = new OrthographicCamera(-2.25, 2.25, 2.25, -2.25, 0.1, 20);
  camera.position.z = 6;
  const scene = new Scene();
  const material = new ShaderMaterial(materialOptions);
  const geometry = new TorusKnotGeometry(1.04, 0.365, 300, 48, 2, 3);
  const knot = new Mesh(geometry, material);
  scene.add(knot);
  const sphere = new SphereGeometry(1, 40, 32);
  for (const [x, y, r] of [
    [-1.55, 1.26, 0.18],
    [1.52, -1.15, 0.26],
    [1.68, 1.19, 0.085],
    [-1.83, -0.68, 0.09],
  ]) {
    const bead = new Mesh(sphere, material);
    bead.scale.setScalar(r);
    bead.position.set(x, y, 0);
    scene.add(bead);
  }
  let pitch = 0.35,
    yaw = -0.28,
    time = 0,
    previous = 0;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function draw() {
    knot.rotation.set(
      pitch + 0.14 * Math.sin(time),
      yaw + 0.22 * Math.sin(0.7 * time),
      0.56 + 0.11 * Math.cos(time),
    );
    knot.position.y = 0.045 * Math.sin(1.3 * time);
    renderer.render(scene, camera);
    canvas.classList.add('ready');
  }
  const resize = new ResizeObserver(() => {
    const size = Math.min(1200, canvas.clientWidth * devicePixelRatio);
    renderer.setSize(size, size, false);
    draw();
  });
  resize.observe(canvas);
  const visible = new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(
      entry.isIntersecting
        ? (now) => {
            if (reduced.matches || now - previous < 32) return;
            time += Math.min(now - previous, 60) * 0.00075;
            previous = now;
            draw();
          }
        : null,
    );
  });
  visible.observe(canvas);
  let x = 0,
    y = 0;
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    x = e.clientX;
    y = e.clientY;
  };
  canvas.onpointermove = (e) => {
    if (!canvas.hasPointerCapture(e.pointerId)) return;
    yaw += (e.clientX - x) * 0.012;
    pitch += (e.clientY - y) * 0.012;
    x = e.clientX;
    y = e.clientY;
    draw();
  };
  canvas.onkeydown = (e) => {
    if (!e.key.startsWith('Arrow')) return;
    e.preventDefault();
    yaw += e.key === 'ArrowLeft' ? -0.2 : e.key === 'ArrowRight' ? 0.2 : 0;
    pitch += e.key === 'ArrowUp' ? -0.2 : e.key === 'ArrowDown' ? 0.2 : 0;
    draw();
  };
  return () => {
    canvas.onpointerdown = canvas.onpointermove = canvas.onkeydown = null;
    resize.disconnect();
    visible.disconnect();
    renderer.setAnimationLoop(null);
    geometry.dispose();
    sphere.dispose();
    material.dispose();
    renderer.dispose();
  };
}
