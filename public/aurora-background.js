/*!
 * aurora-background.js
 * ---------------------------------------------------------------------------
 * A standalone, dependency-free "liquid aurora" WebGL background.
 *
 * Extracted & generalized from a Next.js/React implementation. This version
 * has no framework dependency — it works on any website with a single
 * <canvas> element and a couple of lines of JS.
 *
 * WHAT IT DOES
 *   - Renders a full-viewport (or container-sized) fluid noise field using a
 *     fragment shader (fBm — fractal Brownian motion — warped domain noise).
 *   - The mouse/pointer displaces the noise field as it moves, so the aurora
 *     drags and warps like a viscous fluid under the cursor ("liquid" feel).
 *   - Clicks/taps seed an expanding ripple (a radial pressure wave) that
 *     passes through the field.
 *   - Colors are fully customizable (4-stop palette) and can be changed live.
 *   - Respects prefers-reduced-motion (renders one static frame, no ambient
 *     animation, but ripples still work since they're user-initiated).
 *   - Automatically falls back (canvas hidden + callback fired) if WebGL is
 *     unavailable, so you can swap in a CSS gradient.
 *
 * USAGE
 *   <canvas id="aurora"></canvas>
 *   <script src="aurora-background.js"></script>
 *   <script>
 *     const aurora = new AuroraBackground(document.getElementById('aurora'), {
 *       colors: {
 *         base:  '#6699ff', // the calm "background" color of the field
 *         edge:  '#eaa9ff', // color at the boundary of the flowing shapes
 *         glow:  '#c8ff2f', // the bright neon core / highlight color
 *         highlight: '#e3e8f0', // secondary transition color
 *       },
 *       mouseStrength: 0.45,   // 0 = no mouse warping, higher = more drag
 *       speed: 0.25,           // ambient flow speed
 *       rippleStrength: 0.018, // click/tap ripple amplitude
 *       fpsCap: 60,
 *       onUnavailable: () => console.warn('WebGL not available'),
 *     });
 *     aurora.start();
 *   </script>
 *
 * PUBLIC API
 *   new AuroraBackground(canvas, options)
 *   .start()                 – begin (or resume) the render loop
 *   .stop()                  – pause the render loop
 *   .setColors(colors)       – update the palette live (hex strings)
 *   .setOptions(options)     – update mouseStrength/speed/rippleStrength live
 *   .destroy()               – tear down listeners, GL context, RAF loop
 *
 * No external dependencies. No build step required.
 * ---------------------------------------------------------------------------
 */
