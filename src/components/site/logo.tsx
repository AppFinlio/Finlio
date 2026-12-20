export function FinlioMark({ size = 28 }: { size?: number; inverted?: boolean }) {
  return (
    <img
      className="logo-mark"
      src="/finlio-logo.png"
      alt=""
      width={size}
      height={size}
      draggable={false}
    />
  );
}
