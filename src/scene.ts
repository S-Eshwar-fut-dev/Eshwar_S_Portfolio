import * as T from "three";
// A moving frame follows a single spatial spline. Local displacement winds
// separate conductors around that spine without switching meshes on input.
export function mount(
  host: HTMLElement,
  paused: () => boolean,
  canvas: HTMLCanvasElement,
  gl: WebGL2RenderingContext,
  cpu: boolean,
) {
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: host.clientWidth >= 760,
  });
  host.prepend(canvas);
  const scene = new T.Scene(),
    cam = new T.PerspectiveCamera(43, 1, 0.1, 70),
    group = new T.Group();
  scene.add(group);
  const small = host.clientWidth < 760;
  const path = new T.CatmullRomCurve3(
    [
      [-14, -4, 0],
      [-7, -4.6, 0],
      [-2, -3.8, 1],
      [1.6, -1.85, 1.3],
      [3.4, 1.4, 0.7],
      [5.5, 2.57, -0.35],
      [7, 1.2, -1.2],
      [6, -1, -1.5],
      [3, -1.17, -1.35],
      [1.2, 0.8, -1.4],
      [2.4, 3.4, -1],
      [6, 5.6, 0.4],
      [11, 6, 1],
    ].map(([x, y, z]) => new T.Vector3(x, y, z)),
  );
  const segments = small ? 170 : 340,
    frames = path.computeFrenetFrames(segments, false);
  const centers = path.getSpacedPoints(segments);
  const uniforms = {
    clock: { value: 0 },
    pulse: { value: -5 },
    scroll: { value: 0 },
  };
  const mat = new T.ShaderMaterial({
    uniforms,
    vertexShader: `
 varying vec2 tex;varying vec3 normalV,eye;attribute float channel;varying float ch;
 uniform float clock,scroll;
 void main(){
 ch=channel;tex=uv;vec3 p=position;
 p.y+=.14*sin(p.x*.71+clock*.6)+scroll*sin(uv.x*12.)*.85;
 p.x+=.11*cos(p.y+clock*.33);
 vec4 mv=modelViewMatrix*vec4(p,1.);
 normalV=normalMatrix*normal;eye=-mv.xyz;
 gl_Position=projectionMatrix*mv;
 }`,
    fragmentShader: `
 varying vec2 tex; varying vec3 normalV,eye;varying float ch;
 uniform float clock,pulse;
 void main(){
 vec3 n=normalize(normalV), v=normalize(eye),r=reflect(-v,n);
 float f=pow(1.-max(dot(v,n),0.),2.);
 float band=pow(max(0.,dot(r,normalize(vec3(-.4,.85,.4)))),10.);
 float soft=pow(max(0.,dot(n,normalize(vec3(-.5,.7,.4)))),3.);
 float rim=pow(max(0.,dot(r,normalize(vec3(.55,-.3,.45)))),15.);
 float cuts=pow(1.-abs(sin(tex.y*18.85)),3.);
 float light=.45+.55*sin(tex.x*32.+ch*3.);
 vec3 color=vec3(.017,.04,.11)+vec3(.045,.15,.39)*soft+vec3(.48,.75,1.)*(band+rim*.7)+f*vec3(.25,.49,.94);
 color+=vec3(.6,.77,1.)*(pow(band,4.)+pow(rim,4.)*.8);
 color*=.55+.72*light+cuts*.18;
 float wave=fract(tex.x*3.-clock*.105+ch*.07);
 float flow=pow(wave,38.);
 float packet=exp(-abs(tex.x-pulse)*63.);
 if(mod(floor(ch+.5),11.)<.4)color=vec3(1.,.38,.085)*(.76+light*.55)+vec3(.7,.51,.12)*flow;
 color+=vec3(.56,.76,1.)*flow*.8+vec3(1.,.54,.22)*packet;
 color*=smoothstep(17.,10.,length(eye))*.51+.49;
 gl_FragColor=vec4(color,1.);
 }`.replace(
      "smoothstep(17.,10.,length(eye))",
      "(1.-smoothstep(10.,17.,length(eye)))",
    ),
  });
  const positions: number[] = [],
    normals: number[] = [],
    uv: number[] = [],
    ids: number[] = [],
    indices: number[] = [];
  const count = small ? 32 : 55,
    sides = small ? 6 : 8;
  for (let j = 0; j < count; j++) {
    const outer = j > count * 0.76,
      a = j * 2.39996,
      h = outer
        ? 1.04 + Math.sin(j * 4) ** 2 * 0.36
        : Math.sqrt(j / count) * 1.05;
    const radius = outer ? 0.009 : 0.055 + 0.026 * Math.sin(j * 3.4);
    const start = positions.length / 3;
    for (let k = 0; k <= segments; k++) {
      const t = k / segments,
        phi = a + 13 * t + Math.sin(t * 20) * 0.6,
        b = frames.binormals[k],
        n = frames.normals[k];
      const center = centers[k]
        .clone()
        .addScaledVector(
          b,
          h * Math.cos(phi) * (0.75 + 0.26 * Math.cos(t * 23)),
        )
        .addScaledVector(n, h * Math.sin(phi) * 1.12);
      for (let l = 0; l <= sides; l++) {
        const ang = (l / sides) * Math.PI * 2,
          normal = n
            .clone()
            .multiplyScalar(Math.cos(ang))
            .addScaledVector(b, Math.sin(ang));
        const p = center.clone().addScaledVector(normal, radius);
        positions.push(...p.toArray());
        normals.push(...normal.toArray());
        uv.push(t, l / sides);
        ids.push(j);
        const m = start + k * (sides + 1) + l;
        if (k && l)
          indices.push(
            m - sides - 2,
            m - sides - 1,
            m,
            m - sides - 2,
            m,
            m - 1,
          );
      }
    }
  }
  const geo = new T.BufferGeometry();
  for (const [key, arr, size] of [
    ["position", positions, 3],
    ["normal", normals, 3],
    ["uv", uv, 2],
    ["channel", ids, 1],
  ] as const)
    geo.setAttribute(key, new T.Float32BufferAttribute(arr, size));
  geo.setIndex(indices);
  group.add(new T.Mesh(geo, mat));
  const dots = new T.BufferGeometry(),
    xyz = [];
  for (let i = 1; i <= 850; i++)
    xyz.push(
      Math.sin(i * 812.41) * 11,
      Math.cos(i * 513.31) * 6,
      Math.sin(i * 71.17) * 4 - 1,
    );
  dots.setAttribute("position", new T.Float32BufferAttribute(xyz, 3));
  const dust = new T.PointsMaterial({
    size: 0.018,
    color: 0x89baff,
    transparent: true,
    opacity: 0.62,
  });
  group.add(new T.Points(dots, dust));
  const events = new AbortController(),
    opts = { signal: events.signal };
  let frame = 0,
    visible = false,
    last = 0,
    slow = 0,
    dpr = cpu ? 0.8 : Math.min(devicePixelRatio, small ? 1.2 : 1.5),
    px = 0,
    py = 0,
    tilt = 0,
    spin = 0,
    drag = false,
    prev = 0;
  function size() {
    const w = host.clientWidth,
      h = host.clientHeight;
    cam.aspect = w / h;
    cam.updateProjectionMatrix();
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    draw();
  }
  function draw() {
    const portrait = host.clientWidth <= 800;
    cam.position.set(
      portrait ? 3 : 0,
      portrait ? 1.45 : 0,
      portrait ? 14 : 12.6,
    );
    group.position.y = portrait ? -1.3 : 0;
    group.scale.setScalar(
      portrait
        ? Math.min(1, cam.aspect * 1.62)
        : Math.min(1.3, cam.aspect / 1.58),
    );
    group.rotation.set(tilt, spin, uniforms.scroll.value * 0.42);
    renderer.render(scene, cam);
  }
  function loop(now: number) {
    if (!visible || document.hidden || paused()) return;
    const dt = Math.min(80, now - last);
    if (dt > (cpu ? 75 : 14)) {
      if (dt > 33 && last > 0) slow++;
      else slow = Math.max(0, slow - 1);
      if (slow > 5 && dpr > 0.85) {
        dpr *= 0.8;
        slow = 0;
        size();
      }
      last = now;
      uniforms.clock.value += dt * 0.001;
      if (uniforms.pulse.value >= 0 && uniforms.pulse.value < 1.2)
        uniforms.pulse.value += dt * 0.00038;
      tilt += (py - tilt) * 0.055;
      spin += (px - spin) * 0.055;
      uniforms.scroll.value +=
        (Math.min(1, window.scrollY / host.clientHeight) -
          uniforms.scroll.value) *
        0.08;
      draw();
    }
    frame = requestAnimationFrame(loop);
  }
  function sync() {
    cancelAnimationFrame(frame);
    if (visible && !paused() && !document.hidden)
      frame = requestAnimationFrame(loop);
  }
  const io = new IntersectionObserver((e) => {
    visible = e[0].isIntersecting;
    sync();
  });
  io.observe(host);
  const ro = new ResizeObserver(size);
  ro.observe(host);
  document.addEventListener("visibilitychange", sync, opts);
  host.addEventListener("motion", sync, opts);
  host.addEventListener(
    "signal",
    () => {
      uniforms.pulse.value = paused() ? 0.51 : 0;
      draw();
    },
    opts,
  );
  host.addEventListener(
    "pointerdown",
    (e) => {
      drag = true;
      prev = e.clientX;
      host.setPointerCapture(e.pointerId);
    },
    opts,
  );
  host.addEventListener(
    "lostpointercapture",
    () => {
      drag = false;
      px = 0;
      py = 0;
    },
    opts,
  );
  host.addEventListener(
    "pointermove",
    (e) => {
      px = drag
        ? px + (e.clientX - prev) * 0.009
        : (e.clientX / innerWidth - 0.5) * 0.28;
      prev = e.clientX;
      py = (e.clientY / innerHeight - 0.5) * 0.27;
      if (paused() && drag) {
        spin = px;
        draw();
      }
    },
    opts,
  );
  canvas.addEventListener(
    "webglcontextlost",
    () => {
      host.classList.remove("ready");
      visible = false;
      sync();
    },
    opts,
  );
  size();
  host.classList.add("ready");
  return () => {
    events.abort();
    io.disconnect();
    ro.disconnect();
    cancelAnimationFrame(frame);
    geo.dispose();
    mat.dispose();
    dots.dispose();
    dust.dispose();
    renderer.dispose();
    canvas.remove();
  };
}
