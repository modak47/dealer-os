export function CarouselControlIcon({kind}:{kind:'play'|'pause'|'previous'|'next'}) {
  return <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    {kind==='pause'?<path d="M8 5v14M16 5v14"/>:kind==='play'?<path d="m8 5 11 7-11 7Z" fill="currentColor" stroke="none"/>:kind==='next'?<path d="m9 5 7 7-7 7"/>:<path d="m15 5-7 7 7 7"/>}
  </svg>;
}
