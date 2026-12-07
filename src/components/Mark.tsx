export function Mark({ size = 18 }: { size?: number }) {
  return <img width={size} height={size} src="/centrl-mark-light.png" alt="" aria-hidden="true" style={{ objectFit: 'contain' }} />;
}
