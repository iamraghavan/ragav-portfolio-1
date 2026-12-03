'use client';

import {useCallback, useEffect, useRef, useState} from 'react';
import {ArrowLeft, ArrowRight} from 'lucide-react';
import './CardSlider.css';

// Manual card slider: native scroll/swipe, previous/next buttons and arrow keys. No auto-advance.
export default function CardSlider({label, id, className, children}: {label: string; id: string; className?: string; children: React.ReactNode}) {
  const track = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({start: true, end: false});
  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    setEdges({start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4});
  }, []);
  useEffect(() => {
    update();
    const el = track.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update, children]);
  const move = (direction: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollBy({left: direction * el.clientWidth * 0.85, behavior: reduce ? 'auto' : 'smooth'});
  };
  return <div className={'card-slider' + (className ? ' ' + className : '')} role="region" aria-roledescription="carousel" aria-label={label}>
    <div className="card-slider-arrows" role="group" aria-label={label + ' navigation'}>
      <button type="button" onClick={() => move(-1)} disabled={edges.start} aria-label="Previous" aria-controls={id}><ArrowLeft size={19}/></button>
      <button type="button" onClick={() => move(1)} disabled={edges.end} aria-label="Next" aria-controls={id}><ArrowRight size={19}/></button>
    </div>
    <ul id={id} ref={track} className="card-slider-track" tabIndex={0} onScroll={update} onKeyDown={event => {
      if (event.target !== event.currentTarget) return;
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {event.preventDefault(); move(event.key === 'ArrowRight' ? 1 : -1);}
    }}>{children}</ul>
  </div>;
}
