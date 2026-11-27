import * as THREE from 'three';

// Metres, seconds. The camera follows a ship travelling in the +X direction.
const SPEED = 2.6;
const waves = [
  { x: 0.94, z: 0.342, amplitude: 0.23, length: 19 },
  { x: -0.6, z: 0.8, amplitude: 0.12, length: 9.5 },
  { x: 0.28, z: -0.96, amplitude: 0.055, length: 4.1 },
];

function elevation(x: number, z: number, time: number) {
  return waves.reduce((height, wave) => {
    const k = 2 * Math.PI / wave.length;
    return height + wave.amplitude * Math.sin(k * (wave.x * (x + time * SPEED) + wave.z * z) - Math.sqrt(9.81 * k) * time);
  }, 0);
}

const waveGLSL = `
uniform float uTime;
float waveHeight(vec2 p) {
  p.x += uTime * ${SPEED.toFixed(1)};
  float h = 0.0;
  ${waves.map(w => {
    const k = 2 * Math.PI / w.length;
    return `h += ${w.amplitude.toFixed(4)} * sin(${k.toFixed(6)} * dot(p, vec2(${w.x.toFixed(3)}, ${w.z.toFixed(3)})) - ${Math.sqrt(9.81 * k).toFixed(6)} * uTime);`;
  }).join('\n')}
  return h;
}
`;

const oceanVertex = `
${waveGLSL}
varying vec3 vWorld;
void main() {
  vec3 p = position;
  p.y = waveHeight(p.xz);
  vWorld = p;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}`;

