import { useEffect } from 'react';

export default function Splash({ onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 1800);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <button type="button" className="splash" onClick={onDone} aria-label="Sutra.ai, your personal style curator. Tap to continue.">
      <img src="logo-mark-light.png" alt="" width="40" height="60" />
      <h1>Sutra.ai</h1>
      <p>Your Personal Style Curator</p>
    </button>
  );
}
