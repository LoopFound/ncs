"use client";

import { useEffect, useMemo, useRef } from "react";
import { createRoot, extend, useFrame, useThree } from "@react-three/fiber";
import { LinearFilter, Mesh, PlaneGeometry, ShaderMaterial, TextureLoader, Vector2, type Texture } from "three";

// Only these three classes are registered, so the rest of three.js can be tree-shaken away.
extend({ Mesh, PlaneGeometry, ShaderMaterial });

const CAMERA_Z = 2.35;
const FOV = 42;

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uScrollVelocity;
  uniform float uStrength;
  uniform vec2 uPointer;
  uniform vec2 uCropScale;
  uniform vec2 uCropOffset;
  varying vec2 vUv;
  varying float vWave;
  varying float vSlope;

  float silk(vec2 p) {
    float wave = sin(p.x * 5.2 + p.y * 1.6 + uTime * 0.95) * 0.032;
    wave += cos(p.y * 4.0 - uTime * 0.75 + uPointer.x * 1.4) * 0.023;
    wave += sin(p.y * 9.0 + uTime * 1.8) * uScrollVelocity;
    float reach = distance(p, uPointer * 0.5);
    wave += (uStrength - 1.0) * 0.07 * exp(-reach * reach * 9.0) * cos(reach * 11.0 - uTime * 1.6);
    return wave;
  }

  void main() {
    vUv = uv * uCropScale + uCropOffset;
    vec2 p = uv - 0.5;
    // Still above 0.72 of the photo, where the face is; fullest across the lower drape and border.
    float drape = 1.0 - smoothstep(0.30, 0.72, vUv.y);
    // Held at the frame, so the cloth never pulls away from its rounded border.
    vec2 edge = smoothstep(0.0, 0.1, uv) * smoothstep(0.0, 0.1, 1.0 - uv);
    float hold = drape * edge.x * edge.y;
    float wave = silk(p);
    vWave = clamp(wave, -0.11, 0.11) * hold;
    vSlope = (silk(p + vec2(0.01, 0.006)) - wave) * 100.0 * hold;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position + vec3(0.0, 0.0, vWave), 1.0);
  }
`;

const fragmentShader = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uTime;
  uniform vec2 uPointer;
  varying vec2 vUv;
  varying float vWave;
  varying float vSlope;

  void main() {
    vec4 tex = texture2D(uTexture, vUv);
    // Folds catch and lose the light; bright warm threads glint a little more than matte silk.
    vec3 cloth = tex.rgb * (1.0 + vSlope * 0.55);
    float zari = smoothstep(0.38, 0.80, tex.r * 0.65 + tex.g * 0.35 - tex.b * 0.25);
    float sweep = smoothstep(0.55, 1.0, sin(vUv.x * 3.0 + vUv.y * 2.0 + uTime * 0.55 + uPointer.x));
    float drape = 1.0 - smoothstep(0.30, 0.72, vUv.y);
    vec3 sheen = vec3(1.0, 0.91, 0.62) * zari * (max(vWave, 0.0) * 1.8 + sweep * 0.10 * drape);
    gl_FragColor = vec4(cloth + sheen, 1.0);
  }
`;

interface SilkProps {
    texture: Texture;
    /** CSS object-position of the photo underneath, as fractions. */
    focus: [number, number];
    interactive: boolean;
    host: HTMLElement;
    onReady: () => void;
}

