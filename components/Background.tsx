export default function Background() {
  return (
    <div className="background" aria-hidden="true">
      <div className="glow glow-one" />
      <div className="glow glow-two" />
      <div className="grid-layer" />
      <div className="circuit circuit-a" />
      <div className="circuit circuit-b" />
      <div className="floating-shape shape-a" />
      <div className="floating-shape shape-b" />
      <div className="particles">
        {Array.from({ length: 28 }).map((_, index) => (
          <span key={index} style={{ "--i": index } as React.CSSProperties} />
        ))}
      </div>
    </div>
  );
}
