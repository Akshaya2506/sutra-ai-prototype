export function Wordmark({ height = 34 }) {
  return <img className="wordmark" src="logo-wordmark.png" alt="Sutra" style={{ height }} />;
}

// The S mark on its own: the left part of the wordmark.
export function Mark({ height = 36 }) {
  return (
    <span className="mark" style={{ height, width: height * 0.5 }} aria-label="Sutra" role="img">
      <img src="logo-wordmark.png" alt="" style={{ height }} />
    </span>
  );
}
