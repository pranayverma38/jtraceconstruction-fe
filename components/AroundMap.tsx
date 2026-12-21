"use client";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, useTexture } from "@react-three/drei";
import { cn } from "@/lib/cn";
import { Home } from "@/lib/messages";
import { clampKm, offsetKm } from "@/lib/aroundGeo";
import { Icon } from "./Icon";
import type { ActiveLocation } from "./Around";

/* ---- custom map shader: textured plane + soft circular "light" that follows the pointer (uv-space) ---- */
const vertexShader = /* glsl */ `
  #include <fog_pars_vertex>
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`;
const fragmentShader = /* glsl */ `
  #include <fog_pars_fragment>
  uniform sampler2D uMap;
  uniform vec2 uMouse;
  uniform float uHover;
  uniform float uRadius;
  uniform float uSoftness;
  uniform float uStrength;
  varying vec2 vUv;
  void main() {
    vec4 baseColor = texture2D(uMap, vUv);
    if (baseColor.a < 0.01) discard;
    float dist = distance(vUv, uMouse);
    float circle = 1.0 - smoothstep(uRadius - uSoftness, uRadius, dist);
    float light = circle * uHover * uStrength;
    vec3 lightened = baseColor.rgb + (1.0 - baseColor.rgb) * light;
    gl_FragColor = vec4(lightened, baseColor.a);
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`;

const BASE_ROT_X = (-Math.PI / 2) * 0.42;
const BASE_ROT_Z = 0.08 * Math.PI;
// Plane position of the office pin. The map texture (public/home/mapc.webp, 11.2 km square, office at its centre)
// is offset so that the office lands here.
const ANCHOR: [number, number] = [-2.42, -1.08];
const KM_PER_UNIT = 11.2 / 7;
// Landmarks farther than this sit on the map edge along their true bearing (their real travel times are in the copy).
const MAX_KM = 4.0;
const positionFor = (lat: number, lng: number): [number, number, number] => {
  const o = offsetKm(lat, lng);
  const { dx, dy } = clampKm(o.dx, o.dy, MAX_KM);
  return [ANCHOR[0] + dx / KM_PER_UNIT, ANCHOR[1] + dy / KM_PER_UNIT, 0];
};

function Marker({ position, name, image, icon, isActive, onEnter, onLeave }: { position: [number, number, number]; name: string; image: string; icon: string; isActive: boolean; onEnter: () => void; onLeave: () => void }) {
  return (
    <Html as="div" position={position} center>
      <div className="group flex cursor-pointer flex-col items-center" onMouseEnter={onEnter} onMouseLeave={onLeave}>
        <img
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
          className={cn("pointer-events-none absolute -top-4 left-1/2 aspect-[1.44/1] w-66 max-w-none origin-bottom -translate-x-1/2 -translate-y-full rounded-[1.25rem] object-cover transition-all duration-500 group-hover:scale-100", isActive ? "scale-100" : "scale-0")}
        />
        <Icon name={icon} className={cn("text-golden group-hover:text-pine-green origin-bottom transition-all group-hover:scale-130", isActive && "text-pine-green scale-130", icon === "airport" ? "h-12 w-12" : "h-9 w-9")} />
        <p className={cn("text-golden small group-hover:text-pine-green w-20 text-center transition", isActive && "text-pine-green")}>{name}</p>
      </div>
    </Html>
  );
}

