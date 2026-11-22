"use client";

import { useLayoutEffect, useRef } from "react";
import styles from "./bytesBackground.module.scss";
import Image from 'next/image'
import { useTranslations } from "next-intl";

export function BytesBackground() {
  const t = useTranslations("Hero");

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const mouse = useRef({ x: -9999, y: -9999, active: false });

  useLayoutEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const fixedHeight = Math.min(window.innerHeight, 1000);
    wrapper.style.height = `${fixedHeight}px`;

    type Byte = {
      x: number;
      y: number;
      vx: number;
      vy: number;
      char: string;
      size: number;
      alpha: number;
    };

    let bytes: Byte[] = [];

    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    const newChar = () => (Math.random() > 0.5 ? "1" : "0");

    // Solo actualiza ANCHO + resolución del canvas. La altura del wrapper
    // (fixedHeight) jamás se reescribe aquí.
    const applySize = () => {
      const rect = wrapper.getBoundingClientRect();
      width = rect.width;
      height = rect.height; // = fixedHeight siempre, viene del CSS ya fijado

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.scale(dpr, dpr);
    };

    const buildBytes = () => {
      const density = Math.min(180, Math.floor((width * height) / 9000));
      bytes = Array.from({ length: density }, () => ({
        x: rand(0, width),
        y: rand(0, height),
        vx: rand(-0.3, 0.3) || 0.15,
        vy: rand(-0.15, 0.15),
        char: newChar(),
        size: rand(10, 16),
        alpha: rand(0.15, 0.55),
      }));
    };

    applySize();
    buildBytes();

    let cachedRect = canvas.getBoundingClientRect();

    const onMove = (e: MouseEvent) => {
      mouse.current.x = e.clientX - cachedRect.left;
      mouse.current.y = e.clientY - cachedRect.top;
      mouse.current.active = true;
    };

    const onLeave = () => {
      mouse.current.active = false;
    };

    const onClick = (e: MouseEvent) => {
      const cx = e.clientX - cachedRect.left;
      const cy = e.clientY - cachedRect.top;

      if (cx < 0 || cy < 0 || cx > width || cy > height) return;

      const radius = Math.max(width, height) * 0.6;

      for (const b of bytes) {
        const dx = b.x - cx;
        const dy = b.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy) || 1;

        const falloff = Math.max(0, 1 - dist / radius);
        const force = 18 * falloff + 2;

        b.vx += (dx / dist) * force;
        b.vy += (dy / dist) * force;
        b.char = newChar();
      }
    };

    // Solo reacciona a cambios reales de ANCHO (rotación de pantalla,
    // resize de ventana en desktop). La altura nunca se vuelve a leer.
    let lastWidth = window.innerWidth;
    let resizeTimeout: ReturnType<typeof setTimeout>;

    const onResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;

      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        applySize();
        buildBytes();
        cachedRect = canvas.getBoundingClientRect();
      }, 150);
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseout", onLeave);
    window.addEventListener("resize", onResize);
    window.addEventListener("click", onClick);

    let raf = 0;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.textBaseline = "middle";

      for (const b of bytes) {
        if (mouse.current.active) {
          const dx = mouse.current.x - b.x;
          const dy = mouse.current.y - b.y;
          const dist2 = dx * dx + dy * dy;

          if (dist2 < 200 * 200) {
            const f = (1 - Math.sqrt(dist2) / 200) * 0.06;
            b.vx += dx * f * 0.02;
            b.vy += dy * f * 0.02;
          }
        }

        b.vx *= 0.985;
        b.vy *= 0.985;
        b.vx += 0.002;

        b.x += b.vx;
        b.y += b.vy;

        if (b.x < -20) b.x = width + 20;
        if (b.x > width + 20) b.x = -20;
        if (b.y < -20) b.y = height + 20;
        if (b.y > height + 20) b.y = -20;

        if ((frame + Math.floor(b.x)) % 90 === 0) {
          b.char = newChar();
        }

        ctx.font = `500 ${b.size}px "JetBrains Mono", ui-monospace, monospace`;
        ctx.fillStyle = `rgba(57, 224, 253, ${b.alpha})`;
        ctx.fillText(b.char, b.x, b.y);
      }

      frame++;

      if (!reduceMotion) {
        raf = requestAnimationFrame(draw);
      }
    };

    const onVisbilityChange =() =>{
      if(document.hidden){
        cancelAnimationFrame(raf)
      }else if (!reduceMotion){
        raf = requestAnimationFrame(draw)
      }
    };
    document.addEventListener("visibilitychange", onVisbilityChange)

    const io = new IntersectionObserver(([entry]) =>{
      if(entry.isIntersecting && ! reduceMotion && !document.hidden){
        raf = (requestAnimationFrame(draw))
        console.log("feo")
      }else {
        cancelAnimationFrame(raf)
        console.log("feo")
      }
    });
    io.observe(wrapper)

    if (reduceMotion) {
      draw();
    } else {
      raf = requestAnimationFrame(draw);
    }

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resizeTimeout);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseout", onLeave);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("click", onClick);
    };
  }, []);

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      <canvas ref={canvasRef} aria-hidden className={styles.canvas} />
      <div className={styles.content}>
        <Image
          src="/Gemini_Generated_Image_7slgws7slgws7slg-removebg-preview.webp"
          alt={t("logoAlt")}
          className={styles.logo}
          width={300}
          height={300}
          fetchPriority="high"
          decoding="sync"
          priority
        />
        <span className={styles.available}>
          <div className={styles.pulsatingSphere}></div>
          {t("available")}
        </span>
        <h1 className={styles.mainTitle}>
          {t("titleLine1")} <br /> <span>{t("titleLine2")}</span>
        </h1>
        <h2>
          {t("subtitle")}
        </h2>
      </div>
    </div>
  );
}