'use client';

import { useEffect, useRef, useState } from 'react';
import { PipesGraphic } from './PipeGraphics';

const VERTEX = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`;

/** Ray-marched flanged T-pipe: solid cylinders with the bores cut out, lit like a hologram. */
const FRAGMENT = `
precision highp float;
uniform vec2 uSize;
uniform float uTime;
uniform vec2 uTurn;

mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
float cyl(float radial,float axial,float r,float h){
  vec2 d=vec2(radial-r,abs(axial)-h);
  return min(max(d.x,d.y),0.)+length(max(d,0.));
}
float smin(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return min(a,b)-h*h*k*.25;}
// ring: position on the flange plane, axial: distance along the pipe from the flange
float bolts(vec2 ring,float axial){
  float sector=6.2831853/8.;
  float a=atan(ring.y,ring.x);
  a=mod(a+sector*.5,sector)-sector*.5;
  vec2 q=length(ring)*vec2(cos(a),sin(a));
  return cyl(length(q-vec2(.565,0.)),axial,.045,.125);
}
// x: distance, y: 1.0 on steel parts
vec2 scene(vec3 p){
  p.y+=.3;
  float rx=length(p.yz),ry=length(p.xz);
  float ax=abs(p.x)-1.28;
  float body=smin(cyl(rx,p.x,.42,1.32),cyl(ry,p.y-.575,.42,.575),.12);
  float steel=min(cyl(rx,ax,.68,.07),cyl(ry,p.y-1.1,.68,.07));
  steel=min(steel,min(bolts(p.yz,ax),bolts(p.xz,p.y-1.1)));
  float bore=min(cyl(rx,p.x,.33,3.),cyl(ry,p.y-1.5,.33,1.5));
  return vec2(max(min(body,steel),-bore),step(steel,body));
}
vec3 normalAt(vec3 p){
  vec2 e=vec2(.002,0.);
  return normalize(vec3(
    scene(p+e.xyy).x-scene(p-e.xyy).x,
    scene(p+e.yxy).x-scene(p-e.yxy).x,
    scene(p+e.yyx).x-scene(p-e.yyx).x));
}
vec3 toModel(vec3 v){v.yz=rot(uTurn.y)*v.yz;v.xz=rot(uTurn.x)*v.xz;return v;}

void main(){
  vec2 uv=(gl_FragCoord.xy*2.-uSize)/min(uSize.x,uSize.y);
  vec3 ro=vec3(0.,0.,5.4),rd=normalize(vec3(uv,-2.75));
  float b=dot(ro,rd),disc=b*b-(dot(ro,ro)-3.8);
  gl_FragColor=vec4(0.);
  if(disc<0.)return;
  float t=-b-sqrt(disc),end=-b+sqrt(disc),near=1.;
  vec3 o=toModel(ro),d=toModel(rd);
  bool hit=false;
  for(int i=0;i<90;i++){
    float s=scene(o+d*t).x;
    near=min(near,s);
    if(s<.0015){hit=true;break;}
    t+=s*.9;
    if(t>end)break;
  }
  if(!hit){
    float glow=.42*exp(-16.*max(near,0.));
    gl_FragColor=vec4(vec3(.16,.80,.50)*glow,glow);
    return;
  }
  vec3 p=o+d*t,n=normalAt(p),q=p+vec3(0.,.3,0.);
  float steel=scene(p).y;
  float light=max(dot(n,toModel(normalize(vec3(-.5,.8,.7)))),0.);
  float shine=pow(max(dot(reflect(d,n),toModel(normalize(vec3(-.4,.7,.8)))),0.),36.);
  float rim=pow(1.-max(dot(n,-d),0.),2.4);
  bool alongX=length(q.yz)<.335;
  bool inside=alongX||(length(q.xz)<.335&&q.y>.2);

  vec3 col=mix(vec3(.05,.46,.28),vec3(.56,.66,.63),steel);
  col*=.38+.85*light;
  if(inside){
    float along=alongX?q.x:q.y;
    float flow=smoothstep(.55,1.,sin(along*11.-uTime*4.5));
    col=vec3(.01,.15,.09)+vec3(.20,.95,.60)*flow*.75;
  }else{
    float ring=smoothstep(.93,1.,abs(cos(q.x*15.)))*(1.-steel);
    col+=vec3(.25,1.,.65)*ring*.22;
  }
  col+=vec3(.35,1.,.72)*rim*.75+vec3(1.)*shine*.65;
  float y=uv.y;
  col*=.93+.07*sin(gl_FragCoord.y*1.6);
  float sweep=exp(-pow((y-(mod(uTime*.45,2.6)-1.3))*9.,2.));
  col+=vec3(.30,1.,.70)*sweep*.45;
  float alpha=.95;
  gl_FragColor=vec4(min(col,vec3(1.))*alpha,alpha);
}`;

export function PipeHologram() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false });
    if (!gl) {
      setUnsupported(true);
      return;
    }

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
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn('Pipe hologram:', gl.getProgramInfoLog(program));
      setUnsupported(true);
      return;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, 'a');
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const uSize = gl.getUniformLocation(program, 'uSize');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uTurn = gl.getUniformLocation(program, 'uTurn');

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let yaw = 0.7;
    let tilt = 0.38;
    let time = 0;
    let last = 0;
    let frame = 0;
    let visible = true;
    let drag: { x: number; y: number } | null = null;

    const draw = () => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uSize, canvas.width, canvas.height);
      gl.uniform1f(uTime, time);
      gl.uniform2f(uTurn, yaw, tilt);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    const loop = (now: number) => {
      frame = requestAnimationFrame(loop);
      if (now - last < 30) return; // about 30 frames a second
      const step = Math.min((now - last) / 1000, 0.1);
      last = now;
      time += step;
      if (!drag) yaw += step * 0.45;
      draw();
    };
    const update = () => {
      cancelAnimationFrame(frame);
      if (!still && visible && !document.hidden) frame = requestAnimationFrame(loop);
    };

    const resize = new ResizeObserver(() => {
      const side = Math.min(640, Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio || 1, 1.5)));
      canvas.width = canvas.height = Math.max(1, side);
      draw();
    });
    resize.observe(canvas);
    const seen = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    seen.observe(canvas);

    const down = (e: PointerEvent) => {
      drag = { x: e.clientX, y: e.clientY };
      canvas.setPointerCapture(e.pointerId);
    };
    const move = (e: PointerEvent) => {
      if (!drag) return;
      yaw += (e.clientX - drag.x) * 0.01;
      tilt = Math.max(-0.2, Math.min(1.1, tilt + (e.clientY - drag.y) * 0.006));
      drag = { x: e.clientX, y: e.clientY };
      if (still) draw();
    };
    const up = () => {
      drag = null;
    };
    canvas.addEventListener('pointerdown', down);
    canvas.addEventListener('pointermove', move);
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
    document.addEventListener('visibilitychange', update);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      seen.disconnect();
      canvas.removeEventListener('pointerdown', down);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', up);
      canvas.removeEventListener('pointercancel', up);
      document.removeEventListener('visibilitychange', update);
    };
  }, []);

  if (unsupported) {
    return (
      <div className="relative h-full w-full">
        <PipesGraphic />
      </div>
    );
  }
  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label="Rotating 3D model of a flanged pipe"
      className="h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
    />
  );
}
