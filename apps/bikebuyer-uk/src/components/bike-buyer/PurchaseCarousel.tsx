'use client';

import Image from 'next/image';
import {useEffect, useId, useRef, useState} from 'react';
import type {HomepagePurchaseCard} from '@/content/homepage-purchase-cards';
import s from './homepage-template.module.css';
import styles from './purchase-carousel.module.css';
import controls from './carousel-controls.module.css';
import {CarouselControlIcon} from './CarouselControlIcon';

export type PurchaseSlide = Omit<HomepagePurchaseCard, 'pageId' | 'makePageId' | 'locationPageId'> & {
  href: string; makeHref: string | null; locationHref: string | null;
};

const Arrow = () => <span aria-hidden="true">→</span>;

/** Only the visible cards mount, so the full archive does not download 199 photos. */
export function PurchaseCarousel({cards, purchaseLabel, manufacturerLabel, locationLabel}: {
  cards: readonly PurchaseSlide[]; purchaseLabel: string; manufacturerLabel: string; locationLabel: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const pointerWasPlaying = useRef(false);
  const interacted = useRef(false);
  const trackId = useId();
  const [start, setStart] = useState(0);
  const [visibleCount, setVisibleCount] = useState(3);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(false);
  const [pageVisible, setPageVisible] = useState(true);

  useEffect(() => {
    const mobile = matchMedia('(max-width: 700px)');
    const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
    const frame = requestAnimationFrame(() => {
      setVisibleCount(mobile.matches ? 1 : 3);
      setPlaying(!reducedMotion.matches && !interacted.current && !root.current?.contains(document.activeElement));
      setPageVisible(!document.hidden);
    });
    const resize = () => setVisibleCount(mobile.matches ? 1 : 3);
    const motion = () => {if (reducedMotion.matches) setPlaying(false);};
    const visibility = () => setPageVisible(!document.hidden);
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {threshold: 0.15});
    if (root.current) observer.observe(root.current);
    mobile.addEventListener('change', resize);
    reducedMotion.addEventListener('change', motion);
    document.addEventListener('visibilitychange', visibility);
    return () => {
      cancelAnimationFrame(frame); observer.disconnect();
      mobile.removeEventListener('change', resize);
      reducedMotion.removeEventListener('change', motion);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);

  const count = Math.min(cards.length, visibleCount);
  const canRotate = cards.length > count;
  useEffect(() => {
    if (!playing || hovered || !inView || !pageVisible || !canRotate) return;
    const timer = setInterval(() => setStart(value => (value + count) % cards.length), 8000);
    return () => clearInterval(timer);
  }, [playing, hovered, inView, pageVisible, canRotate, count, cards.length]);

  if (!cards.length) return null;
  const visible = Array.from({length: count}, (_, offset) => ({card: cards[(start + offset) % cards.length], position: (start + offset) % cards.length + 1}));
  const positions = visible.map(item => item.position);
  const status = count === 1 ? `Bike ${positions[0]} of ${cards.length}` : `Bikes ${positions.join(', ')} of ${cards.length}`;
  function move(direction: number) {
    interacted.current = true;
    setPlaying(false);
    setStart(value => (value + direction * count + cards.length) % cards.length);
  }

  return <div ref={root} className={styles.carousel} role="region" aria-roledescription="carousel" aria-label="Bought motorcycles and scooters"
    onPointerEnter={event => {if(event.pointerType==='mouse')setHovered(true);}} onPointerLeave={event => {if(event.pointerType==='mouse')setHovered(false);}}
    onFocusCapture={() => {
      // Keyboard entry stops rotation until the visitor explicitly presses Play.
      // Moving focus onto a card also keeps that card in place.
      interacted.current = true;
      setPlaying(false);
    }}>
    <div className={`${controls.controls} ${controls.purchase}`}>
      <span className={controls.status} aria-live={playing ? 'off' : 'polite'} aria-atomic="true">{status}</span>
      {canRotate && <div className={controls.buttons}>
        <button type="button" className={controls.button} aria-controls={trackId} aria-label={playing ? 'Pause rotation' : 'Play rotation'} title={playing ? 'Pause rotation' : 'Play rotation'} onPointerDown={() => {pointerWasPlaying.current=playing;}} onClick={event => {
          // Pointer focus may already have stopped playback before click fires.
          interacted.current = true;
          setPlaying(event.detail > 0 ? !pointerWasPlaying.current : !playing);
        }}><CarouselControlIcon kind={playing ? 'pause' : 'play'}/></button>
        <button type="button" className={controls.button} aria-controls={trackId} aria-label="Previous bought bikes" title="Previous bought bikes" onClick={() => move(-1)}><CarouselControlIcon kind="previous"/></button>
        <button type="button" className={controls.button} aria-controls={trackId} aria-label="Next bought bikes" title="Next bought bikes" onClick={() => move(1)}><CarouselControlIcon kind="next"/></button>
      </div>}
    </div>
    <div id={trackId} className={`${s.threeGrid} ${styles.track}`} aria-live="off">
      {visible.map(({card, position}) => <article className={`${s.purchase} ${styles.card}`} key={card.id} aria-roledescription="slide" aria-label={`${position} of ${cards.length}: ${card.title}`}>
        <a href={card.href}><Image src={card.image.src} width={card.image.width} height={card.image.height} alt={`${card.title} photographed for the ${card.locationLabel} purchase page`} sizes="(max-width: 700px) calc(100vw - 48px), (max-width: 1440px) 30vw, 420px"/></a>
        <div className={`${s.purchaseBody} ${styles.body}`}>
          <p className={s.eyebrow}>PURCHASE ARCHIVE</p>
          <h3><a href={card.href}>{card.title}</a></h3>
          <p>Purchased in {card.locationLabel}</p>
          <a href={card.href} className={s.underlined}>{purchaseLabel} <Arrow/></a>
          <div className={`${s.purchaseLinks} ${styles.related}`}>
            {card.makeHref && card.makeLabel && <a href={card.makeHref}>{manufacturerLabel.replace('{make}', card.makeLabel)} <Arrow/></a>}
            {card.locationHref && card.locationPageLabel && <a href={card.locationHref}>{locationLabel.replace('{location}', card.locationPageLabel)} <Arrow/></a>}
          </div>
        </div>
      </article>)}
    </div>
  </div>;
}
