import { useEffect, useRef } from "react";

// Fig. 1: a black hole, drawn on a 2D canvas.
//
// A disk of particles orbits a dark centre. Light from the far half of the
// disk is bent around the shadow, so it shows as an arc over the top (and a
// fainter one underneath), the way it does in Interstellar. Move the pointer
// to tilt it; press and hold to speed it up.
//
// The canvas is transparent, so the starfield behind the page shows through
// and the black shadow reads as a hole in it.
const BlackHole = ({ className = "" }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");

    const N = 7600; // particles in the disk
    const R_IN = 1.9; // inner edge of the disk
    const R_OUT = 5.4; // outer edge
    const LENS = 1.62; // how strongly light bends around the centre
    const SHADOW = 1.0; // radius of the black shadow
    const D = 14; // camera distance, for the perspective
    const B = 20; // colour buckets across the disk
    const L = 5; // brightness levels per bucket
    const S = B * L;

    // Per particle: radius, start angle, thickness, orbit speed (Kepler:
    // the inner edge laps the outer one), size, beaming and colour bucket.
    const rr = new Float32Array(N);
    const th = new Float32Array(N);
    const yy = new Float32Array(N);
    const om = new Float32Array(N);
    const sz = new Float32Array(N);
    const dop = new Float32Array(N);
    const rad = new Float32Array(N);
    const bk = new Uint8Array(N);
    for (let i = 0; i < N; i++) {
      const r = R_IN + (R_OUT - R_IN) * Math.pow(Math.random(), 2.1);
      rr[i] = r;
      th[i] = Math.random() * Math.PI * 2;
      yy[i] = (Math.random() + Math.random() + Math.random() - 1.5) * 0.018 * r;
      om[i] = 0.68 * Math.pow(r, -1.5);
      sz[i] = 0.8 + Math.random() * 0.9 + (r < 2.6 ? 0.4 : 0);
      dop[i] = 0.8 * Math.sqrt(R_IN / r);
      rad[i] = 0.45 + (0.8 * R_IN) / r;
      bk[i] = Math.min(B - 1, Math.floor(((r - R_IN) / (R_OUT - R_IN)) * B));
    }

    // Colour by radius: hot white-blue on the inside, red at the rim.
    const stops = [
      [0, [224, 236, 255]],
      [0.16, [147, 197, 253]],
      [0.38, [167, 139, 250]],
      [0.62, [244, 114, 182]],
      [1, [239, 68, 68]],
    ];
    const colourAt = (f) => {
      for (let k = 1; k < stops.length; k++) {
        if (f <= stops[k][0]) {
          const [f0, c0] = stops[k - 1];
          const [f1, c1] = stops[k];
          const u = (f - f0) / (f1 - f0);
          return c0.map((v, j) => Math.round(v + (c1[j] - v) * u));
        }
      }
      return stops[stops.length - 1][1];
    };
    const styles = [];
    for (let b = 0; b < B; b++) {
      const c = colourAt((b + 0.5) / B);
      for (let l = 0; l < L; l++) {
        styles.push(
          `rgba(${c[0]},${c[1]},${c[2]},${(0.18 + 0.16 * l).toFixed(2)})`
        );
      }
    }

    // A few stars behind the hole, pushed outward by the lens.
    const NS = 90;
    const stx = new Float32Array(NS);
    const sty = new Float32Array(NS);
    const sts = new Float32Array(NS);
    for (let i = 0; i < NS; i++) {
      stx[i] = Math.random();
      sty[i] = Math.random();
      sts[i] = Math.random() < 0.15 ? 1.6 : 0.9;
    }

    // Particles are collected into a queue and drawn grouped by colour, so
    // the context's fillStyle is set 100 times a frame instead of 7,600.
    const queue = (max) => {
      const qx = new Float32Array(max);
      const qy = new Float32Array(max);
      const qs = new Float32Array(max);
      const qk = new Uint8Array(max);
      const cnt = new Int32Array(S);
      const off = new Int32Array(S);
      const ord = new Int32Array(max);
      let q = 0;
      return {
        put(x, y, s, k) {
          qx[q] = x;
          qy[q] = y;
          qs[q] = s;
          qk[q] = k;
          q++;
        },
        flush() {
          cnt.fill(0);
          for (let i = 0; i < q; i++) cnt[qk[i]]++;
          let o = 0;
          for (let k = 0; k < S; k++) {
            off[k] = o;
            o += cnt[k];
          }
          for (let i = 0; i < q; i++) ord[off[qk[i]]++] = i;
          let i = 0;
          for (let k = 0; k < S; k++) {
            const end = i + cnt[k];
            if (end === i) continue;
            ctx.fillStyle = styles[k];
            for (; i < end; i++) {
              const j = ord[i];
              const s = qs[j];
              ctx.fillRect(qx[j] - s / 2, qy[j] - s / 2, s, s);
            }
          }
          q = 0;
        },
      };
    };
    const back = queue(N * 2);
    const front = queue(N);

    // Bloom: shrink the finished frame twice and add the blurry copies back.
    const g1 = document.createElement("canvas");
    const g2 = document.createElement("canvas");
    const c1 = g1.getContext("2d");
    const c2 = g2.getContext("2d");

    const reduce =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 1;
    let H = 1;
    let n = N;
    let t = 0;
    let inc = 0.2; // tilt, in radians
    let roll = 0;
    let speed = 1;
    let tInc = 0.2; // the values the three above ease toward
    let tRoll = 0;
    let tSpeed = 1;
    let last = performance.now();
    let visible = true;
    let frame = 0;

    const resize = () => {
      W = canvas.clientWidth || 1;
      H = canvas.clientHeight || 1;
      n = W < 600 ? 3400 : N; // fewer particles on a phone
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      g1.width = Math.max(1, Math.round(W / 4));
      g1.height = Math.max(1, Math.round(H / 4));
      g2.width = Math.max(1, Math.round(W / 12));
      g2.height = Math.max(1, Math.round(H / 12));
    };

    const draw = () => {
      const scale = Math.min(W / (W < 600 ? 9.5 : 11), H / 6.2);
      const cx = W / 2;
      const cy = H / 2;
      const rs = SHADOW * scale;
      const E = LENS * scale;
      const px = Math.max(0.6, scale / 90);
      const glow = 0.75 + 0.25 * Math.min(1, (speed - 1) / 5);
      const ci = Math.cos(inc);
      const si = Math.sin(inc);
      const cr = Math.cos(roll);
      const sr = Math.sin(roll);

      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, W, H);
      const halo = ctx.createRadialGradient(
        cx,
        cy,
        rs,
        cx,
        cy,
        R_OUT * scale * 1.15
      );
      halo.addColorStop(0, `rgba(244,114,182,${(0.05 * glow).toFixed(3)})`);
      halo.addColorStop(0.45, `rgba(167,139,250,${(0.03 * glow).toFixed(3)})`);
      halo.addColorStop(1, "rgba(167,139,250,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = "lighter";

      ctx.fillStyle = "rgba(255,255,255,0.3)";
      for (let i = 0; i < NS; i++) {
        const x = (stx[i] - 0.5) * W;
        const y = (sty[i] - 0.5) * H;
        const b = Math.hypot(x, y) || 1;
        const k = (b + Math.sqrt(b * b + 4 * E * E)) / (2 * b);
        ctx.fillRect(cx + x * k, cy + y * k, sts[i], sts[i]);
      }

      for (let i = 0; i < n; i++) {
        const r = rr[i];
        const a = th[i] + om[i] * t;
        const ca = Math.cos(a);
        const x = r * ca;
        const z = r * Math.sin(a);
        const y = yy[i];
        const y2 = y * ci - z * si; // tilt
        const z2 = y * si + z * ci;
        const p = D / (D - z2); // perspective
        const ux = x * p * scale;
        const uy = -y2 * p * scale;
        const bx = ux * cr - uy * sr; // roll
        const by = ux * sr + uy * cr;
        // The side moving toward us is brighter, and so is the hot inner edge.
        let lvl = Math.round(((1 + dop[i] * ca * ci) * glow * rad[i] - 0.35) * 3);
        lvl = lvl < 0 ? 0 : lvl > 4 ? 4 : lvl;
        const k = bk[i] * L + lvl;
        const s = sz[i] * p * px;
        if (z2 >= 0) {
          front.put(cx + bx, cy + by, s, k);
          continue;
        }
        // Behind the hole: bend the light around it into a primary arc,
        // plus a fainter secondary image on the other side.
        const lens = E * Math.sqrt(Math.min(1, -z2 / 3));
        const beta = Math.hypot(bx, by) || 0.001;
        const root = Math.sqrt(beta * beta + 4 * lens * lens);
        const kp = (beta + root) / (2 * beta);
        const ks = (beta - root) / (2 * beta);
        back.put(cx + bx * kp, cy + by * kp, s, k);
        if (-ks * beta > rs * 1.02) {
          back.put(
            cx + bx * ks,
            cy + by * ks,
            s * 0.8,
            bk[i] * L + (lvl > 0 ? lvl - 1 : 0)
          );
        }
      }
      back.flush();

      // The shadow itself, then the thin photon ring around it.
      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.arc(cx, cy, rs, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = "lighter";
      ctx.lineWidth = 1.2 * px;
      ctx.strokeStyle = `rgba(255,226,238,${(0.42 * glow).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, rs * 1.04, 0, Math.PI * 2);
      ctx.stroke();

      front.flush();

      c1.clearRect(0, 0, g1.width, g1.height);
      c1.drawImage(canvas, 0, 0, g1.width, g1.height);
      c2.clearRect(0, 0, g2.width, g2.height);
      c2.drawImage(g1, 0, 0, g2.width, g2.height);
      ctx.globalAlpha = 0.4 * glow;
      ctx.drawImage(g1, 0, 0, W, H);
      ctx.globalAlpha = 0.55 * glow;
      ctx.drawImage(g2, 0, 0, W, H);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const loop = (now) => {
      frame = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (document.hidden || !visible) return; // idle off screen or in a background tab
      const e1 = Math.min(1, dt * 3);
      const e2 = Math.min(1, dt * 2.5);
      inc += (tInc - inc) * e1;
      roll += (tRoll - roll) * e1;
      speed += (tSpeed - speed) * e2;
      t += dt * speed;
      draw();
    };

    const onMove = (e) => {
      const b = canvas.getBoundingClientRect();
      const mx = ((e.clientX - b.left) / b.width) * 2 - 1;
      const my = ((e.clientY - b.top) / b.height) * 2 - 1;
      tRoll = -mx * 0.28;
      tInc = Math.max(0.06, Math.min(0.75, 0.22 - my * 0.32));
    };
    const onLeave = () => {
      tRoll = 0;
      tInc = 0.2;
      tSpeed = 1;
    };
    const onDown = () => {
      tSpeed = 7;
    };
    const onUp = () => {
      tSpeed = 1;
    };

    const ro = new ResizeObserver(() => {
      resize();
      draw();
    });
    ro.observe(canvas);
    const io = new IntersectionObserver((entries) => {
      visible = entries[0].isIntersecting;
    });
    io.observe(canvas);

    resize();
    draw();

    if (!reduce) {
      canvas.addEventListener("pointermove", onMove, { passive: true });
      canvas.addEventListener("pointerleave", onLeave);
      canvas.addEventListener("pointerdown", onDown);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
      frame = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, []);

  // The mask fades the particles into the page at the edges, so the object
  // sits on the background instead of in a box.
  const mask =
    "radial-gradient(ellipse 60% 64% at 50% 50%, #000000 38%, rgba(0,0,0,0.55) 72%, rgba(0,0,0,0) 100%)";

  return (
    <div
      className={`relative pointer-events-none ${className}`}
      style={{ height: "clamp(300px, 46vw, 660px)" }}
    >
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="An animated black hole with a glowing accretion disk. Move the pointer to tilt it; press and hold to speed it up."
        className="absolute inset-0 block h-full w-full cursor-pointer pointer-events-auto"
        style={{
          touchAction: "pan-y",
          WebkitMaskImage: mask,
          maskImage: mask,
        }}
      />
    </div>
  );
};

export default BlackHole;
