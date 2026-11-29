import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  Group,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from 'three';
import { createPlanet } from './galaxy-planet';

const vertexShader = `
  attribute float aSize;
  attribute float aPhase;
  uniform float uTime;
  uniform float uPixelRatio;
  varying float vGlow;
  varying float vShade;

  void main() {
    vec4 viewPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewPosition;
    gl_PointSize = max(1.0, aSize * uPixelRatio * (13.0 / -viewPosition.z));
    vGlow = 0.7 + 0.3 * sin(uTime * 1.35 + aPhase);
    vShade = 0.5 + 0.5 * cos(aPhase);
  }
`;

const fragmentShader = `
  uniform vec3 uStar;
  uniform vec3 uAccent;
  uniform float uOpacity;
  varying float vGlow;
  varying float vShade;

  void main() {
    float distanceFromCenter = length(gl_PointCoord - vec2(0.5));
    float light = (1.0 - smoothstep(0.03, 0.25, distanceFromCenter)) * 0.72
                + (1.0 - smoothstep(0.08, 0.5, distanceFromCenter)) * 0.38;
    gl_FragColor = vec4(mix(uStar, uAccent, vShade), light * vGlow * uOpacity);
    #include <colorspace_fragment>
  }
`;

interface GalaxyMotion {
  setActive(active: boolean): void;
  dispose(): void;
}

function createDust(count: number, orbit: boolean) {
  const positions: number[] = [];
  const sizes: number[] = [];
  const phases: number[] = [];

  for (let index = 0; index < count; index++) {
    if (orbit) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 2.15 + index % 2 * .9 + Math.random() * .55;
      positions.push(Math.cos(angle) * radius, Math.sin(angle) * radius, (Math.random() - .5) * .9);
      sizes.push(1.6 + Math.random() * 4);
    } else {
      positions.push((Math.random() - .5) * 13, (Math.random() - .5) * 13, (Math.random() - .5) * 5.5);
      sizes.push(1.3 + Math.random() * 3);
    }
    phases.push(Math.random() * Math.PI * 2);
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3));
  geometry.setAttribute('aSize', new Float32BufferAttribute(sizes, 1));
  geometry.setAttribute('aPhase', new Float32BufferAttribute(phases, 1));
  return geometry;
}

export function mountGalaxy(canvas: HTMLCanvasElement): GalaxyMotion | undefined {
  const sceneLayer = canvas.parentElement;
  const header = sceneLayer?.parentElement;
  if (!sceneLayer || !header) return;

  const context = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    powerPreference: 'low-power',
  });
  if (!context) return;

  const renderer = new WebGLRenderer({ canvas, context, alpha: true });
  renderer.setClearColor(0x000000, 0);
  const scene = new Scene();
  const camera = new PerspectiveCamera(46, 1, .1, 40);
  camera.position.z = 13;
  const viewHeight = 2 * camera.position.z * Math.tan(camera.fov * Math.PI / 360);
  const hero = canvas.dataset.galaxyMotion === 'hero';
  const uniforms = {
    uTime: { value: 0 },
    uPixelRatio: { value: 1 },
    uStar: { value: new Color() },
    uAccent: { value: new Color() },
    uOpacity: { value: 1 },
  };
  const material = new ShaderMaterial({ uniforms, vertexShader, fragmentShader, transparent: true, depthWrite: false });
  const field = new Points(createDust(145, false), material);
  const orbitDust = new Points(createDust(86, true), material);
  const orbit = new Group();
  orbit.rotation.z = .35;
  orbit.add(orbitDust);
  const planet = createPlanet();
  scene.add(field, orbit, planet.group);

  let targetX = 0;
  let targetY = 0;
  let lastFrame = 0;
  let wanted = false;
  let running = false;
  let lost = false;

  const resize = () => {
    const width = sceneLayer.clientWidth;
    const height = sceneLayer.clientHeight;
    if (!width || !height || lost) return;

    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5, Math.sqrt(650_000 / (width * height)));
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    uniforms.uPixelRatio.value = pixelRatio;
    renderer.setDrawingBufferSize(width, height, pixelRatio);
    field.scale.x = camera.aspect;
    orbit.scale.set(Math.min(1.4, camera.aspect), .43, 1);
    orbit.position.set(camera.aspect * 1.75, .28, 0);

    const compact = width < 580;
    const planetRadius = Math.min(hero ? 72 : 82, width * .12, height * .23);
    planet.group.scale.setScalar(planetRadius * viewHeight / height);
    const planetX = compact ? .25 : .19;
    const planetY = hero ? (compact ? .23 : .28) : .02;
    planet.group.position.set(viewHeight * camera.aspect * planetX, viewHeight * planetY, 0);
  };

  function updatePalette() {
    const tone = getComputedStyle(canvas).getPropertyValue('--section-tone').trim() || '#9baeff';
    const light = document.documentElement.dataset.theme === 'light';
    uniforms.uStar.value.set(light ? '#354c87' : '#e1eaff');
    uniforms.uAccent.value.set(tone);
    if (light) uniforms.uAccent.value.lerp(uniforms.uStar.value, .58);
    uniforms.uOpacity.value = light ? .6 : .93;
    planet.setPalette(tone, light);
  }

  const steer = (event: PointerEvent) => {
    if (event.pointerType === 'touch') return;
    const bounds = header.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    targetX = ((event.clientX - bounds.left) / bounds.width - .5) * .52;
    targetY = (.5 - (event.clientY - bounds.top) / bounds.height) * .35;
  };

  function resetSteering() {
    targetX = 0;
    targetY = 0;
  }

  function render(time: number) {
    if (lastFrame && time - lastFrame < 30) return;
    uniforms.uTime.value += lastFrame ? Math.min((time - lastFrame) / 1000, .05) : 0;
    lastFrame = time;

    camera.position.x += (targetX - camera.position.x) * .11;
    camera.position.y += (targetY - camera.position.y) * .11;
    orbitDust.rotation.z = uniforms.uTime.value * .075;
    field.rotation.y = Math.sin(uniforms.uTime.value * .24) * .035;
    planet.animate(uniforms.uTime.value);
    renderer.render(scene, camera);
  }

  function syncLoop() {
    const next = wanted && !lost;
    if (running === next) return;
    running = next;
    lastFrame = 0;
    canvas.hidden = !running;
    renderer.setAnimationLoop(running ? render : null);
  }

  function loseContext() {
    lost = true;
    syncLoop();
  }

  function restoreContext() {
    lost = false;
    resize();
    syncLoop();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(sceneLayer);
  const theme = new MutationObserver(updatePalette);
  theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  header.addEventListener('pointermove', steer);
  header.addEventListener('pointerleave', resetSteering);
  canvas.addEventListener('webglcontextlost', loseContext);
  canvas.addEventListener('webglcontextrestored', restoreContext);
  resize();
  updatePalette();

  return {
    setActive(active) {
      wanted = active;
      syncLoop();
    },
    dispose() {
      wanted = false;
      syncLoop();
      observer.disconnect();
      theme.disconnect();
      header.removeEventListener('pointermove', steer);
      header.removeEventListener('pointerleave', resetSteering);
      canvas.removeEventListener('webglcontextlost', loseContext);
      canvas.removeEventListener('webglcontextrestored', restoreContext);
      field.geometry.dispose();
      orbitDust.geometry.dispose();
      material.dispose();
      planet.dispose();
      renderer.dispose();
    },
  };
}
