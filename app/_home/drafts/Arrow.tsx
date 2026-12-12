export function Arrow({ angle = 0 }: { angle?: number }) {
  return <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" style={{ transform: 'rotate(' + angle + 'deg)' }}><path d="M3 12h17M12 4l8 8-8 8" /></svg>;
}
