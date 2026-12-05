"use client";

import { useEffect, useRef, useState, type PointerEvent } from "react";
import styles from "./zoomable-photo.module.css";

type View = { scale: number; x: number; y: number };
const initialView: View = { scale: 1, x: 0, y: 0 };

export function ZoomablePhoto({ src, alt, className = "", onOpen }: {
  src: string;
  alt: string;
  className?: string;
  onOpen?: () => void;
}) {
  const viewport = useRef<HTMLDivElement>(null);
  const image = useRef<HTMLImageElement>(null);
  const drag = useRef<{ x: number; y: number; startX: number; startY: number } | null>(null);
  const dragged = useRef(false);
  const [view, setView] = useState(initialView);
  const [failed, setFailed] = useState(false);

  function bound(next: View): View {
    const box = viewport.current;
    const photo = image.current;
    if (!box || !photo?.naturalWidth) return initialView;
    const fit = Math.min(box.clientWidth / photo.naturalWidth, box.clientHeight / photo.naturalHeight);
    const maxX = Math.max(0, (photo.naturalWidth * fit * next.scale - box.clientWidth) / 2);
    const maxY = Math.max(0, (photo.naturalHeight * fit * next.scale - box.clientHeight) / 2);
    return { scale: next.scale, x: Math.max(-maxX, Math.min(maxX, next.x)), y: Math.max(-maxY, Math.min(maxY, next.y)) };
  }

  function zoom(scale: number) {
    setView(current => bound({ scale: Math.max(1, Math.min(5, scale)), x: current.x, y: current.y }));
  }

  useEffect(() => {
    const box = viewport.current;
    if (!box) return;
    function wheel(event: WheelEvent) {
      if (!image.current?.naturalWidth || event.deltaY === 0) return;
      event.preventDefault();
      const rect = box!.getBoundingClientRect();
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? rect.height : 1;
      const delta = Math.max(-120, Math.min(120, event.deltaY * unit));
      setView(current => {
        const scale = Math.max(1, Math.min(5, current.scale * Math.exp(-delta * 0.0025)));
        const ratio = scale / current.scale;
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        return bound({ scale, x: x - (x - current.x) * ratio, y: y - (y - current.y) * ratio });
      });
    }
    // React's delegated wheel listener is passive; this listener must cancel page scroll.
    box.addEventListener("wheel", wheel, { passive: false });
    const resize = new ResizeObserver(() => setView(current => bound(current)));
    resize.observe(box);
    return () => { box.removeEventListener("wheel", wheel); resize.disconnect(); };
  }, []);

  function pointerDown(event: PointerEvent<HTMLButtonElement>) {
    dragged.current = false;
    if (view.scale === 1 || event.button !== 0) return;
    drag.current = { x: view.x, y: view.y, startX: event.clientX, startY: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  }

  function pointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (!drag.current) return;
    const dx = event.clientX - drag.current.startX;
    const dy = event.clientY - drag.current.startY;
    if (Math.abs(dx) + Math.abs(dy) > 4) dragged.current = true;
    const { x, y } = drag.current;
    setView(current => bound({ ...current, x: x + dx, y: y + dy }));
  }

  return <div ref={viewport} className={className + " " + styles.viewer} data-zoom={view.scale.toFixed(2)}>
    <button type="button" className={styles.surface} aria-label={onOpen ? "Open full screen photo" : "Zoom photo"}
      title="Scroll to zoom. Drag to pan. Double-click to reset."
      style={{ cursor: view.scale > 1 ? "grab" : onOpen ? "zoom-in" : "zoom-in", touchAction: view.scale > 1 ? "none" : "pan-y" }}
      onPointerDown={pointerDown} onPointerMove={pointerMove}
      onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }}
      onLostPointerCapture={() => { drag.current = null; }}
      onClick={() => { if (dragged.current) { dragged.current = false; return; } if (onOpen) onOpen(); else zoom(view.scale === 1 ? 2 : 1); }}
      onDoubleClick={() => setView(initialView)}
      onKeyDown={event => { if (["+", "=", "-", "0"].includes(event.key)) { event.preventDefault(); if (event.key === "0") setView(initialView); else zoom(view.scale * (event.key === "-" ? 1 / 1.25 : 1.25)); } }}>
      {failed ? <span>Photo unavailable</span> : <img ref={image} className={styles.image} src={src} alt={alt} draggable={false}
        style={{ transform: "translate(" + view.x + "px, " + view.y + "px) scale(" + view.scale + ")" }} onError={() => setFailed(true)} />}
    </button>
    {!failed && <div className={styles.controls} role="group" aria-label="Photo zoom controls">
      <button type="button" aria-label="Zoom out" disabled={view.scale <= 1} onClick={() => zoom(view.scale / 1.25)}>−</button>
      <button type="button" aria-label="Reset photo zoom" onClick={() => setView(initialView)}>{Math.round(view.scale * 100)}%</button>
      <button type="button" aria-label="Zoom in" disabled={view.scale >= 5} onClick={() => zoom(view.scale * 1.25)}>+</button>
    </div>}
  </div>;
}