(function (global) {
  "use strict";

  const VERTEX_SRC =
    "attribute vec2 pos;void main(){gl_Position=vec4(pos,0.0,1.0);}";

  // Fragment shader — identical fluid/aurora math as the source, but the
  // four palette colors are the only "identity" of the effect; everything
  // else (noise shape, warp, ripple) is generic and reusable.
  const FRAGMENT_SRC = `precision highp float;
uniform float uT,uMS,uMouseStr,uRippleT,uRippleStr;
uniform vec2 uR,uMouse,uVel,uRipplePos;
uniform vec3 uBase,uEdge,uGlow,uHighlight;
float hsh(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+17.31);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f);return mix(mix(hsh(i),hsh(i+vec2(1,0)),u.x),mix(hsh(i+vec2(0,1)),hsh(i+vec2(1,1)),u.x),u.y);}
float fbm3f(vec2 p){return 0.540*vn(p)+0.360*vn(p*2.1+vec2(1.7,9.2))+0.100*vn(p*4.3+vec2(8.1,2.7));}
float fbm3w(vec2 p){float v=0.0,a=0.5;for(int i=0;i<3;i++){v+=a*vn(p);p=p*2.0+vec2(5.2,1.3);a*=0.5;}return v;}
void main(){
  vec2 uv=gl_FragCoord.xy/uR;
  float asp=uR.x/uR.y;
  vec2 p=vec2(uv.x*asp,uv.y);
  float t=uT;
  vec2 mPos=vec2(uMouse.x*asp,uMouse.y);
  vec2 vel=vec2(uVel.x*asp,uVel.y);
  float dist2=dot(p-mPos,p-mPos);
  float gaussian=exp(-dist2*9.0);
  vec2 sampleP=p-vel*gaussian*uMS;
  vec2 rPos=vec2(uRipplePos.x*asp,uRipplePos.y);
  float rDist=length(p-rPos);
  float rAge=uRippleT;
  float rRadius=rAge*0.55;
  float rEnvelope=exp(-rAge*1.4)*exp(-rDist*2.5);
  float rWave=sin((rDist-rRadius)*28.0)*rEnvelope*uRippleStr;
  vec2 rDir=p-rPos;
  float rSafeLen=max(length(rDir),0.01);
  sampleP+=(rDir/rSafeLen)*rWave;
  float wx=fbm3w(sampleP*0.55+vec2(t*0.13,t*0.11));
  float wy=fbm3w(sampleP*0.55+vec2(-t*0.11+3.7,t*0.13+2.1));
  vec2 warped=sampleP+vec2(wx-0.5,wy-0.5)*0.45;
  float scaleOsc=1.0+0.18*sin(t*0.07)+0.11*sin(t*0.047+2.1);
  vec2 centred=vec2((warped.x/asp)-0.5,warped.y-0.5);
  float field=fbm3f(centred*scaleOsc*0.85+vec2(t*0.11,-t*0.13));
  float sd=field-0.50;
  vec3 col;
  if(sd>0.0){
    float baseGlow=exp(-sd*20.0)*0.38;
    col=mix(uBase,uGlow,baseGlow);
  } else {
    float d=-sd;
    float t0=smoothstep(0.0, 0.07,d);
    float t1=smoothstep(0.07,0.22,d);
    col=mix(uGlow, uHighlight,t0);
    col=mix(col,   uEdge, t1);
  }
  float neonCore=exp(-sd*sd*4000.0);
  col=mix(col,uGlow,neonCore);
  gl_FragColor=vec4(clamp(col,0.0,1.0),1.0);
}`;

  const DEFAULT_COLORS = {
    base: "#6699ff", // calm background regions of the field
    edge: "#eaa9ff", // outer transition band
    glow: "#c8ff2f", // bright neon core / highlight
    highlight: "#e3e8f0", // inner transition band
  };

  function hexToVec3(hex) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex.trim());
    if (!m) return [1, 1, 1];
    return [
      parseInt(m[1], 16) / 255,
      parseInt(m[2], 16) / 255,
      parseInt(m[3], 16) / 255,
    ];
  }

  class AuroraBackground {
    /**
     * @param {HTMLCanvasElement} canvas
     * @param {Object} [options]
     * @param {Object} [options.colors] - {base, edge, glow, highlight} hex strings
     * @param {number} [options.mouseStrength=0.45] - how strongly the pointer warps the field (0 disables)
     * @param {number} [options.speed=0.25] - ambient animation speed
     * @param {number} [options.rippleStrength=0.018] - amplitude of click/tap ripples
     * @param {number} [options.fpsCap=60] - frame rate cap (also auto-lowered on touch devices)
     * @param {boolean} [options.reactToMouse] - override auto-detection of mouse warping
     * @param {Function} [options.onUnavailable] - called if WebGL isn't available
     */
    constructor(canvas, options = {}) {
      if (!canvas || canvas.tagName !== "CANVAS") {
        throw new Error("AuroraBackground requires a <canvas> element");
      }
      this.canvas = canvas;
      this.opts = Object.assign(
        {
          colors: DEFAULT_COLORS,
          mouseStrength: 0.45,
          speed: 0.25,
          rippleStrength: 0.018,
          fpsCap: 60,
          onUnavailable: null,
        },
        options,
      );
      this.opts.colors = Object.assign({}, DEFAULT_COLORS, this.opts.colors);

      this._teardownFns = [];
      this._destroyed = false;
      this._raf = null;
      this._running = false;

      this._init();
    }

    _init() {
      const canvas = this.canvas;
      const isMobile =
        "ontouchstart" in window || navigator.maxTouchPoints > 0;
      const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      this._reduceMotion = reduceMotion;

      const gl =
        canvas.getContext("webgl", { preserveDrawingBuffer: true }) ||
        canvas.getContext("experimental-webgl", { preserveDrawingBuffer: true });
      this.gl = gl;

      const fail = () => {
        canvas.style.display = "none";
        if (this.opts.onUnavailable) this.opts.onUnavailable();
      };
      if (!gl) {
        fail();
        return;
      }

      let mouseX = 0.5,
        mouseY = 0.5,
        smX = 0.5,
        smY = 0.5,
        lastMove = 0;
      let velX = 0.0,
        velY = 0.0,
        prevSmX = 0.5,
        prevSmY = 0.5;
      let rippleX = 0.5,
        rippleY = 0.5,
        rippleT = 99.0;

      const ATTACK = 0.08,
        DECAY = 0.015,
        SPEED = this.opts.speed;
      const MOUSE_STR =
        isMobile || reduceMotion ? 0 : this.opts.mouseStrength;
      const VEL_DECAY = 0.92;

      const rect = () => canvas.getBoundingClientRect();

      const onMouseMove = (e) => {
        const r = rect();
        mouseX = (e.clientX - r.left) / r.width;
        mouseY = 1.0 - (e.clientY - r.top) / r.height;
        lastMove = Date.now();
      };
      const triggerRipple = (clientX, clientY) => {
        const r = rect();
        rippleX = (clientX - r.left) / r.width;
        rippleY = 1.0 - (clientY - r.top) / r.height;
        rippleT = 0.0;
      };
      const onPointerDown = (e) => triggerRipple(e.clientX, e.clientY);

      if (!isMobile && !reduceMotion) {
        document.addEventListener("mousemove", onMouseMove, {
          passive: true,
        });
        this._teardownFns.push(() =>
          document.removeEventListener("mousemove", onMouseMove),
        );
      }
      canvas.addEventListener("pointerdown", onPointerDown, {
        passive: true,
      });
      this._teardownFns.push(() =>
        canvas.removeEventListener("pointerdown", onPointerDown),
      );

      let resizeTimer = null;
      const doResize = () => {
        const dpr = isMobile
          ? Math.min(window.devicePixelRatio || 1, 1.0)
          : Math.min(window.devicePixelRatio || 1, 2.0);
        const w = canvas.clientWidth || window.innerWidth;
        const h = canvas.clientHeight || window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        gl.viewport(0, 0, canvas.width, canvas.height);
      };
      doResize();
      const onResize = () => {
        if (resizeTimer) clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          doResize();
          if (!this._running) renderFrame(performance.now());
        }, 150);
      };
      window.addEventListener("resize", onResize, { passive: true });
      this._teardownFns.push(() => {
        window.removeEventListener("resize", onResize);
        if (resizeTimer) clearTimeout(resizeTimer);
      });

      const mkShader = (type, src) => {
        const sh = gl.createShader(type);
        if (!sh) return null;
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
          console.error(gl.getShaderInfoLog(sh));
          return null;
        }
        return sh;
      };

      const vs = mkShader(gl.VERTEX_SHADER, VERTEX_SRC);
      const fs = mkShader(gl.FRAGMENT_SHADER, FRAGMENT_SRC);
      if (!vs || !fs) {
        fail();
        return;
      }

      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        fail();
        return;
      }
      gl.useProgram(prog);
      this.prog = prog;
      this.vs = vs;
      this.fs = fs;

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW,
      );
      const pl = gl.getAttribLocation(prog, "pos");
      gl.enableVertexAttribArray(pl);
      gl.vertexAttribPointer(pl, 2, gl.FLOAT, false, 0, 0);
      this.buf = buf;

      const u = (n) => gl.getUniformLocation(prog, n);
      const uT = u("uT"),
        uR = u("uR"),
        uMou = u("uMouse"),
        uVel = u("uVel"),
        uMS = u("uMS"),
        uRipT = u("uRippleT"),
        uRipS = u("uRippleStr"),
        uRipP = u("uRipplePos"),
        uBase = u("uBase"),
        uEdge = u("uEdge"),
        uGlow = u("uGlow"),
        uHighlight = u("uHighlight");
      this._uniforms = { uT, uR, uMou, uVel, uMS, uRipT, uRipS, uRipP, uBase, uEdge, uGlow, uHighlight };

      gl.uniform1f(uMS, MOUSE_STR);
      gl.uniform1f(uRipS, this.opts.rippleStrength);
      this._applyColors(this.opts.colors);

      let t0 = null;
      let lastFrame = 0;
      let lastDrawTs = null;
      const isMobileLocal = isMobile;
      const FPS_CAP = isMobileLocal ? Math.min(30, this.opts.fpsCap) : this.opts.fpsCap;
      const FRAME_MS = 1000 / FPS_CAP;

      const renderFrame = (ts) => {
        if (canvas.width === 0 || canvas.height === 0) return;
        const dt =
          lastDrawTs === null ? 0.016 : Math.min((ts - lastDrawTs) * 0.001, 0.05);
        lastDrawTs = ts;
        if (t0 === null) t0 = ts;

        const idle = Date.now() - lastMove > 120;
        smX += (mouseX - smX) * (idle ? DECAY : ATTACK);
        smY += (mouseY - smY) * (idle ? DECAY : ATTACK);
        velX = velX * VEL_DECAY + (smX - prevSmX) * 8.0 * (1.0 - VEL_DECAY);
        velY = velY * VEL_DECAY + (smY - prevSmY) * 8.0 * (1.0 - VEL_DECAY);
        prevSmX = smX;
        prevSmY = smY;
        rippleT += dt;

        gl.uniform2f(uR, canvas.width, canvas.height);
        gl.uniform1f(uT, (ts - t0) * 0.001 * this.opts.speed);
        gl.uniform2f(uMou, smX, smY);
        gl.uniform2f(uVel, velX, velY);
        gl.uniform1f(uRipT, rippleT);
        gl.uniform2f(uRipP, rippleX, rippleY);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };
      this._renderFrame = renderFrame;

      const loop = (ts) => {
        if (ts - lastFrame >= FRAME_MS) {
          lastFrame = ts;
          renderFrame(ts);
        }
        this._raf = requestAnimationFrame(loop);
      };
      this._loop = loop;

      const onVisibility = () => {
        if (document.visibilityState === "hidden") this.stop();
        else this.start();
      };
      document.addEventListener("visibilitychange", onVisibility);
      this._teardownFns.push(() =>
        document.removeEventListener("visibilitychange", onVisibility),
      );

      this._t0Ref = () => t0;
      this._resetT0 = () => {
        t0 = null;
        lastFrame = 0;
      };
    }

    _applyColors(colors) {
      if (!this.gl || !this._uniforms) return;
      const gl = this.gl;
      const { uBase, uEdge, uGlow, uHighlight } = this._uniforms;
      const base = hexToVec3(colors.base);
      const edge = hexToVec3(colors.edge);
      const glow = hexToVec3(colors.glow);
      const highlight = hexToVec3(colors.highlight);
      gl.uniform3f(uBase, base[0], base[1], base[2]);
      gl.uniform3f(uEdge, edge[0], edge[1], edge[2]);
      gl.uniform3f(uGlow, glow[0], glow[1], glow[2]);
      gl.uniform3f(uHighlight, highlight[0], highlight[1], highlight[2]);
    }

    /** Update the palette live. Pass any subset of {base, edge, glow, highlight}. */
    setColors(colors) {
      this.opts.colors = Object.assign({}, this.opts.colors, colors);
      this._applyColors(this.opts.colors);
      if (!this._running && this._renderFrame) {
        this._renderFrame(performance.now());
      }
    }

    /** Update behavior options live: {mouseStrength, speed, rippleStrength}. */
    setOptions(options) {
      Object.assign(this.opts, options);
      const gl = this.gl;
      if (!gl || !this._uniforms) return;
      if (options.mouseStrength !== undefined) {
        gl.uniform1f(this._uniforms.uMS, options.mouseStrength);
      }
      if (options.rippleStrength !== undefined) {
        gl.uniform1f(this._uniforms.uRipS, options.rippleStrength);
      }
    }

    start() {
      if (this._destroyed || !this.gl) return;
      if (this._reduceMotion) {
        if (this._t0Ref && this._t0Ref() === null) {
          this._renderFrame(performance.now());
        }
        return;
      }
      if (this._raf === null) {
        this._running = true;
        this._resetT0();
        this._raf = requestAnimationFrame(this._loop);
      }
    }

    stop() {
      this._running = false;
      if (this._raf !== null) {
        cancelAnimationFrame(this._raf);
        this._raf = null;
      }
    }

    destroy() {
      this.stop();
      this._destroyed = true;
      this._teardownFns.forEach((fn) => fn());
      this._teardownFns = [];
      const gl = this.gl;
      if (gl) {
        if (this.prog) gl.deleteProgram(this.prog);
        if (this.vs) gl.deleteShader(this.vs);
        if (this.fs) gl.deleteShader(this.fs);
        if (this.buf) gl.deleteBuffer(this.buf);
        const ext = gl.getExtension("WEBGL_lose_context");
        if (ext) ext.loseContext();
      }
    }
  }

  global.AuroraBackground = AuroraBackground;
})(typeof window !== "undefined" ? window : this);
