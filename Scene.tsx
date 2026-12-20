import * as T from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, useGLTF } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import { ImprovedNoise } from "three/examples/jsm/math/ImprovedNoise.js";
const noise = new ImprovedNoise(),
  rand = Math.random,
  pi = Math.PI;
function material(color: string, metalness = 0, roughness = 0.55) {
  return new T.MeshStandardMaterial({ color, metalness, roughness });
}
function build(source: T.Group, id: number) {
  const root = new T.Group(),
    lid = new T.Group(),
    layers = Array.from({ length: 5 }, () => new T.Group()),
    spoon = new T.Group();
  root.add(lid, ...layers, spoon);
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const ctx = c.getContext("2d")!;
  ctx.fillStyle = "#777";
  ctx.fillRect(0, 0, 1024, 512);
  for (let i = 0; i < 15000; i++) {
    let x = rand() * 1024,
      y = rand() * 512,
      g = ctx.createRadialGradient(x, y, 0, x, y, 7);
    g.addColorStop(0, "#333");
    g.addColorStop(1, "#8880");
    ctx.fillStyle = g;
    ctx.fillRect(x - 7, y - 7, 14, 14);
  }
  const copper = material("#da7342", 0.89, 0.32),
    gold = material("#ffc36b", 0.9, 0.23),
    dark = material("#7c3015", 0.8, 0.34);
  copper.bumpMap = new T.CanvasTexture(c);
  copper.bumpScale = 0.023;
  function mesh(
    p: T.Object3D,
    g: T.BufferGeometry,
    m: any,
    x = 0,
    y = 0,
    z = 0,
  ) {
    let o = new T.Mesh(g, typeof m === "string" ? material(m) : m);
    o.position.set(x, y, z);
    p.add(o);
    return o;
  }
  const sphere = new T.SphereGeometry(1, 32, 20);
  function ball(
    p: T.Object3D,
    m: any,
    x: number,
    y: number,
    z: number,
    a: number,
    b = a,
    d = a,
  ) {
    let o = mesh(p, sphere, m, x, y, z);
    o.scale.set(a, b, d);
    return o;
  }
  function ring(p: T.Object3D, m: any, r: number, y: number, w = 0.025) {
    let o = mesh(p, new T.TorusGeometry(r, w, 12, 112), m, 0, y);
    o.rotation.x = pi / 2;
    return o;
  }
  function tube(p: T.Object3D, m: any, pts: number[][], r: number) {
    return mesh(
      p,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(pts.map((v) => new T.Vector3(...v))),
        24,
        r,
        10,
      ),
      m,
    );
  }
  function leaf(
    p: T.Object3D,
    x: number,
    y: number,
    z: number,
    len: number,
    angle: number,
  ) {
    let b = new T.Group();
    p.add(b);
    b.position.set(x, y, z);
    b.rotation.set(0.24, angle, 0.22);
    let g = new T.PlaneGeometry(1, 1, 26, 10),
      v = g.attributes.position;
    for (let i = 0; i < v.count; i++) {
      let u = v.getX(i) + 0.5,
        t = v.getY(i);
      v.setXYZ(
        i,
        u * len,
        len *
          (0.12 * Math.sin(u * pi) +
            Math.abs(t) * 0.14 +
            0.012 * Math.sin(62 * u) * t),
        len * t * 0.46 * Math.sin(pi * u) ** 0.7,
      );
    }
    g.computeVertexNormals();
    let m = material("#488024");
    m.side = 2;
    mesh(b, g, m);
    tube(
      b,
      "#aec658",
      [
        [0, 0, 0],
        [0.5 * len, 0.12 * len, 0],
        [len, 0, 0],
      ],
      0.009 * len,
    );
    return b;
  }
  function spice(p: T.Object3D, i: number) {
    let b = new T.Group();
    p.add(b);
    if (i === 0) {
      for (let j = 0; j < 10; j++) {
        let a = (j * pi) / 5;
        ball(
          b,
          "#98a445",
          0,
          0.087 * Math.cos(a),
          0.087 * Math.sin(a),
          0.21,
          0.037,
          0.037,
        );
      }
    }
    if (i === 1) {
      for (let j = 0; j < 2; j++) {
        let o = mesh(
          b,
          new T.CylinderGeometry(0.09, 0.084, 1, 28, 1, true),
          j ? "#a64d23" : "#713615",
          0,
          0,
          j * 0.17,
        );
        o.rotation.z = pi / 2;
        o.material.side = 2;
      }
    }
    if (i === 2)
      for (let j = -2; j <= 2; j++) {
        let a = j * 0.6;
        tube(
          b,
          "#47822b",
          [
            [0, 0, 0],
            [0.28, 0.04, 0],
            [0.52, 0.07, 0.35 * a],
          ],
          0.012,
        );
        for (let k = -2; k <= 2; k++)
          leaf(b, 0.48, 0.06, 0.35 * a, 0.34, -a + k * 0.52);
      }
    if (i === 3) {
      for (let j = 0; j < 2; j++) {
        let g = new T.LatheGeometry(
            Array.from(
              { length: 30 },
              (_, k) =>
                new T.Vector2(
                  j ? 0.022 : 0.098 * (1 - k / 29) ** 0.65 * Math.min(1, k / 3),
                  j ? k * 0.008 - 0.23 : k * 0.037,
                ),
            ),
            20,
          ),
          v = g.attributes.position;
        for (let k = 0; k < v.count; k++) {
          let t = v.getY(k);
          v.setX(k, v.getX(k) + 0.28 * t * t);
        }
        let o = mesh(b, g, material(j ? "#648327" : "#35820c", 0, 0.28), -0.5);
        o.rotation.z = -pi / 2;
      }
    }
    if (i === 4) leaf(b, -0.6, 0, 0, 1.2, 0);
    if (i === 5)
      for (let j = 0; j < 6; j++)
        ball(
          b,
          "#c79a57",
          j * 0.16 - 0.4,
          0,
          Math.sin(j) * 0.18,
          0.19,
          0.16,
          0.2,
        );
    if (i === 6)
      for (let j = 0; j < 9; j++)
        ball(
          b,
          "#fff1cd",
          0.19 * Math.cos(j * 0.7),
          0,
          0.19 * Math.sin(j * 0.7),
          0.14,
          0.3,
          0.14,
        );
    if (i === 7)
      for (let j = 0; j < 12; j++)
        ball(
          b,
          "#39271b",
          Math.sin(j * 3) * 0.38,
          rand() * 0.12,
          Math.cos(j) * 0.27,
          0.085,
        );
    return b;
  }
  function rice(p: T.Object3D, r: number, y: number) {
    let n = 3200,
      o = new T.InstancedMesh(
        new T.SphereGeometry(1, 7, 5),
        material("white"),
        n,
      ),
      d = new T.Object3D();
    for (let i = 0; i < n; i++) {
      let a = rand() * pi * 2,
        t = Math.sqrt(rand());
      d.position.set(
        r * t * Math.cos(a),
        y + 0.29 * (1 - t * t) + rand() * 0.076,
        r * t * Math.sin(a),
      );
      d.rotation.set(rand(), rand() * 6, rand() - 0.5);
      d.scale.set(0.069, 0.019, 0.019);
      d.updateMatrix();
      o.setMatrixAt(i, d.matrix);
      o.setColorAt(
        i,
        new T.Color(["#ffcb61", "#fff0c1", "#e3982e", "#ffe39a"][i % 4]),
      );
    }
    p.add(o);
  }
  function meat(p: T.Object3D, x: number, y: number, z: number, s: number) {
    let g = new T.IcosahedronGeometry(1, 5),
      v = g.attributes.position,
      colors = [];
    for (let i = 0; i < v.count; i++) {
      let a = v.getX(i),
        b = v.getY(i),
        c = v.getZ(i),
        n =
          noise.noise(a * 5, b * 5, c * 5) +
          0.5 * noise.noise(a * 15, b * 15, c * 15);
      v.setXYZ(
        i,
        ...([a, b, c].map(
          (t) => Math.sign(t) * Math.abs(t) ** 0.72 * (1 + n * 0.22),
        ) as [number, number, number]),
      );
      colors.push(
        ...new T.Color(id === 2 ? "#be4813" : "#88330d")
          .multiplyScalar(0.82 + n)
          .toArray(),
      );
    }
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.computeVertexNormals();
    let m = material("white", 0, 0.39);
    m.vertexColors = true;
    mesh(p, g, m, x, y, z).scale.setScalar(s);
  }
  const pot = id === 0 || id === 4 || id === 5;
  if (pot) {
    let body = source.clone();
    body.traverse((o: any) => {
      if (o.isMesh) {
        o.geometry = o.geometry.clone();
        o.material = copper;
        let v = o.geometry.attributes.position,
          uv = [];
        for (let i = 0; i < v.count; i++)
          uv.push(
            0.5 + Math.atan2(v.getZ(i), v.getX(i)) / (2 * pi),
            0.5 + v.getY(i) * 0.5,
          );
        o.geometry.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      }
    });
    root.add(body);
    for (let [r, y, w] of [
      [1.4, 0.65, 0.045],
      [1.23, 0.46, 0.033],
      [1.26, 0.36, 0.018],
      [1.3, 0.32, 0.015],
      [1.27, -0.83, 0.036],
      [1.35, -0.78, 0.014],
    ])
      ring(root, gold, r, y, w);
    for (let s of [-1, 1]) {
      tube(
        root,
        gold,
        [
          [s * 1.35, 0.18, -0.36],
          [s * 1.98, 0.42, -0.37],
          [s * 2.12, 0.46, 0],
          [s * 1.98, 0.42, 0.37],
          [s * 1.35, 0.18, 0.36],
        ],
        0.066,
      );
      for (let z of [-0.36, 0.36]) ball(root, gold, s * 1.4, 0.17, z, 0.138);
    }
    if (id === 0) {
      ball(lid, copper, 0, 0.68, 0, 1.37, 0.43, 1.37);
      for (let [r, y] of [
        [1.36, 0.72],
        [1.29, 0.825],
        [0.46, 1.085],
        [0.32, 1.105],
      ])
        ring(lid, gold, r, y);
      ball(lid, gold, 0, 1.12, 0, 0.23, 0.066, 0.23);
      ball(lid, dark, 0, 1.22, 0, 0.125, 0.16, 0.125);
      ball(lid, gold, 0, 1.34, 0, 0.26, 0.125, 0.26);
      leaf(root, -0.76, -0.97, -0.75, 2.24, -2.86).rotation.z = 0.53;
      for (let [i, x, z, a] of [
        [3, -1.56, 1.15, 0.48],
        [3, -1.26, 1.5, 0.13],
        [1, 1.53, 1.22, -0.64],
        [0, 0.71, 1.72, 0.82],
        [0, 0.36, 1.88, -0.2],
        [0, 1.05, 1.86, -0.4],
        [2, 1.42, 0.68, 0.6],
        [2, 1.52, 0.62, -0.18],
      ]) {
        let b = spice(root, i);
        b.position.set(x, -0.84, z);
        b.rotation.y = a;
      }
    } else {
      for (let j of [-1, 1])
        leaf(root, 0, 0.6, 0, 1.45, j < 0 ? pi : 0).rotation.z = 0.65;
      tube(
        root,
        material("#f9ac1a", 0.24, 0.3),
        id === 4
          ? [
              [-0.45, 1.89, 0],
              [-0.26, 2.24, 0],
              [0.33, 2.21, 0],
              [0.42, 1.81, 0],
              [0, 1.43, 0],
              [0, 1.29, 0],
            ]
          : [
              [0, 0.72, 0],
              [-0.55, 1.65, 0],
              [0, 2.25, 0],
              [0.55, 1.65, 0],
              [0, 0.72, 0],
            ],
        0.135,
      );
      if (id === 4) ball(root, "#efa712", 0, 0.91, 0, 0.15);
    }
  }
  if (id <= 3 || id === 17) {
    if (!pot) {
      ball(root, "#fff5db", 0, -0.29, 0, 1.74, 0.23, 1.74);
      ring(root, gold, 1.64, -0.2);
      ring(root, "#174d36", 1.5, -0.16);
    }
    let y = pot ? 0.6 : -0.13;
    if (id !== 3) rice(layers[0], pot ? 1.13 : 1.41, y);
    if (id === 3)
      for (let j = -1; j <= 1; j++) {
        tube(
          root,
          gold,
          [
            [-1.55, 0.04, j * 0.5],
            [0, 0.04, j * 0.5],
            [1.55, 0.04, j * 0.5],
          ],
          0.034,
        );
        for (let k = -6; k <= 6; k++)
          meat(root, k * 0.17, 0.08, j * 0.5, 0.185);
      }
    else if (id !== 17) {
      for (let j = 0; j < 8; j++)
        meat(
          layers[1],
          0.72 * Math.sin(j * 2.4),
          y + 0.25,
          0.72 * Math.cos(j * 2.4),
          0.18 + rand() * 0.065,
        );
      if (id === 2)
        for (let j of [-1, 1]) {
          ball(root, "#fff9de", j * 1.1, 0.15, 0, 0.29, 0.18, 0.37);
          ball(root, "#ffab11", j * 1.1, 0.31, 0, 0.15, 0.06, 0.15);
        }
      for (let j = 0; j < 38; j++) {
        let x = rand() * 1.5 - 0.75,
          z = rand() * 1.5 - 0.75;
        tube(
          layers[2],
          j % 2 ? "#ac470e" : "#642606",
          [
            [x, y + 0.39, z],
            [x + 0.11, y + 0.44, z + 0.07],
            [x + 0.23, y + 0.39, z - 0.06],
          ],
          0.015,
        );
      }
      for (let j = 0; j < 2; j++) {
        let b = spice(layers[3], 3);
        b.position.set(j * 0.48 - 0.26, y + 0.5, j * 0.52 - 0.28);
        b.rotation.y = 0.58;
      }
      spice(layers[4], 2).position.set(-0.38, y + 0.55, 0.16);
    }
  }
  if (id >= 6 && id < 14) {
    let b = spice(root, id - 6);
    b.scale.setScalar(id === 6 ? 6 : 2.6);
    if (id === 8) b.position.x = -1;
  }
  if (id === 0 || id === 14) {
    ball(spoon, gold, 0, 0, 0, 0.47, 0.098, 0.36);
    tube(
      spoon,
      gold,
      [
        [0.38, 0, 0],
        [1, 0.19, 0],
        [1.86, 0.51, 0],
      ],
      0.055,
    );
    if (!id) {
      let b = new T.Group();
      spoon.add(b);
      rice(b, 1, 0);
      b.scale.setScalar(0.34);
    } else spoon.position.x = -0.72;
  }
  if (id === 15 || id === 19) {
    ball(root, id === 15 ? "#55514a" : "#ad6732", 0, 0, 0, 1.42, 0.29, 0.29);
    if (id === 15) ball(root, "#373934", 0, -0.47, 0, 1.65, 0.26, 1);
    else
      tube(
        root,
        "#723812",
        [
          [-1.8, 0, 0],
          [0, 0, 0],
          [1.8, 0, 0],
        ],
        0.11,
      );
  }
  if (id === 16) {
    mesh(root, new T.CylinderGeometry(0.89, 0.78, 1, 64), copper);
    ball(root, "#e69810", 0, 0.5, 0, 0.83, 0.17, 0.83);
    ball(lid, gold, 0, 0.58, 0, 0.93, 0.12, 0.93);
  }
  if (id === 18)
    for (let j = 0; j < 5; j++)
      ball(layers[j], "#e9b66b", 0, j * 0.078 - 0.2, 0, 1.27, 0.069, 1.27);
  return { root, lid, layers, spoon };
}
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
function Model({ id, progress, open, drag, zoom }: any) {
  const { scene } = useGLTF(import.meta.env.BASE_URL + "handi.glb");
  const { root, lid, layers, spoon } = useMemo(
    () => build(scene, id),
    [scene, id],
  );
  useEffect(
    () => () => {
      root.traverse((o: any) => {
        o.geometry?.dispose();
        o.material?.bumpMap?.dispose();
        o.material?.dispose();
        if (o.isInstancedMesh) o.dispose();
      });
    },
    [root],
  );
  const steam = useRef<any>(null);
  useFrame(({ clock }, dt) => {
    let t = progress?.current || 0,
      k = Math.min(1, dt * 7),
      f = Math.min(1, Math.max(0, (t - 0.15) * 5)),
      e = Math.max(0, Math.min(1, (t - 0.5) * 5, (0.9 - t) * 6.67)),
      s = Math.max(0, (t - 0.9) * 10);
    let a = open ? 1 : f;
    if (!id) layers.forEach((l) => (l.visible = lid.position.y > 0.42));
    lid.position.y += (a * 3.8 - lid.position.y) * k;
    lid.position.x = lid.position.y * 0.88;
    lid.rotation.z = -lid.position.y * 0.19;
    lid.scale.setScalar(Math.max(0, 1 - Math.max(0, lid.position.y - 2.8)));
    root.rotation.y +=
      (drag.current +
        0.18 * f +
        (id >= 6 && !reduced ? 0.22 * Math.sin(clock.elapsedTime) : 0) -
        root.rotation.y) *
      k;
    root.rotation.x +=
      ((id === 0
        ? 0.31 + f * 0.19 - e * 0.27
        : id === 4 || id === 5
          ? 0.17
          : 0.53) -
        root.rotation.x) *
      k;
    root.scale.setScalar(
      zoom * (id === 0 ? 1 + 0.045 * f - 0.39 * e - 0.18 * s : 1),
    );
    root.position.y =
      id === 0 ? -0.06 - e * 0.83 - 0.34 * s : id === 4 || id === 5 ? -0.67 : 0;
    layers.forEach(
      (l, i) =>
        (l.position.y +=
          ((id === 18 && open
            ? i * 0.23
            : id === 17 && open
              ? 0.4
              : e * (0.52 + i * 0.76)) -
            l.position.y) *
          k),
    );
    if (!id) {
      spoon.position.set(3.7 * (1 - s), 0.93 + s * 0.64, 0.4);
      spoon.visible = s > 0;
      steam.current.material.uniforms.time.value = clock.elapsedTime;
      steam.current.material.uniforms.alpha.value = a * (1 - e);
    }
  });
  return (
    <>
      <primitive object={root} />
      {!id && (
        <mesh ref={steam} position={[0, 1.4, 1]}>
          <planeGeometry args={[2.6, 2.2]} />
          <shaderMaterial
            transparent
            depthWrite={false}
            uniforms={{ time: { value: 0 }, alpha: { value: 0 } }}
            vertexShader="varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}"
            fragmentShader="varying vec2 v;uniform float time,alpha;void main(){float x=v.x+.05*sin(v.y*8.-time*2.);gl_FragColor=vec4(1.,.98,.89,alpha*.32*pow(abs(sin(x*16.+sin(v.y*10.-time))),6.)*sin(v.y*3.14)*sin(v.x*3.14));}"
          />
        </mesh>
      )}
    </>
  );
}
export default function Scene({
  id = 0,
  progress,
  open,
  toggle,
  zoom = 1,
  swipe,
}: any) {
  const box = useRef<HTMLDivElement>(null),
    [seen, observe] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([x]) => observe(x.isIntersecting), {
      rootMargin: "120px",
    });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  const drag = useRef(0),
    start = useRef(0),
    [active, set] = useState(false);
  return (
    <div
      ref={box}
      className="scene"
      onPointerDown={(e) => {
        start.current = e.clientX;
        set(true);
        e.currentTarget.setPointerCapture(e.pointerId);
      }}
      onPointerMove={(e) => {
        if (active) drag.current += e.movementX * 0.014;
      }}
      onPointerCancel={() => set(false)}
      onPointerUp={(e) => {
        set(false);
        let x = e.clientX - start.current;
        if (Math.abs(x) < 6) toggle?.();
        else if (e.pointerType === "touch" && Math.abs(x) > 80)
          swipe?.(x < 0 ? 1 : -1);
      }}
    >
      <Canvas
        frameloop={seen ? "always" : "never"}
        orthographic
        camera={{ position: [0, 0, 8], zoom: 100 }}
        onCreated={({ camera, size }) => {
          camera.zoom = Math.min(size.width / 5.55, size.height / 4.6);
          camera.updateProjectionMatrix();
        }}
        dpr={[1, 1.6]}
        gl={{ antialias: true }}
      >
        <Resize />
        <ambientLight intensity={0.86} />
        <directionalLight position={[-4, 6, 4]} intensity={1.6} />
        <Environment resolution={128}>
          <color attach="background" args={["#877466"]} />
          {[-1, 1].map((i) => (
            <Lightformer
              key={i}
              position={[i * 4, 2, 2]}
              rotation={[0, -i * 1, 0]}
              scale={[3, 8, 1]}
              intensity={i === 1 ? 1.5 : 3.5}
            />
          ))}
          <Lightformer
            position={[0, 5, 0]}
            rotation={[pi / 2, 0, 0]}
            scale={9}
            intensity={3}
          />
        </Environment>
        <Model {...{ id, progress, open, drag, zoom }} />
      </Canvas>
    </div>
  );
}
function Resize() {
  useFrame(({ camera, size }) => {
    camera.zoom = Math.min(size.width / 5.55, size.height / 4.6);
    camera.updateProjectionMatrix();
  });
  return null;
}