const oceanFragment = `
${waveGLSL}
varying vec3 vWorld;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i), hash(i+vec2(1,0)), f.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), f.x), f.y);
}
float fbm(vec2 p) {
  return noise(p)*0.5 + noise(p*2.03)*0.25 + noise(p*4.07)*0.125 + noise(p*8.13)*0.0625;
}
float surface(vec2 p) {
  vec2 q = p + vec2(uTime*${SPEED.toFixed(1)}, 0);
  return waveHeight(p) + sin(q.x*3.2 + q.y*2.4 - uTime*2.1)*0.018
    + sin(q.x*5.6 - q.y*4.1 - uTime*3.3)*0.009
    + fbm(q*2.0 + vec2(uTime*0.18, -uTime*0.24))*0.07;
}
void main() {
  vec2 p = vWorld.xz;
  float e = 0.055;
  vec3 n = normalize(vec3(surface(p-vec2(e,0))-surface(p+vec2(e,0)), 2.0*e, surface(p-vec2(0,e))-surface(p+vec2(0,e))));
  vec3 view = normalize(cameraPosition-vWorld);
  vec3 sun = normalize(vec3(-0.6, 0.85, -0.5));
  float fresnel = 0.025 + 0.975*pow(1.0-max(dot(n,view),0.0),5.0);
  vec3 reflected = reflect(-view,n);
  vec3 sky = mix(vec3(0.48,0.64,0.68),vec3(0.14,0.29,0.38),clamp(reflected.y,0.0,1.0));
  vec3 water = mix(vec3(0.015,0.105,0.14),vec3(0.035,0.22,0.24),clamp(n.y*0.5+vWorld.y*0.35,0.0,1.0));
  vec3 color = mix(water,sky,fresnel*0.75);
  float shine = pow(max(dot(reflect(-sun,n),view),0.0),180.0);
  color += vec3(0.92,0.92,0.77)*shine*1.3;
  color += pow(max(dot(reflect(-sun,n),view),0.0),16.0)*vec3(0.025,0.042,0.04);

  // Bow disturbance and a Kelvin-like wake opening at approximately 19.5 degrees.
  float behind = 18.3-p.x;
  float spread = max(behind,0.0)*0.354;
  float edge = abs(abs(p.y)-spread);
  float wakeEnvelope = smoothstep(0.0,5.0,behind)*(1.0-smoothstep(28.0,90.0,behind));
  float crest = pow(0.5+0.5*sin(edge*3.4-behind*0.35-uTime*2.4),8.0);
  float kelvin = exp(-edge*0.43)*crest*wakeEnvelope;
  vec2 flow = p + vec2(uTime*${SPEED.toFixed(1)},0.0);
  float grain = fbm(flow*2.5);
  float stern = -15.5-p.x;
  float width = 1.8+max(stern,0.0)*0.095;
  float propeller = exp(-pow(p.y/width,2.0))*smoothstep(0.0,3.0,stern)*exp(-max(stern,0.0)*0.038);
  float bowShape = abs(abs(p.y)-(18.7-p.x)*0.67);
  float bow = exp(-bowShape*2.4)*smoothstep(10.5,15.0,p.x)*(1.0-smoothstep(18.0,19.2,p.x));
  float shoulder = exp(-pow((abs(p.y)-3.32)*2.0,2.0))*smoothstep(-17.0,-10.0,p.x)*(1.0-smoothstep(10.0,15.0,p.x));
  float foam = clamp((propeller*0.85+kelvin*0.42+bow*1.4+shoulder*0.27)*smoothstep(0.22,0.7,grain),0.0,0.9);
  color = mix(color,vec3(0.66,0.81,0.79),foam);
  // Soft contact darkening anchors the hull in the water.
  float contact = exp(-pow(p.y/4.5,6.0))*smoothstep(-20.0,-15.0,p.x)*(1.0-smoothstep(14.0,19.0,p.x));
  color *= 1.0-contact*0.36;
  gl_FragColor = vec4(color,1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

function createShip() {
  const ship = new THREE.Group();
  const materials = {
    hull: new THREE.MeshStandardMaterial({ color: '#14262e', roughness: 0.7 }),
    red: new THREE.MeshStandardMaterial({ color: '#71372f', roughness: 0.85 }),
    deck: new THREE.MeshStandardMaterial({ color: '#536468', roughness: 0.85 }),
    white: new THREE.MeshStandardMaterial({ color: '#e2e6de', roughness: 0.62 }),
    glass: new THREE.MeshStandardMaterial({ color: '#133b48', roughness: 0.24, metalness: 0.45 }),
    rail: new THREE.MeshStandardMaterial({ color: '#9aabaa', roughness: 0.7 }),
    orange: new THREE.MeshStandardMaterial({ color: '#d65c2a', roughness: 0.6 }),
  };
  function box(x: number, y: number, z: number, w: number, h: number, d: number, material: THREE.Material) {
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);
    mesh.position.set(x,y,z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    ship.add(mesh);
    return mesh;
  }
  // Lofted sections give the vessel a tapered stern, flared sides and pointed bow.
  const sections = [[-17,2.3],[-15,3.1],[-11,3.35],[10,3.35],[14,2.65],[17,1.1],[18.5,0.06]];
  const positions: number[] = [];
  const indices: number[] = [];
  for (const [x,width] of sections) {
    positions.push(x,-1.35,-width*0.68, x,-1.35,width*0.68, x,0.6,width, x,2.35,width, x,2.35,-width, x,0.6,-width);
  }
  for(let i=0;i<sections.length-1;i++) for(let j=0;j<6;j++) {
    const a=i*6+j,b=i*6+(j+1)%6,c=(i+1)*6+j,d=(i+1)*6+(j+1)%6;
    indices.push(a,b,c,b,d,c);
  }
  for (const end of [0,sections.length-1]) for(let j=1;j<5;j++) {
    const base=end*6;
    if(end===0) indices.push(base,base+j+1,base+j);
    else indices.push(base,base+j,base+j+1);
  }
  const hullGeometry = new THREE.BufferGeometry();
  for(let i=0;i<indices.length;i+=3) [indices[i+1],indices[i+2]]=[indices[i+2],indices[i+1]];
  hullGeometry.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));
  hullGeometry.setIndex(indices);
  hullGeometry.computeVertexNormals();
  const hull = new THREE.Mesh(hullGeometry,materials.hull);
  hull.castShadow = true;
  hull.receiveShadow = true;
  ship.add(hull);
  box(-0.5,0.12,0,30,0.33,6.12,materials.red);
  box(-0.5,2.38,0,29.8,0.12,6.45,materials.deck);

  // Corrugated container surfaces share one small procedural texture.
  const canvas = document.createElement('canvas');
  canvas.width=128; canvas.height=64;
  const ctx=canvas.getContext('2d')!;
  ctx.fillStyle='#dddddd'; ctx.fillRect(0,0,128,64);
  for(let x=0;x<128;x+=8) {
    ctx.fillStyle='#b3b3b3'; ctx.fillRect(x,0,2,64);
    ctx.fillStyle='#f6f6f6'; ctx.fillRect(x+2,0,1,64);
  }
  ctx.strokeStyle='#a0a0a0'; ctx.lineWidth=3; ctx.strokeRect(1,1,126,62);
  const texture=new THREE.CanvasTexture(canvas);
  texture.colorSpace=THREE.SRGBColorSpace;
  const palette=['#c26142','#cfa568','#426c73','#60847c','#a14c38','#c1c6b9','#3c5967'];
  const containerMaterials=palette.map(color=>new THREE.MeshStandardMaterial({color,map:texture,roughness:0.88}));
  for(let bay=0;bay<7;bay++) for(let row=0;row<4;row++) {
    const layers = bay===6 ? 2 : 3+((bay+row)%4===0 ? 1 : 0);
    for(let tier=0;tier<layers;tier++) {
      box(-8.9+bay*3.35,3.02+tier*1.16,-2.31+row*1.54,3.19,1.1,1.43,containerMaterials[(bay*3+row*2+tier)%palette.length]);
    }
  }
  // Aft accommodation block, bridge windows, funnels, masts and lifeboats.
  box(-13.4,4.55,0,3.35,4.2,5.4,materials.white);
  box(-13.1,6.85,0,4.15,0.75,5.85,materials.white);
  box(-13.1,7.3,0,4.35,0.16,6.05,materials.white);
  for(let side=-1;side<=1;side+=2) {
    for(let j=0;j<6;j++) box(-14.6+j*0.57,6.9,side*2.94,0.43,0.34,0.025,materials.glass);
    for(let level=0;level<3;level++) for(let j=0;j<4;j++) box(-14.4+j*0.65,3.8+level*0.83,side*2.71,0.22,0.28,0.025,materials.glass);
    box(-11.7,3.15,side*3.0,1.7,0.55,0.54,materials.orange);
    box(-0.2,2.7,side*3.32,29.4,0.04,0.04,materials.rail);
    for(let j=0;j<31;j++) box(-15+j,2.56,side*3.32,0.035,0.32,0.035,materials.rail);
  }
  for(let j=0;j<7;j++) box(-11.01,6.9,-2.4+j*0.8,0.025,0.34,0.56,materials.glass);
  box(-15.2,7.3,0.8,0.86,2.0,0.95,materials.red);
  box(-15.2,8.32,0.8,0.94,0.23,1.04,materials.hull);
  box(-12.8,8.35,0,0.09,2.0,0.09,materials.white);
  box(-12.8,8.8,0,0.08,0.08,1.8,materials.white);
  box(16,2.9,0,0.07,1.5,0.07,materials.rail);
  box(14.8,2.42,0,1.1,0.3,1.1,materials.deck);
  return ship;
}

export function mountCargoShip(host: HTMLElement, onReady?: () => void) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.22;
  renderer.shadowMap.enabled=true;
  renderer.shadowMap.type=THREE.PCFShadowMap;
  renderer.domElement.style.cssText='width:100%;height:100%;display:block;';
  renderer.domElement.setAttribute('aria-hidden','true');
  host.appendChild(renderer.domElement);
  const scene=new THREE.Scene();
  scene.background=new THREE.Color('#163a44');
  const camera=new THREE.PerspectiveCamera(35,1,0.1,500);
  const sun=new THREE.DirectionalLight('#fff1d5',3.2);
  sun.position.set(-30,60,-35);
  sun.castShadow=true;
  sun.shadow.mapSize.set(1024,1024);
  Object.assign(sun.shadow.camera,{left:-30,right:30,top:25,bottom:-25,near:1,far:140});
  sun.shadow.normalBias=0.04;
  scene.add(sun,new THREE.HemisphereLight('#d4e7ed','#29414a',2));
  const ship=createShip(); scene.add(ship);
  const uniforms={uTime:{value:0}};
  const waterGeometry=new THREE.PlaneGeometry(450,450,220,220);
  waterGeometry.rotateX(-Math.PI/2);
  const waterMaterial=new THREE.ShaderMaterial({uniforms,vertexShader:oceanVertex,fragmentShader:oceanFragment});
  scene.add(new THREE.Mesh(waterGeometry,waterMaterial));
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
  let frame=0, elapsed=0, previous=0, visible=true, disposed=false, contextLost=false;
  let paused=false;
  const resize=()=>{
    const width=host.clientWidth,height=host.clientHeight;
    if(!width || !height) return;
    renderer.setSize(width,height,false);
    camera.aspect=width/height;
    const distance=width<600?1.55:1;
    camera.position.set(43*distance,43*distance,58*distance);
    camera.lookAt(width<600?0:-5,0,0);
    camera.updateProjectionMatrix();
    render();
  };
  function render() {
    if(disposed || contextLost) return;
    uniforms.uTime.value=elapsed;
    ship.position.y=elevation(0,0,elapsed)*0.65;
    ship.rotation.z=Math.atan2(elevation(13,0,elapsed)-elevation(-13,0,elapsed),26)*0.65;
    ship.rotation.x=-Math.atan2(elevation(0,2.8,elapsed)-elevation(0,-2.8,elapsed),5.6)*0.45;
    renderer.render(scene,camera);
  }
  function tick(now: number) {
    frame=0;
    if(disposed || contextLost || document.hidden || !visible || reduced.matches || paused) { previous=0; return; }
    // Cap drawing at 30fps; time remains independent of the refresh rate.
    if(!previous) previous=now;
    const delta=now-previous;
    if(delta>=1000/30) {
      elapsed+=Math.min(delta/1000,0.1); previous=now; render();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame); frame=0; previous=0;
    if(!disposed && !contextLost && !document.hidden && visible && !reduced.matches && !paused) frame=requestAnimationFrame(tick);
    else render();
  }
  const observer=new ResizeObserver(resize); observer.observe(host);
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}); intersection.observe(host);
  document.addEventListener('visibilitychange',sync);
  reduced.addEventListener('change',sync);
  const lost=(event: Event)=>{event.preventDefault();contextLost=true;renderer.domElement.style.visibility='hidden';sync();};
  const restored=()=>{contextLost=false;renderer.domElement.style.visibility='visible';resize();sync();};
  renderer.domElement.addEventListener('webglcontextlost',lost);
  renderer.domElement.addEventListener('webglcontextrestored',restored);
  resize(); sync(); onReady?.();
  return {
    setPaused(value: boolean) { paused=value;sync(); },
    dispose() {
      disposed=true;cancelAnimationFrame(frame);observer.disconnect();intersection.disconnect();
      document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync);
      renderer.domElement.removeEventListener('webglcontextlost',lost);renderer.domElement.removeEventListener('webglcontextrestored',restored);
      const geometries=new Set<THREE.BufferGeometry>(),materials=new Set<THREE.Material>(),textures=new Set<THREE.Texture>();
      scene.traverse(object=>{if(object instanceof THREE.Mesh){geometries.add(object.geometry);for(const m of Array.isArray(object.material)?object.material:[object.material]){materials.add(m);if(m.map)textures.add(m.map);}}});
      geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());
      sun.shadow.dispose();renderer.dispose();renderer.domElement.remove();
    },
  };
}