function Scene({ hoveredIndex, onHoverChange }: { hoveredIndex: ActiveLocation; onHoverChange: (i: ActiveLocation) => void }) {
  const locations = useMemo(
    () => Home.Around.locations.map((l) => ({ ...l, position: positionFor(l.lat, l.lng) })),
    [],
  );
  const group = useRef<THREE.Group>(null);
  const mat = useRef<THREE.ShaderMaterial>(null);
  const mouse = useRef({ x: 0, y: 0 });
  const hoverTarget = useRef(0);
  const map = useTexture("/home/mapc.webp");

  useEffect(() => {
    map.colorSpace = THREE.SRGBColorSpace;
    map.anisotropy = 8;
    map.needsUpdate = true;
  }, [map]);

  const uniforms = useMemo(
    () => ({
      fogColor: { value: new THREE.Color(0xfdfbef) },
      fogNear: { value: 1 },
      fogFar: { value: 1000 },
      fogDensity: { value: 0.00025 },
      uMap: { value: map },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uHover: { value: 0 },
      uRadius: { value: 0.05 },
      uSoftness: { value: 0.05 },
      uStrength: { value: 0.9 },
    }),
    [map],
  );

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      mouse.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 };
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const tx = BASE_ROT_X + 0.02 * mouse.current.y;
    const tz = BASE_ROT_Z + 0.03 * mouse.current.x;
    g.rotation.x += (tx - g.rotation.x) * 0.08;
    g.rotation.z += (tz - g.rotation.z) * 0.08;
    if (mat.current) {
      const u = mat.current.uniforms.uHover;
      u.value += (hoverTarget.current - u.value) * 0.12;
    }
  });

  return (
    <>
      <ambientLight intensity={1} />
      <directionalLight position={[10, 0, 20]} intensity={10} />
      <group
        ref={group}
        position={[2.15, 1.15, 0.44]}
        rotation={[BASE_ROT_X, 0, BASE_ROT_Z]}
        scale={0.9}
        onPointerMove={(e) => {
          if (e.uv && mat.current) mat.current.uniforms.uMouse.value.copy(e.uv);
        }}
        onPointerOver={() => (hoverTarget.current = 1)}
        onPointerOut={() => (hoverTarget.current = 0)}
      >
        <mesh position={[ANCHOR[0], ANCHOR[1], 0]}>
          <planeGeometry args={[7, 7]} />
          <shaderMaterial ref={mat} uniforms={uniforms} vertexShader={vertexShader} fragmentShader={fragmentShader} transparent fog />
        </mesh>
        {/* the office: gold bar + J-Trace pin + address */}
        <group position={[ANCHOR[0], ANCHOR[1], 0.01]}>
          <mesh rotation-z={1.09}>
            <boxGeometry args={[0.03, 0.22, 0.03]} />
            <meshStandardMaterial color="#A68150" />
          </mesh>
          <Html as="div" center position={[0, 0, 0.06]} className="w-7">
            <div
              className="group cursor-pointer"
              onMouseEnter={() => onHoverChange("office")}
              onMouseLeave={() => onHoverChange(null)}
            >
              <img className={cn("h-12 w-full origin-bottom transition-transform duration-300 group-hover:scale-110", hoveredIndex === "office" && "scale-110")} src="/icons/jtrace-pin.svg" alt="J-Trace Construction" />
              <p className="small text-pine-green absolute top-[calc(100%+0.25rem)] left-1/2 -translate-x-1/2 text-center font-medium whitespace-nowrap">{Home.Around.office.address}</p>
            </div>
          </Html>
        </group>
        {locations.map((l, i) => (
          <Marker key={l.name} position={l.position} name={l.name} image={l.image} icon={l.icon} isActive={hoveredIndex === i} onEnter={() => onHoverChange(i)} onLeave={() => onHoverChange(null)} />
        ))}
      </group>
    </>
  );
}

export default function AroundMap({ hoveredIndex, onHoverChange }: { hoveredIndex: ActiveLocation; onHoverChange: (i: ActiveLocation) => void }) {
  return (
    <Canvas camera={{ position: [0, -0.1, 4.1], fov: 42 }} className="absolute top-0 left-0 h-full w-full">
      <fog attach="fog" args={["#FDFBEF", 4, 8]} />
      <Scene hoveredIndex={hoveredIndex} onHoverChange={onHoverChange} />
    </Canvas>
  );
}
