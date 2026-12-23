import { useEffect, useRef, useState } from 'react';

interface AnimatedAnimeCharacterProps {
  imageSrc: string;
  maskSrc: string;
  blinkSrc?: string;
  alt: string;
  className?: string;
  /** Hair wind intensity (pixels-equivalent at 1000px height). Default 9.5 */
  hairStrength?: number;
  /** Scarf wave intensity. Default 18 */
  scarfStrength?: number;
  /** Speed multiplier. Default 1.0 */
  speed?: number;
  /** Controlled blink state (0..1) if using blinkSrc */
  isBlinking?: boolean;
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    v_uv.y = 1.0 - v_uv.y;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

// Inverse UV wind displacement shader driven by RGB weight mask:
//   R = hair sway weight
//   G = left scarf tail weight
//   B = right scarf tail weight
// Face, eyes, nose, hands, scrolls, and torso have weight 0.00 -> razor sharp, zero distortion!
const FRAG_SRC = `
  precision mediump float;
  varying vec2 v_uv;

  uniform sampler2D u_tex;
  uniform sampler2D u_mask;
  uniform sampler2D u_blinkTex;
  uniform float u_hasBlink;
  uniform float u_blink;
  uniform float u_time;
  uniform float u_hairStrength;
  uniform float u_scarfStrength;
  uniform vec2 u_mouseWind;

  void main() {
    // Sample weight map at current pixel
    vec3 w = texture2D(u_mask, v_uv).rgb;

    // Periodic natural wind gust envelope (0.65 .. 1.35)
    float gust = 1.0 + 0.35 * sin(u_time * 0.55) * sin(u_time * 0.23 + 1.1);

    // 1. Hair wave (layered harmonic breeze + individual tuft phase offset by spatial UV)
    float hPhase = v_uv.x * 11.5 - v_uv.y * 8.0;
    float hairWaveX =
      sin(u_time * 1.95 + hPhase) * 0.62 +
      sin(u_time * 3.4 + hPhase * 1.45 + 0.8) * 0.28 +
      sin(u_time * 0.85) * 0.35;
    float hairWaveY =
      cos(u_time * 1.7 + hPhase * 0.9) * 0.32 +
      sin(u_time * 2.9 + v_uv.x * 15.0) * 0.14;

    // Combine ambient breeze with subtle interactive cursor wind
    vec2 hairOffset = vec2(
      hairWaveX * gust + u_mouseWind.x * 0.85,
      hairWaveY * gust + u_mouseWind.y * 0.35
    ) * (w.r * u_hairStrength);

    // 2. Left scarf tail travelling ripple (flows outward down-left from shoulder)
    float lPhase = v_uv.x * 15.0 - v_uv.y * 6.5;
    float leftWaveY =
      sin(u_time * 2.8 + lPhase) * 0.72 +
      sin(u_time * 4.4 + lPhase * 1.3) * 0.28;
    float leftWaveX =
      cos(u_time * 2.2 + lPhase * 0.8) * 0.35 +
      sin(u_time * 1.1) * 0.22;
    vec2 leftOffset = vec2(
      leftWaveX * gust + u_mouseWind.x * 1.1,
      leftWaveY * gust + u_mouseWind.y * 0.55
    ) * (w.g * u_scarfStrength);

    // 3. Right scarf tail travelling ripple (flows outward right from collar)
    float rPhase = -v_uv.x * 16.0 + v_uv.y * 5.0;
    float rightWaveY =
      sin(u_time * 3.05 + rPhase + 0.6) * 0.78 +
      cos(u_time * 4.8 + rPhase * 1.25) * 0.25;
    float rightWaveX =
      sin(u_time * 2.1 + rPhase * 0.7) * 0.32;
    vec2 rightOffset = vec2(
      rightWaveX * gust + u_mouseWind.x * 1.15,
      rightWaveY * gust + u_mouseWind.y * 0.5
    ) * (w.b * u_scarfStrength);

    vec2 totalOffset = hairOffset + leftOffset + rightOffset;

    // Inverse lookup pulls pixels cleanly into place with zero tearing
    vec2 sampleUv = clamp(v_uv - totalOffset, vec2(0.001), vec2(0.999));
    vec4 baseColor = texture2D(u_tex, sampleUv);

    // Composite hand-drawn closed-eye cel blink frame smoothly in same pass
    if (u_hasBlink > 0.5 && u_blink > 0.001) {
      vec4 blinkCol = texture2D(u_blinkTex, sampleUv);
      float ba = blinkCol.a * u_blink;
      vec3 mixedRgb = mix(baseColor.rgb, blinkCol.rgb, ba);
      float mixedA = max(baseColor.a, ba);
      baseColor = vec4(mixedRgb, mixedA);
    }

    gl_FragColor = baseColor;
  }
`;

function compileShader(gl: WebGLRenderingContext, type: number, src: string) {
  const sh = gl.createShader(type);
  if (!sh) return null;
  gl.shaderSource(sh, src);
  gl.compileShader(sh);
  if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
    console.warn('Shader compile error:', gl.getShaderInfoLog(sh));
    gl.deleteShader(sh);
    return null;
  }
  return sh;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function uploadTexture(gl: WebGLRenderingContext, img: HTMLImageElement) {
  const tex = gl.createTexture();
  if (!tex) return null;
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  return tex;
}

export function AnimatedAnimeCharacter({
  imageSrc,
  maskSrc,
  blinkSrc,
  alt,
  className = '',
  hairStrength = 0.0115,
  scarfStrength = 0.022,
  speed = 1.0,
  isBlinking = false,
}: AnimatedAnimeCharacterProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const blinkRef = useRef(isBlinking ? 1 : 0);
  const targetBlinkRef = useRef(isBlinking ? 1 : 0);
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseCurrentRef = useRef({ x: 0, y: 0 });
  const [ready, setReady] = useState(false);

  useEffect(() => {
    targetBlinkRef.current = isBlinking ? 1 : 0;
  }, [isBlinking]);

  // Track subtle global cursor breeze
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;
      mouseTargetRef.current = { x: nx * 0.55, y: ny * 0.35 };
    };
    const onLeave = () => {
      mouseTargetRef.current = { x: 0, y: 0 };
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = canvas.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
      powerPreference: 'default',
    });
    if (!gl) return;

    const vs = compileShader(gl, gl.VERTEX_SHADER, VERT_SRC);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
      console.warn('Program link error:', gl.getProgramInfoLog(prog));
      return;
    }

    const posLoc = gl.getAttribLocation(prog, 'a_pos');
    const quad = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const uTex = gl.getUniformLocation(prog, 'u_tex');
    const uMask = gl.getUniformLocation(prog, 'u_mask');
    const uBlinkTex = gl.getUniformLocation(prog, 'u_blinkTex');
    const uHasBlink = gl.getUniformLocation(prog, 'u_hasBlink');
    const uBlink = gl.getUniformLocation(prog, 'u_blink');
    const uTime = gl.getUniformLocation(prog, 'u_time');
    const uHairStrength = gl.getUniformLocation(prog, 'u_hairStrength');
    const uScarfStrength = gl.getUniformLocation(prog, 'u_scarfStrength');
    const uMouseWind = gl.getUniformLocation(prog, 'u_mouseWind');

    let cancelled = false;
    let rafId = 0;
    let isVisible = true;
    let isPageVisible = !document.hidden;
    const textures: WebGLTexture[] = [];

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { rootMargin: '120px' }
    );
    io.observe(canvas);

    const onVisChange = () => {
      isPageVisible = !document.hidden;
    };
    document.addEventListener('visibilitychange', onVisChange);

    const promises: Promise<HTMLImageElement>[] = [loadImage(imageSrc), loadImage(maskSrc)];
    if (blinkSrc) promises.push(loadImage(blinkSrc));

    Promise.all(promises)
      .then((imgs) => {
        if (cancelled) return;
        const [charImg, maskImg, blinkImg] = imgs;

        // Match crisp natural texture aspect ratio
        canvas.width = charImg.naturalWidth;
        canvas.height = charImg.naturalHeight;
        gl.viewport(0, 0, canvas.width, canvas.height);

        const tChar = uploadTexture(gl, charImg);
        const tMask = uploadTexture(gl, maskImg);
        const tBlink = blinkImg ? uploadTexture(gl, blinkImg) : uploadTexture(gl, maskImg);
        if (!tChar || !tMask || !tBlink) return;
        textures.push(tChar, tMask, tBlink);

        gl.useProgram(prog);
        gl.enableVertexAttribArray(posLoc);
        gl.bindBuffer(gl.ARRAY_BUFFER, quad);
        gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, tChar);
        gl.uniform1i(uTex, 0);

        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, tMask);
        gl.uniform1i(uMask, 1);

        gl.activeTexture(gl.TEXTURE2);
        gl.bindTexture(gl.TEXTURE_2D, tBlink);
        gl.uniform1i(uBlinkTex, 2);

        gl.uniform1f(uHasBlink, blinkImg ? 1.0 : 0.0);
        gl.uniform1f(uHairStrength, hairStrength);
        gl.uniform1f(uScarfStrength, scarfStrength);

        gl.clearColor(0, 0, 0, 0);
        setReady(true);

        const startTime = performance.now();
        let lastFrame = 0;
        const render = (now: number) => {
          if (cancelled) return;
          rafId = window.requestAnimationFrame(render);

          // Pause GPU work cleanly when scrolled offscreen or tab is hidden!
          if (!isVisible || !isPageVisible) return;
          // Smooth 60fps cap (skip sub-14ms bursts on 120/144Hz monitors to save GPU headroom)
          if (now - lastFrame < 14) return;
          lastFrame = now;

          const elapsed = ((now - startTime) / 1000) * speed;

          // Smooth blink interpolation
          blinkRef.current += (targetBlinkRef.current - blinkRef.current) * 0.42;
          // Smooth damped cursor breeze
          mouseCurrentRef.current.x += (mouseTargetRef.current.x - mouseCurrentRef.current.x) * 0.06;
          mouseCurrentRef.current.y += (mouseTargetRef.current.y - mouseCurrentRef.current.y) * 0.06;

          gl.clear(gl.COLOR_BUFFER_BIT);
          gl.uniform1f(uTime, elapsed);
          gl.uniform1f(uBlink, blinkRef.current);
          gl.uniform2f(uMouseWind, mouseCurrentRef.current.x, mouseCurrentRef.current.y);
          gl.drawArrays(gl.TRIANGLES, 0, 6);
        };
        rafId = window.requestAnimationFrame(render);
      })
      .catch(() => {
        // Fallback <img> stays visible
      });

    return () => {
      cancelled = true;
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisChange);
      if (rafId) window.cancelAnimationFrame(rafId);
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteBuffer(quad);
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [imageSrc, maskSrc, blinkSrc, hairStrength, scarfStrength, speed]);

  return (
    <div className={`relative h-full w-full ${className}`}>
      {/* Instant crisp fallback image (fades out once WebGL wind shader is live) */}
      <img
        src={imageSrc}
        alt={alt}
        className={`h-full w-full object-contain object-bottom transition-opacity duration-300 ${
          ready ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {/* GPU WebGL Hair & Scarf Wind Mesh Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom transition-opacity duration-300 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {/* Accessible reduced-motion fallback blink overlay */}
      {!ready && blinkSrc && (
        <img
          src={blinkSrc}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-contain object-bottom transition-opacity duration-75"
          style={{ opacity: isBlinking ? 1 : 0 }}
        />
      )}
    </div>
  );
}
