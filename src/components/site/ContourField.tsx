'use client';

import { useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const VERTEX = `#version 300 es
in vec2 a; void main() { gl_Position = vec4(a, 0., 1.); }`;

/**
 * Contour lines of a slowly changing noise field, drawn over soft colour glows.
 * The cursor raises the field a little, so the lines bend around it.
 */
const FRAGMENT = `#version 300 es
precision highp float;
precision highp int;
uniform vec2 uRes; uniform vec2 uMouse; uniform float uTime; uniform float uScroll; uniform float uDark;
out vec4 color;

// Integer hash (pcg3d): exact, so neighbouring cells always agree on a corner.
vec3 hash(vec3 p) {
  uvec3 v = uvec3(ivec3(p) + 4096) * 1664525u + 1013904223u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  v ^= v >> 16u;
  v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
  return vec3(v) * (2. / 4294967295.) - 1.;
}
float noise(vec3 p) {
  vec3 i = floor(p), f = p - i, u = f * f * f * (f * (f * 6. - 15.) + 10.);
  return mix(
    mix(mix(dot(hash(i), f), dot(hash(i + vec3(1,0,0)), f - vec3(1,0,0)), u.x),
        mix(dot(hash(i + vec3(0,1,0)), f - vec3(0,1,0)), dot(hash(i + vec3(1,1,0)), f - vec3(1,1,0)), u.x), u.y),
    mix(mix(dot(hash(i + vec3(0,0,1)), f - vec3(0,0,1)), dot(hash(i + vec3(1,0,1)), f - vec3(1,0,1)), u.x),
        mix(dot(hash(i + vec3(0,1,1)), f - vec3(0,1,1)), dot(hash(i + vec3(1,1,1)), f - vec3(1,1,1)), u.x), u.y), u.z);
}
float glow(vec2 p, vec2 c, float r) { float d = length(p - c) / r; return exp(-d * d * 2.); }

void main() {
  float unit = min(uRes.y, uRes.x * 1.2);
  vec2 p = (gl_FragCoord.xy - .5 * uRes) / unit;
  vec2 edge = .5 * uRes / unit;
  float t = uTime;

  vec3 c = vec3(.965, .985, .955);
  c = mix(c, vec3(.68, .89, .58), .7 * glow(p, vec2(-edge.x * .85, edge.y * .8) + .06 * sin(t * .3), .55));
  c = mix(c, vec3(.74, .92, .65), .65 * glow(p, vec2(edge.x * .8, -edge.y * .65) + .07 * cos(t * .23), .55));
  c = mix(c, vec3(.80, .92, .95), .65 * glow(p, vec2(edge.x * .9, edge.y * .7), .5));
  c = mix(c, vec3(.88, .96, .84), .50 * glow(p, vec2(-edge.x * .05, -edge.y * .55) + .08 * sin(t * .19 + 2.), .42));

  vec3 night = vec3(.067, .094, .059)
    + vec3(.07, .17, .04) * glow(p, vec2(-edge.x * .85, edge.y * .8) + .06 * sin(t * .3), .6)
    + vec3(.05, .13, .05) * glow(p, vec2(edge.x * .8, -edge.y * .65) + .07 * cos(t * .23), .6);
  c = mix(c, night, uDark);

  vec2 q = p + vec2(0., -uScroll * .35);
  float f = noise(vec3(q * 1.9, t * .055)) + .35 * noise(vec3(q * 3.6 + 7., t * .07));
  f += .22 * exp(-dot(p - uMouse, p - uMouse) * 16.);
  float v = f * 6.5;
  float w = fwidth(v);
  float d = abs(fract(v - .5) - .5) / max(w, 1e-5);
  // Fade where the field is almost flat, otherwise a line turns into a blot.
  float line = (1. - smoothstep(.35, 1.35, d)) * smoothstep(.6, 3., w * unit);
  c = mix(c, mix(vec3(.27, .52, .20), vec3(.45, .75, .34), uDark), line * .26);
  color = vec4(c, 1.);
}`;

/** Fills its positioned parent. Without WebGL 2 the CSS glows remain. */
export function ContourField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const gl = canvas?.getContext('webgl2', { antialias: false, powerPreference: 'low-power' });
    if (!canvas || !gl) return;

    const program = gl.createProgram()!;
    for (const [type, source] of [
      [gl.VERTEX_SHADER, VERTEX],
      [gl.FRAGMENT_SHADER, FRAGMENT],
    ] as const) {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);

    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const attribute = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(attribute);
    gl.vertexAttribPointer(attribute, 2, gl.FLOAT, false, 0, 0);

    const uniform = (name: string) => gl.getUniformLocation(program, name);
    const uRes = uniform('uRes');
    const uMouse = uniform('uMouse');
    const uTime = uniform('uTime');
    const uScroll = uniform('uScroll');
    const uDark = uniform('uDark');
    const root = document.documentElement;

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const target = { x: 9, y: 9 };
    const mouse = { x: 9, y: 9 };
    let frame = 0;
    let last = 0;
    let visible = true;

    function draw(now: number) {
      if (!canvas || !gl) return;
      mouse.x += (target.x - mouse.x) * 0.08;
      mouse.y += (target.y - mouse.y) * 0.08;
      gl.uniform2f(uRes, canvas.width, canvas.height);
      gl.uniform2f(uMouse, mouse.x, mouse.y);
      gl.uniform1f(uTime, still ? 12 : 12 + now / 1000);
      gl.uniform1f(uScroll, still ? 0 : window.scrollY / window.innerHeight);
      gl.uniform1f(uDark, root.classList.contains('dark') ? 1 : 0);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }

    // About 30 frames a second is plenty for something this slow.
    function loop(now: number) {
      frame = requestAnimationFrame(loop);
      if (now - last < 31) return;
      last = now;
      draw(now);
    }

    const run = () => {
      cancelAnimationFrame(frame);
      if (!still && visible) frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      draw(performance.now());
    });
    resize.observe(canvas);

    const inView = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      run();
    });
    inView.observe(canvas);

    const theme = new MutationObserver(() => draw(performance.now()));
    theme.observe(root, { attributeFilter: ['class'] });

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const box = canvas.getBoundingClientRect();
      const unit = Math.min(box.height, box.width * 1.2);
      const x = (e.clientX - box.left - box.width / 2) / unit;
      const y = -(e.clientY - box.top - box.height / 2) / unit;
      if (target.x === 9) Object.assign(mouse, { x, y });
      Object.assign(target, { x, y });
    };
    if (!still) window.addEventListener('pointermove', onMove, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      inView.disconnect();
      theme.disconnect();
      window.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className={cn(
        'pointer-events-none h-full w-full bg-[radial-gradient(40%_60%_at_5%_5%,#bfe7aa,transparent),radial-gradient(40%_60%_at_95%_90%,#cdebbd,transparent)] bg-slate-50',
        className,
      )}
    />
  );
}
