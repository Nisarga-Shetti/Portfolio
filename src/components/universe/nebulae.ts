import * as THREE from 'three';

function createNebulaTexture(color: string): THREE.Texture {
  const size = 128;
  const center = size / 2;

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;

  const ctx = canvas.getContext('2d')!;

  const grad = ctx.createRadialGradient(
    center, center, 0,
    center, center, center
  );

  grad.addColorStop(0, color);
  grad.addColorStop(0.3, color.replace(/[\d.]+\)$/, '0.4)'));
  grad.addColorStop(0.7, color.replace(/[\d.]+\)$/, '0.1)'));
  grad.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));

  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 10; i++) {
    const x = Math.random() * size;
    const y = Math.random() * size;
    const r = 10 + Math.random() * 30;

    const g2 = ctx.createRadialGradient(x, y, 0, x, y, r);
    g2.addColorStop(0, color.replace(/[\d.]+\)$/, '0.15)'));
    g2.addColorStop(1, color.replace(/[\d.]+\)$/, '0)'));

    ctx.fillStyle = g2;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;

  return texture;
}


const SKY_RADIUS = 1500;

const SKY_VERTEX = `
varying vec3 vDir;
void main() {
  vDir = position;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

const SKY_FRAGMENT = `
uniform float uTime;
varying vec3 vDir;

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1);
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float noise(vec3 x) {
  vec3 i = floor(x);
  vec3 f = fract(x);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x),
        mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x),
        mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z
  );
}

float fbm(vec3 p) {
  float s = 0.0;
  float m = 0.5;
  for (int i = 0; i < OCTAVES; i++) {
    s += m * noise(p);
    p *= 2.02;
    m *= 0.5;
  }
  return s;
}

void main() {
  vec3 p = normalize(vDir) * 2.3 + vec3(uTime * 0.02, uTime * 0.008, uTime * 0.015);
  vec3 q = vec3(
    fbm(p),
    fbm(p + vec3(5.2, 1.3, 2.8)),
    fbm(p + vec3(1.7, 9.2, 4.1))
  );
  float f = fbm(p + 2.0 * q);
  float lane = smoothstep(0.3, 0.6, fbm(p * 1.6 + q * 2.0));

  vec3 c = vec3(0.008, 0.008, 0.04);
  c = mix(c, vec3(0.03, 0.04, 0.17), smoothstep(0.2, 0.7, f));
  c = mix(c, vec3(0.49, 0.23, 0.93), smoothstep(0.42, 0.82, f) * 0.85);
  c = mix(c, vec3(0.18, 0.42, 1.0), smoothstep(0.5, 0.92, q.x) * 0.8);
  c = mix(c, vec3(0.72, 0.61, 1.0), smoothstep(0.78, 0.98, f * q.y * 1.7) * 0.45);
  c *= (0.3 + 1.25 * f) * (0.5 + 0.5 * lane);

  gl_FragColor = vec4(c, 1.0);
}
`;

function createNebulaSky(isMobile: boolean) {
  const geometry = new THREE.SphereGeometry(SKY_RADIUS, 48, 32);

  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 } },
    vertexShader: SKY_VERTEX,
    fragmentShader: SKY_FRAGMENT,
    defines: { OCTAVES: isMobile ? 4 : 6 },
    side: THREE.BackSide,
    depthWrite: false,
    depthTest: false,
    fog: false,
  });

  const mesh = new THREE.Mesh(geometry, material);
  mesh.renderOrder = -10;
  mesh.frustumCulled = false;

  return { mesh, material, geometry };
}

interface NebulaData {
  sprite: THREE.Sprite;
  texture: THREE.Texture;
}

export function createNebulae(isMobile = false): {
  group: THREE.Group;
  update: (time: number, cameraPosition: THREE.Vector3) => void;
  dispose: () => void;
} {
  const group = new THREE.Group();

  const sky = createNebulaSky(isMobile);
  group.add(sky.mesh);

  const colors = [
    'rgba(124, 58, 237, 0.5)',
    'rgba(47, 107, 255, 0.4)',
    'rgba(183, 156, 255, 0.3)',
    'rgba(47, 107, 255, 0.3)',
    'rgba(255, 201, 160, 0.14)',
    'rgba(124, 58, 237, 0.3)',
  ];

  const positions = [
    new THREE.Vector3(-80, 20, -120),
    new THREE.Vector3(100, -15, -90),
    new THREE.Vector3(-60, -30, -200),
    new THREE.Vector3(120, 40, -160),
    new THREE.Vector3(-30, 50, -140),
    new THREE.Vector3(70, -40, -250),
  ];

  const sizes = [120, 100, 140, 110, 90, 130];

  const datas: NebulaData[] = colors.map((color, i) => {
    const texture = createNebulaTexture(color);

    const material = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      opacity: 0.35,
    });

    const sprite = new THREE.Sprite(material);
    sprite.position.copy(positions[i]);
    sprite.scale.set(sizes[i], sizes[i], 1);

    group.add(sprite);

    return { sprite, texture };
  });

  const update = (time: number, cameraPosition: THREE.Vector3) => {
    sky.material.uniforms.uTime.value = time;
    sky.mesh.position.copy(cameraPosition);
  };

  const dispose = () => {
    sky.geometry.dispose();
    sky.material.dispose();

    datas.forEach((data) => {
      data.texture.dispose();
      (data.sprite.material as THREE.SpriteMaterial).dispose();
    });
  };

  return { group, update, dispose };
}