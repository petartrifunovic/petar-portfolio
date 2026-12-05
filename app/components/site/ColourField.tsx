'use client';

import { useEffect, useRef } from 'react';

// Grey silk, fixed behind the page: long soft folds of light and shadow that drift slowly, move
// on with the scroll and catch the light where the mouse is. It follows the theme and only draws
// while a light chapter (.light) is on screen. Without WebGL the CSS fallback stays.
const VS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';

// The cloth is a height field: folds along one slant, bent by slow noise. Its slope gives the
// shading, lit from the top left; a narrow sheen sits where the cloth faces the light.
const FS = `
#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 uRes;uniform float uTime;uniform vec2 uMouse;uniform float uScroll;
uniform vec3 uPaper;uniform vec3 uShade;uniform vec3 uLight;uniform float uAmt;
vec3 mod289(vec3 x){return x-floor(x*(1./289.))*289.;}
vec2 mod289(vec2 x){return x-floor(x*(1./289.))*289.;}
vec3 permute(vec3 x){return mod289(((x*34.)+1.)*x);}
float sn(vec2 v){const vec4 C=vec4(.211324865405187,.366025403784439,-.577350269189626,.024390243902439);vec2 i=floor(v+dot(v,C.yy));vec2 x0=v-i+dot(i,C.xx);vec2 i1=(x0.x>x0.y)?vec2(1.,0.):vec2(0.,1.);vec4 x12=x0.xyxy+C.xxzz;x12.xy-=i1;i=mod289(i);vec3 p=permute(permute(i.y+vec3(0.,i1.y,1.))+i.x+vec3(0.,i1.x,1.));vec3 m=max(.5-vec3(dot(x0,x0),dot(x12.xy,x12.xy),dot(x12.zw,x12.zw)),0.);m=m*m;m=m*m;vec3 x=2.*fract(p*C.www)-1.;vec3 h=abs(x)-.5;vec3 ox=floor(x+.5);vec3 a0=x-ox;m*=1.79284291400159-.85373472095314*(a0*a0+h*h);vec3 g;g.x=a0.x*x0.x+h.x*x0.y;g.yz=a0.yz*x12.xz+h.yz*x12.yw;return 130.*dot(m,g);}
float silk(vec2 p,float t){
vec2 w=vec2(sn(p*.6+vec2(t*.05,0.)),sn(p*.6+vec2(4.1,-t*.04)));
vec2 r=p+.5*w;
float ph=dot(r,vec2(.8,.6))*6.5+1.3*sn(r*1.1+vec2(0.,t*.03))+t*.16+uScroll*.9;
return sin(ph)+.28*sin(ph*2.2+r.y*2.5);
}
void main(){
vec2 uv=gl_FragCoord.xy/uRes;
float asp=uRes.x/uRes.y;
vec2 p=vec2(uv.x*asp,uv.y);
float t=uTime*.6;
float e=2./uRes.y;
float h=silk(p,t);
vec2 g=vec2(silk(p+vec2(e,0.),t)-h,silk(p+vec2(0.,e),t)-h)/e;
vec3 n=normalize(vec3(-g*.055,1.));
vec3 L=normalize(vec3(-.55+uMouse.x*.7,.6+uMouse.y*.5,.75));
float lit=dot(n,L)-L.z;
float spec=pow(max(dot(n,normalize(L+vec3(0.,0.,1.))),0.),70.);
float m=.3+.7*smoothstep(-.1,1.05,uv.x*.72+uv.y*.28);
float sh=clamp(-lit*2.6,0.,1.);
float hi=clamp(lit*2.6,0.,1.)*.45+spec*.6;
vec3 o=mix(uPaper,uShade,sh*m*uAmt);
o=mix(o,uLight,hi*m*uAmt);
gl_FragColor=vec4(o,1.);
}`;

type Rgb = [number, number, number];

const hex = (value: string): Rgb => [
  parseInt(value.slice(1, 3), 16) / 255,
  parseInt(value.slice(3, 5), 16) / 255,
  parseInt(value.slice(5, 7), 16) / 255,
];

// The cloth's flat colour, its deepest shadow and its brightest sheen. Kept close together, so
// the type over it reads as well as it does on plain paper or ink.
const PALETTES: Record<'light' | 'dark', { paper: Rgb; shade: Rgb; light: Rgb; amt: number }> = {
  light: {
    paper: hex('#F7F7F3'),
    shade: hex('#C9CBC6'),
    light: hex('#FFFFFF'),
    amt: 1,
  },
  dark: {
    paper: hex('#03141C'),
    shade: hex('#00080C'),
    light: hex('#2F3A3E'),
    amt: 1,
  },
};

const SCALE = 0.5;

const currentPalette = () =>
  PALETTES[document.documentElement.classList.contains('dark') ? 'dark' : 'light'];