function Silk({ texture, focus, interactive, host, onReady }: SilkProps) {
    const material = useRef<ShaderMaterial>(null);
    const size = useThree((state) => state.size);
    const setFrameloop = useThree((state) => state.setFrameloop);
    const pointer = useRef(new Vector2());
    const scroll = useRef({ y: 0, velocity: 0, painted: false });

    const uniforms = useMemo(() => ({
        uTexture: { value: texture },
        uTime: { value: 0 },
        uScrollVelocity: { value: 0 },
        uStrength: { value: interactive ? 2 : 1 },
        uPointer: { value: new Vector2() },
        uCropScale: { value: new Vector2(1, 1) },
        uCropOffset: { value: new Vector2() },
    }), [texture, interactive]);

    useEffect(() => {
        const move = (e: PointerEvent) => {
            const box = host.getBoundingClientRect();
            pointer.current.set(((e.clientX - box.left) / box.width) * 2 - 1, 1 - ((e.clientY - box.top) / box.height) * 2);
        };
        host.addEventListener("pointermove", move);
        // Nothing is rendered while the photo is off screen.
        const observer = new IntersectionObserver(([entry]) => setFrameloop(entry.isIntersecting ? "always" : "never"));
        observer.observe(host);
        scroll.current.y = window.scrollY;
        return () => {
            host.removeEventListener("pointermove", move);
            observer.disconnect();
        };
    }, [host, setFrameloop]);

    useFrame((_, delta) => {
        const u = material.current?.uniforms;
        if (!u) return;
        const image = texture.image as HTMLImageElement;
        const frameAspect = size.width / size.height;
        const imageAspect = image.width / image.height;
        // The same crop as object-fit: cover.
        const sx = Math.min(1, frameAspect / imageAspect);
        const sy = Math.min(1, imageAspect / frameAspect);
        u.uCropScale.value.set(sx, sy);
        u.uCropOffset.value.set((1 - sx) * focus[0], (1 - sy) * (1 - focus[1]));

        const step = Math.min(delta, 0.05);
        const s = scroll.current;
        const speed = (window.scrollY - s.y) / Math.max(delta, 0.001);
        s.y = window.scrollY;
        s.velocity += (Math.max(-0.04, Math.min(0.04, speed * 0.00002)) - s.velocity) * 0.08;
        u.uTime.value += step;
        u.uScrollVelocity.value = s.velocity;
        u.uPointer.value.lerp(pointer.current, 0.06);
        if (!s.painted) {
            s.painted = true;
            requestAnimationFrame(onReady);
        }
    });

    const height = 2 * CAMERA_Z * Math.tan((FOV * Math.PI) / 360);
    return (
        <mesh scale={[height * (size.width / size.height), height, 1]}>
            <planeGeometry args={[1, 1, 64, 64]} />
            <shaderMaterial ref={material} vertexShader={vertexShader} fragmentShader={fragmentShader} uniforms={uniforms} />
        </mesh>
    );
}

export interface SilkDrapeCanvasProps {
    imageSrc: string;
    focus?: [number, number];
    interactive?: boolean;
    onReady: () => void;
    /** WebGL is unavailable or the photo could not be loaded: keep showing the plain image. */
    onError?: () => void;
}

/** The photo on a softly moving silk plane, filling its positioned parent. */
export default function SilkDrapeCanvas({ imageSrc, focus = [0.5, 0.5], interactive = false, onReady, onError }: SilkDrapeCanvasProps) {
    const ref = useRef<HTMLDivElement>(null);
    const callbacks = useRef({ onReady, onError });
    useEffect(() => { callbacks.current = { onReady, onError }; });
    const [focusX, focusY] = focus;

    useEffect(() => {
        const host = ref.current!;
        // A fresh canvas per mount: a disposed WebGL context cannot be reused.
        const canvas = document.createElement("canvas");
        canvas.style.cssText = "display:block;width:100%;height:100%";
        host.appendChild(canvas);
        let root: ReturnType<typeof createRoot> | undefined;
        let resize: ResizeObserver | undefined;
        let texture: Texture | undefined;
        let cancelled = false;

        const start = async () => {
            const loaded = await new TextureLoader().loadAsync(imageSrc);
            if (cancelled) return loaded.dispose();
            texture = loaded;
            // The shader works in the photo's own sRGB values, so the plane matches the image beneath exactly.
            texture.generateMipmaps = false;
            texture.minFilter = LinearFilter;
            root = createRoot(canvas);
            const measure = () => ({ width: host.clientWidth, height: host.clientHeight, top: 0, left: 0 });
            await root.configure({
                dpr: [1, 1.5],
                size: measure(),
                camera: { position: [0, 0, CAMERA_Z], fov: FOV },
                gl: { antialias: true, alpha: true, powerPreference: "high-performance" },
            });
            if (cancelled) return;
            const store = root.render(
                <Silk texture={texture} focus={[focusX, focusY]} interactive={interactive} host={host} onReady={() => callbacks.current.onReady()} />,
            );
            resize = new ResizeObserver(() => {
                const { width, height } = measure();
                if (width && height) store.getState().setSize(width, height);
            });
            resize.observe(host);
        };
        start().catch(() => { if (!cancelled) callbacks.current.onError?.(); });

        return () => {
            cancelled = true;
            resize?.disconnect();
            root?.unmount();
            texture?.dispose();
            canvas.remove();
        };
    }, [imageSrc, interactive, focusX, focusY]);

    return <div ref={ref} aria-hidden="true" className="absolute inset-0" />;
}
