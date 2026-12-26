"use client";

import { useEffect, useRef } from "react";

/**
 * Animación del monigote (ver components/Monigote.tsx). Dos caminos, según el navegador:
 *
 * - Chrome, Edge y Firefox: un <video> WebM VP9 con transparencia propia (248 KB). El navegador lo
 *   decodifica y lo compone fuera del hilo principal: 0 ms de bloqueo.
 * - Safari (Mac, iPhone y todos los navegadores de iOS) no pinta la transparencia de WebM. Ahí va un
 *   vídeo «stacked alpha» (color arriba, transparencia abajo en gris; AV1 de 199 KB o H.264 de
 *   203 KB) que un shader WebGL compone en un canvas. Todos esos aparatos tienen GPU.
 *
 * Solo empieza si: no hay «reducir movimiento», no hay ahorro de datos ni conexión 2G, la página
 * ya cargó y el monigote está a la vista. Si algo falla (sin WebGL, sin vídeo), se queda el dibujo.
 * El último fotograma es el dibujo quieto: al acabar se quita el vídeo y queda la imagen.
 */
const WEBM_ALFA = { src: "/monigote/martillazos-vp9-alfa.webm", type: 'video/webm; codecs="vp09.00.10.08"' };
const APILADOS = [
  { src: "/monigote/martillazos-av1.mp4", type: 'video/mp4; codecs="av01.0.05M.08"' },
  { src: "/monigote/martillazos-h264.mp4", type: 'video/mp4; codecs="avc1.4D401F"' },
];

const VERTICES = `attribute vec2 p;varying vec2 uv;void main(){uv=vec2((p.x+1.)/2.,(1.-p.y)/2.);gl_Position=vec4(p,0.,1.);}`;
const FRAGMENTOS = `precision mediump float;uniform sampler2D t;varying vec2 uv;void main(){vec3 c=texture2D(t,vec2(uv.x,uv.y*.5)).rgb;float a=texture2D(t,vec2(uv.x,.5+uv.y*.5)).g;gl_FragColor=vec4(c*a,a);}`;

type Conexion = { saveData?: boolean; effectiveType?: string };

function puedeAnimar() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const conexion = (navigator as Navigator & { connection?: Conexion }).connection;
  if (conexion?.saveData || /(^|-)2g$/.test(conexion?.effectiveType ?? "")) return false;
  return true;
}

function cuandoCargue(hacer: () => void) {
  const despues = () => ("requestIdleCallback" in window ? requestIdleCallback(hacer, { timeout: 2000 }) : setTimeout(hacer, 200));
  if (document.readyState === "complete") despues();
  else addEventListener("load", despues, { once: true });
}

function nuevoVideo(src: string) {
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  video.setAttribute("aria-hidden", "true");
  video.src = src;
  return video;
}

/** Chrome, Edge y Firefox: el vídeo con transparencia va directamente encima del dibujo. */
function conWebm(caja: HTMLElement) {
  const video = nuevoVideo(WEBM_ALFA.src);
  video.className = "pointer-events-none absolute inset-0 h-full w-full";
  caja.append(video);
  const acabar = () => {
    delete caja.dataset.anima;
    video.remove();
  };
  video.addEventListener("playing", () => (caja.dataset.anima = "si"), { once: true });
  video.addEventListener("ended", acabar, { once: true });
  video.addEventListener("error", acabar, { once: true });
  video.play().catch(acabar);
  return acabar;
}

/** Safari: vídeo apilado compuesto con WebGL en el canvas. */
function conWebgl(caja: HTMLElement, canvas: HTMLCanvasElement) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true, alpha: true, antialias: false });
  const formato = APILADOS.find((v) => document.createElement("video").canPlayType(v.type));
  if (!gl || !formato) return () => {};

  const programa = gl.createProgram()!;
  for (const [tipo, codigo] of [
    [gl.VERTEX_SHADER, VERTICES],
    [gl.FRAGMENT_SHADER, FRAGMENTOS],
  ] as const) {
    const s = gl.createShader(tipo)!;
    gl.shaderSource(s, codigo);
    gl.compileShader(s);
    gl.attachShader(programa, s);
  }
  gl.linkProgram(programa);
  gl.useProgram(programa);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const p = gl.getAttribLocation(programa, "p");
  gl.enableVertexAttribArray(p);
  gl.vertexAttribPointer(p, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const video = nuevoVideo(formato.src);
  let parado = false;
  const pintar = () => {
    if (canvas.width !== video.videoWidth) {
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight / 2;
      gl.viewport(0, 0, canvas.width, canvas.height);
    }
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, video);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    caja.dataset.anima = "si";
  };
  const siguiente = () => {
    if (parado || video.ended) return;
    if (video.readyState >= 2) pintar();
    if ("requestVideoFrameCallback" in video) video.requestVideoFrameCallback(siguiente);
    else requestAnimationFrame(siguiente);
  };
  const acabar = () => {
    parado = true;
    delete caja.dataset.anima;
    video.removeAttribute("src");
    video.load();
    gl.getExtension("WEBGL_lose_context")?.loseContext();
  };
  video.addEventListener("ended", acabar, { once: true });
  video.play().then(siguiente, acabar);
  return acabar;
}

export function MonigoteAnimado() {
  const lienzo = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = lienzo.current;
    const caja = canvas?.parentElement;
    if (!canvas || !caja || !puedeAnimar()) return;

    let cancelado = false;
    let limpiar = () => {};
    // Todos los navegadores de iOS y Safari en Mac son WebKit: sin transparencia en WebM.
    const webkit = navigator.vendor.startsWith("Apple");

    const empezar = () => {
      if (cancelado) return;
      const webm = !webkit && document.createElement("video").canPlayType(WEBM_ALFA.type);
      limpiar = webm ? conWebm(caja) : conWebgl(caja, canvas);
    };

    const vista = new IntersectionObserver(
      (entradas) => {
        if (entradas.some((e) => e.isIntersecting)) {
          vista.disconnect();
          cuandoCargue(empezar);
        }
      },
      { threshold: 0.4 },
    );
    vista.observe(caja);

    return () => {
      cancelado = true;
      vista.disconnect();
      limpiar();
    };
  }, []);

  return <canvas ref={lienzo} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" />;
}