const ColourField = () => {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const cv = canvasRef.current;
    if (!wrap || !cv) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let gl: WebGLRenderingContext | null = null;
    try {
      gl = cv.getContext('webgl', {
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
      });
    } catch {
      gl = null;
    }
    if (!gl) return;

    const ctx = gl;
    const shader = (type: number, src: string) => {
      const s = ctx.createShader(type);
      if (!s) throw new Error('shader');
      ctx.shaderSource(s, src);
      ctx.compileShader(s);
      if (!ctx.getShaderParameter(s, ctx.COMPILE_STATUS)) {
        throw new Error(ctx.getShaderInfoLog(s) || 'shader');
      }
      return s;
    };

    let prog: WebGLProgram | null;
    try {
      prog = ctx.createProgram();
      if (!prog) throw new Error('program');
      ctx.attachShader(prog, shader(ctx.VERTEX_SHADER, VS));
      ctx.attachShader(prog, shader(ctx.FRAGMENT_SHADER, FS));
      ctx.linkProgram(prog);
      if (!ctx.getProgramParameter(prog, ctx.LINK_STATUS)) throw new Error('link');
    } catch {
      return;
    }

    ctx.useProgram(prog);
    ctx.bindBuffer(ctx.ARRAY_BUFFER, ctx.createBuffer());
    ctx.bufferData(ctx.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), ctx.STATIC_DRAW);
    const loc = ctx.getAttribLocation(prog, 'p');
    ctx.enableVertexAttribArray(loc);
    ctx.vertexAttribPointer(loc, 2, ctx.FLOAT, false, 0, 0);

    const uRes = ctx.getUniformLocation(prog, 'uRes');
    const uTime = ctx.getUniformLocation(prog, 'uTime');
    const uMouse = ctx.getUniformLocation(prog, 'uMouse');
    const uScroll = ctx.getUniformLocation(prog, 'uScroll');
    const uShade = ctx.getUniformLocation(prog, 'uShade');
    const uLight = ctx.getUniformLocation(prog, 'uLight');
    const uPaper = ctx.getUniformLocation(prog, 'uPaper');
    const uAmt = ctx.getUniformLocation(prog, 'uAmt');

    let pal = currentPalette();
    let mx = 0;
    let my = 0;
    let tx = 0;
    let ty = 0;
    let visible = true;
    let raf = 0;
    let lost = false;
    let alive = true;
    let first = true;
    const t0 = performance.now();

    const draw = (now: number) => {
      const w = Math.max(1, Math.round(window.innerWidth * SCALE));
      const h = Math.max(1, Math.round(window.innerHeight * SCALE));
      if (cv.width !== w || cv.height !== h) {
        cv.width = w;
        cv.height = h;
        ctx.viewport(0, 0, w, h);
      }
      mx += (tx - mx) * 0.035;
      my += (ty - my) * 0.035;
      ctx.uniform2f(uRes, w, h);
      ctx.uniform1f(uTime, reduce ? 14 : (now - t0) / 1000);
      ctx.uniform2f(uMouse, mx, my);
      ctx.uniform1f(uScroll, window.scrollY / Math.max(1, window.innerHeight));
      ctx.uniform3fv(uShade, pal.shade);
      ctx.uniform3fv(uLight, pal.light);
      ctx.uniform3fv(uPaper, pal.paper);
      ctx.uniform1f(uAmt, pal.amt);
      ctx.drawArrays(ctx.TRIANGLES, 0, 3);
      if (first) {
        first = false;
        wrap.classList.add('ready');
      }
    };

    const loop = (now: number) => {
      raf = 0;
      if (!alive || lost || !visible || document.hidden) return;
      draw(now);
      if (!reduce) raf = requestAnimationFrame(loop);
    };

    const kick = () => {
      if (!raf) raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = 0.5 - e.clientY / window.innerHeight;
    };

    const onLost = (e: Event) => {
      e.preventDefault();
      lost = true;
      wrap.classList.remove('ready');
    };

    if (fine && !reduce) window.addEventListener('pointermove', onPointer, { passive: true });
    cv.addEventListener('webglcontextlost', onLost);
    document.addEventListener('visibilitychange', kick);
    window.addEventListener('resize', kick);
    if (reduce) window.addEventListener('scroll', kick, { passive: true });

    // The theme toggle flips html.dark; the cloth follows it.
    const theme = new MutationObserver(() => {
      pal = currentPalette();
      kick();
    });
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

    // Draw only while a light chapter is on screen; the sheets cover the field anyway.
    const seen = new Set<Element>();
    const io =
      'IntersectionObserver' in window
        ? new IntersectionObserver((entries) => {
            entries.forEach((en) => (en.isIntersecting ? seen.add(en.target) : seen.delete(en.target)));
            visible = seen.size > 0;
            if (visible) kick();
          })
        : null;
    document.querySelectorAll('.light').forEach((el) => io?.observe(el));

    kick();

    return () => {
      alive = false;
      cancelAnimationFrame(raf);
      raf = 0;
      theme.disconnect();
      io?.disconnect();
      window.removeEventListener('pointermove', onPointer);
      cv.removeEventListener('webglcontextlost', onLost);
      document.removeEventListener('visibilitychange', kick);
      window.removeEventListener('resize', kick);
      window.removeEventListener('scroll', kick);
    };
  }, []);

  return (
    <div ref={wrapRef} className='field' aria-hidden='true'>
      <div className='field__fallback' />
      <canvas ref={canvasRef} />
    </div>
  );
};

export default ColourField;
