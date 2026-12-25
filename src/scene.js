import { WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, InstancedMesh, PlaneGeometry, ShaderMaterial,
  MeshStandardMaterial, HemisphereLight, DirectionalLight, TextureLoader, Color, Object3D, NoColorSpace, LinearFilter } from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';

// The photo is a relief surface standing inside a ring of slabs, so slabs pass behind and in front of it.
export async function startScene(hero, canvas, frame, still) {
  const renderer = new WebGLRenderer({ canvas, alpha:true, antialias:true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new Scene(), cam = new PerspectiveCamera(24, 1, .1, 50);
  const load = u => new TextureLoader().loadAsync(u);
  const [photo, depth] = await Promise.all([load('assets/roshan.webp'), load('assets/depth.png')]);
  photo.colorSpace = depth.colorSpace = NoColorSpace;
  photo.generateMipmaps = true; photo.anisotropy = 4; depth.minFilter = LinearFilter;

  const world = new Group(); scene.add(world);
  const ratio = photo.image.height / photo.image.width;
  const me = new Mesh(new PlaneGeometry(1, ratio, 110, 120), new ShaderMaterial({
    uniforms:{ photo:{value:photo}, depth:{value:depth} }, transparent:true,
    vertexShader:`uniform sampler2D depth; varying vec2 v; void main(){ v=uv; vec3 p=position; p.z+=texture2D(depth,uv).r*.2; gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.); }`,
    fragmentShader:`uniform sampler2D photo; varying vec2 v; void main(){ vec4 c=texture2D(photo,v); if(c.a<.04) discard; gl_FragColor=c; }`
  }));
  world.add(me);

  const N = 72, ring = new Group(); world.add(ring);
  const slabs = new InstancedMesh(new RoundedBoxGeometry(.013, .074, .056, 3, .005),
    new MeshStandardMaterial({ roughness:.42, metalness:.05 }), N);
  slabs.frustumCulled = false;
  const tones = ['#1f5eff','#ffffff','#a9c3ff','#ffffff','#1f5eff','#33423b','#ffffff','#1f5eff'].map(c => new Color(c));
  for (let i=0;i<N;i++) slabs.setColorAt(i, tones[Math.floor(Math.abs(Math.sin(i*12.9898)*43758.5453)%1*tones.length)]);
  ring.add(slabs);
  scene.add(new HemisphereLight('#ffffff','#b9c6d6',2.3));
  const sun = new DirectionalLight('#ffffff',2.6); sun.position.set(-2,4,5); scene.add(sun);

  const o = new Object3D();
  function lay(t) {
    for (let i=0;i<N;i++) {
      const a = i/N*Math.PI*2 + t*.12, w = Math.sin(i/N*Math.PI*6 - t*.9);
      o.position.set(Math.cos(a)*.515, w*.012, Math.sin(a)*.515);
      o.rotation.set(0, -a + Math.PI/2, 0); o.scale.set(1, .75 + (w+1)*.42, 1);
      o.updateMatrix(); slabs.setMatrixAt(i, o.matrix);
    }
    slabs.instanceMatrix.needsUpdate = true;
  }

  let dist = 1;
  function size() {
    const w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false); cam.aspect = w/h;
    dist = 6; cam.position.z = dist; cam.updateProjectionMatrix();
    const perPx = 2*Math.tan(cam.fov*Math.PI/360)*dist/h, f = frame.getBoundingClientRect(), b = hero.getBoundingClientRect();
    world.scale.setScalar(f.width*perPx);
    world.position.set((f.left+f.width/2-b.left-w/2)*perPx, -(f.top+f.height/2-b.top-h/2)*perPx, 0);
    ring.position.y = -ratio*.115;
  }
  let mx=0,my=0,x=0,y=0,on=true,raf=0;
  const clock = () => performance.now()/1000;
  function draw(t) {
    x += (mx-x)*.06; y += (my-y)*.06;
    const s = Math.min(1, Math.max(0, scrollY/hero.clientHeight));
    me.rotation.y = x*.2; me.rotation.x = y*.05;
    ring.rotation.set(.13 + y*.08 + s*.45, 0, .09 + x*.04);
    lay(t); renderer.render(scene, cam);
  }
  const loop = () => { raf = 0; if (!on || document.hidden) return; draw(clock()); raf = requestAnimationFrame(loop); };
  const wake = () => { if (!raf && !still) raf = requestAnimationFrame(loop); };
  size(); draw(still ? 2 : clock());
  new ResizeObserver(() => { size(); draw(still ? 2 : clock()); }).observe(hero);
  if (!still) {
    addEventListener('pointermove', e => { if (e.pointerType==='touch') return; mx = e.clientX/innerWidth*2-1; my = e.clientY/innerHeight*2-1; }, { passive:true });
    new IntersectionObserver(([e]) => { on = e.isIntersecting; wake(); }).observe(hero);
    document.addEventListener('visibilitychange', wake); wake();
  }
}
