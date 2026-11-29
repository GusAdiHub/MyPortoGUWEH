import {
  Color,
  DoubleSide,
  Group,
  Mesh,
  MeshBasicMaterial,
  RingGeometry,
  ShaderMaterial,
  SphereGeometry,
} from 'three';

const vertexShader = `
  varying vec3 vSurface;
  varying vec3 vNormal;

  void main() {
    vSurface = position;
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShader = `
  uniform vec3 uBody;
  uniform vec3 uShadow;
  uniform vec3 uRim;
  varying vec3 vSurface;
  varying vec3 vNormal;

  void main() {
    vec3 normal = normalize(vNormal);
    float daylight = max(dot(normal, normalize(vec3(-0.65, 0.65, 0.78))), 0.0);
    float swirls = sin(vSurface.y * 18.0 + sin(vSurface.x * 7.0 + vSurface.z * 8.0) * 1.8);
    float fineBands = sin(vSurface.y * 42.0 + vSurface.z * 4.5 + swirls);
    float stripe = smoothstep(-0.9, 0.9, swirls + fineBands * 0.24);
    float rim = pow(1.0 - max(normal.z, 0.0), 3.0);

    vec3 color = mix(uShadow, uBody, (0.48 + stripe * 0.48) * (0.24 + daylight * 0.76));
    color += uRim * (rim * (0.15 + daylight * 0.4) + daylight * daylight * 0.055);
    gl_FragColor = vec4(color, 1.0);
    #include <colorspace_fragment>
  }
`;

export function createPlanet() {
  const group = new Group();
  const ringPlane = new Group();
  const uniforms = {
    uBody: { value: new Color() },
    uShadow: { value: new Color() },
    uRim: { value: new Color() },
  };

  const planet = new Mesh(
    new SphereGeometry(1, 36, 24),
    new ShaderMaterial({ uniforms, vertexShader, fragmentShader }),
  );
  planet.rotation.x = -.2;

  const ring = new Mesh(
    new RingGeometry(1.24, 1.54, 80),
    new MeshBasicMaterial({ transparent: true, opacity: .46, side: DoubleSide, depthWrite: false }),
  );
  const outerRing = new Mesh(
    new RingGeometry(1.61, 1.69, 80),
    new MeshBasicMaterial({ transparent: true, opacity: .8, side: DoubleSide, depthWrite: false }),
  );
  const moon = new Mesh(new SphereGeometry(.105, 16, 10), new MeshBasicMaterial());
  ringPlane.add(ring, outerRing, moon);
  group.add(planet, ringPlane);

  return {
    group,
    setPalette(tone: string, light: boolean) {
      uniforms.uBody.value.set(tone);
      uniforms.uShadow.value.set(light ? '#242849' : '#10142d');
      uniforms.uRim.value.set(light ? '#b4c2f8' : '#b9d8ff');

      ring.material.color.set(tone);
      outerRing.material.color.copy(ring.material.color).lerp(uniforms.uRim.value, .65);
      moon.material.color.copy(uniforms.uRim.value);
    },
    animate(seconds: number) {
      planet.rotation.y = seconds * .42;
      ringPlane.rotation.set(.97 + Math.sin(seconds * .65) * .13, .12, .3 + Math.sin(seconds * .48) * .12);
      const moonAngle = seconds * .84 + .2;
      moon.position.set(Math.cos(moonAngle) * 1.86, Math.sin(moonAngle) * 1.86, .035);
    },
    dispose() {
      for (const object of [planet, ring, outerRing, moon]) {
        object.geometry.dispose();
        object.material.dispose();
      }
    },
  };
}
