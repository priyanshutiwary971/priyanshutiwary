import { useEffect, useRef } from 'react';
import './grain-glow.css';

const fragment = `precision highp float;
uniform vec2 u_size;
uniform float u_time;
uniform vec3 u_colour;
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p); vec2 f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}
float grain() { return hash(gl_FragCoord.xy * 0.731 + floor(u_time * 12.0) * 1.37) - 0.5; }
vec3 scene(vec2 uv, float aspect, float t, vec3 colour) {
  vec2 p = vec2(uv.x * aspect, uv.y);
  vec2 bend = vec2(noise(p * 0.7 + vec2(t * 0.05, 0.0)), noise(p * 0.7 + vec2(4.7, t * 0.04)));
  float cloud = noise(p * 0.95 + bend * 1.9 + vec2(-t * 0.03, t * 0.02)) * 0.75 + noise(p * 1.7 - bend + 3.0) * 0.25;
  cloud = smoothstep(0.36, 0.72, cloud);
  vec3 night = vec3(0.045, 0.045, 0.085);
  vec3 pale = mix(colour, vec3(1.0, 0.8, 0.95), 0.74);
  vec3 c = mix(night, colour, smoothstep(0.0, 0.5, cloud));
  c = mix(c, pale, smoothstep(0.45, 1.0, cloud));
  return c + grain() * (0.1 + 0.22 * cloud);
}
void main() { vec2 uv = gl_FragCoord.xy / u_size; gl_FragColor = vec4(scene(uv, u_size.x / u_size.y, u_time, u_colour), 1.0); }`;

const vertex = 'attribute vec2 corner; void main() { gl_Position = vec4(corner, 0.0, 1.0); }';

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

function readCssColour(value) {
  const probe = document.createElement('canvas');
  const context = probe.getContext('2d', { willReadFrequently: true });
  if (!context) return [0.73, 0.5, 0.2];
  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  return [...context.getImageData(0, 0, 1, 1).data].slice(0, 3).map((part) => part / 255);
}

export function GrainGlow({ children }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const gl = canvas?.getContext('webgl', { alpha: false, antialias: false, powerPreference: 'low-power' });
    if (!gl) return undefined;

    const vertexShader = compile(gl, gl.VERTEX_SHADER, vertex);
    const fragmentShader = compile(gl, gl.FRAGMENT_SHADER, fragment);
    if (!vertexShader || !fragmentShader) return undefined;

    const program = gl.createProgram();
    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);
    gl.deleteShader(vertexShader);
    gl.deleteShader(fragmentShader);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return undefined;

    gl.useProgram(program);
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const corner = gl.getAttribLocation(program, 'corner');
    gl.enableVertexAttribArray(corner);
    gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);
    const sizeUniform = gl.getUniformLocation(program, 'u_size');
    const timeUniform = gl.getUniformLocation(program, 'u_time');
    const colourUniform = gl.getUniformLocation(program, 'u_colour');
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let lastFrame = 0;
    let visible = !document.hidden;
    let still = motionPreference.matches;
    let cssColour = '';

    const draw = (now) => {
      frame = 0;
      if (cssColour !== getComputedStyle(canvas).color) {
        cssColour = getComputedStyle(canvas).color;
        gl.uniform3fv(colourUniform, readCssColour(cssColour));
      }
      gl.uniform2f(sizeUniform, canvas.width, canvas.height);
      gl.uniform1f(timeUniform, still ? 8.0 : now / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      lastFrame = now;
      if (visible && !still) frame = window.requestAnimationFrame(tick);
    };
    const tick = (now) => {
      if (still || now - lastFrame >= 40) draw(now);
      else frame = window.requestAnimationFrame(tick);
    };
    const start = () => {
      if (visible && !frame) frame = window.requestAnimationFrame(draw);
    };
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(window.devicePixelRatio || 1, 1);
      canvas.width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      canvas.height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      gl.viewport(0, 0, canvas.width, canvas.height);
      start();
    });
    const visibility = () => {
      visible = !document.hidden;
      if (visible) start();
      else { window.cancelAnimationFrame(frame); frame = 0; }
    };
    const motion = () => {
      still = motionPreference.matches;
      if (still) { window.cancelAnimationFrame(frame); frame = 0; start(); }
      else start();
    };
    const theme = new MutationObserver(() => start());

    resize.observe(canvas);
    document.addEventListener('visibilitychange', visibility);
    motionPreference.addEventListener('change', motion);
    theme.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    start();

    return () => {
      window.cancelAnimationFrame(frame);
      resize.disconnect();
      document.removeEventListener('visibilitychange', visibility);
      motionPreference.removeEventListener('change', motion);
      theme.disconnect();
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
    };
  }, []);

  return <>
    <div className="dh-glow" aria-hidden="true"><canvas ref={canvasRef} className="dh-glow-art" /></div>
    <div className="dh-glow-content">{children}</div>
  </>;
}
