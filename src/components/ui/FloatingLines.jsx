import { useEffect, useRef } from 'react';

/**
 * FloatingLines 컴포넌트
 * Hero 배경의 골드 라인 (WebGL). 장식용이라 WebGL이 없으면 아무것도 그리지 않는다.
 * - 첫 화면 로딩을 막지 않도록 페이지 로드 후 유휴 시간에 시작
 * - 화면 밖이거나 탭이 숨겨지면 정지, 모션 최소화 설정에서는 정지 화면 한 장만 표시
 */
const vertexShader = 'attribute vec2 p; void main() { gl_Position = vec4(p, 0.0, 1.0); }';

const fragmentShader = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uBend;

vec3 gradient(float t) {
  vec3 a = vec3(0.831, 0.647, 0.216);
  vec3 b = vec3(0.651, 0.486, 0.239);
  vec3 c = vec3(0.545, 0.412, 0.078);
  return t < 0.5 ? mix(a, b, t * 2.0) : mix(b, c, t * 2.0 - 1.0);
}

mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }

float wave(vec2 uv, float amp) {
  float y = sin(uv.x * 0.3 + uTime * 0.5) * 0.3 + sin(uv.x * 0.7 - uTime * 0.3) * 0.15 + sin(uv.x * 1.1 + uTime * 0.7) * 0.1;
  return 0.006 / (abs(uv.y - y * amp * 0.15) + 0.004);
}

void main() {
  vec2 uv = (2.0 * gl_FragCoord.xy - uRes) / uRes.y;
  uv.y *= -1.0;
  float l = log(length(uv) + 1.0);
  float bend = smoothstep(2.0, 0.0, length(uv - uMouse)) * uBend;
  vec3 col = vec3(0.0);
  vec2 q = uv * rot(0.2 * l);
  for (int i = 0; i < 12; i++) {
    float f = float(i);
    col += gradient(f / 11.0) * wave(q + vec2(6.0 * f + 5.0, bend), 2.0 + 0.15 * f);
  }
  q = uv * rot(0.4 * l);
  for (int i = 0; i < 10; i++) {
    float f = float(i);
    col += gradient(f / 9.0) * wave(q + vec2(4.0 * f + 2.0, bend - 0.7), 1.5 + 0.2 * f) * 0.45;
  }
  col = 1.0 - exp(-col * 1.1);
  gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));
}`;

function start(canvas) {
  const gl = canvas.getContext('webgl', { alpha: true, antialias: false, powerPreference: 'low-power' });
  if (!gl) return () => {};

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexShader], [gl.FRAGMENT_SHADER, fragmentShader]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return () => {};
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'p');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const u = Object.fromEntries(['uRes', 'uTime', 'uMouse', 'uBend'].map((n) => [n, gl.getUniformLocation(program, n)]));

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const mouse = { x: 0, y: 0, target: 0, bend: 0 };
  let frame = 0;
  let visible = true;
  let elapsed = 0;
  let last = 0;

  const draw = () => {
    gl.uniform2f(u.uRes, canvas.width, canvas.height);
    gl.uniform1f(u.uTime, elapsed);
    gl.uniform2f(u.uMouse, mouse.x, mouse.y);
    gl.uniform1f(u.uBend, mouse.bend);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };
  const loop = (now) => {
    frame = requestAnimationFrame(loop);
    if (now - last < 32) return; // 약 30fps
    elapsed += Math.min((now - last) / 1000, 0.1);
    last = now;
    mouse.bend += (mouse.target - mouse.bend) * 0.05;
    draw();
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (!reduced && visible && !document.hidden) frame = requestAnimationFrame(loop);
  };
  const resize = new ResizeObserver(() => {
    const scale = Math.min(window.devicePixelRatio, window.innerWidth < 900 ? 0.6 : 1);
    canvas.width = Math.max(1, canvas.clientWidth * scale);
    canvas.height = Math.max(1, canvas.clientHeight * scale);
    gl.viewport(0, 0, canvas.width, canvas.height);
    draw();
  });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    update();
  });
  const onPointerMove = (e) => {
    const rect = canvas.getBoundingClientRect();
    mouse.x = (2 * (e.clientX - rect.left) - rect.width) / rect.height;
    mouse.y = (2 * (e.clientY - rect.top) - rect.height) / rect.height;
    mouse.target = e.clientY < rect.bottom ? 0.15 : 0;
  };

  resize.observe(canvas);
  observer.observe(canvas);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pointermove', onPointerMove, { passive: true });
  canvas.style.opacity = 1;

  return () => {
    cancelAnimationFrame(frame);
    resize.disconnect();
    observer.disconnect();
    document.removeEventListener('visibilitychange', update);
    window.removeEventListener('pointermove', onPointerMove);
  };
}

function FloatingLines() {
  const ref = useRef(null);

  useEffect(() => {
    let stop = () => {};
    let idle = 0;
    const schedule = window.requestIdleCallback ?? ((fn) => setTimeout(fn, 200));
    const cancel = window.cancelIdleCallback ?? clearTimeout;
    const onLoad = () => {
      idle = schedule(() => {
        if (ref.current) stop = start(ref.current);
      });
    };
    if (document.readyState === 'complete') onLoad();
    else window.addEventListener('load', onLoad, { once: true });

    return () => {
      window.removeEventListener('load', onLoad);
      cancel(idle);
      stop();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0, transition: 'opacity 1.2s ease' }}
    />
  );
}

export default FloatingLines;
