export function Logo({ white = false }: { white?: boolean }) {
  return (
    <svg width="110" height="32" viewBox="0 0 120 32" fill="none">
      <path d="M8 6C8 6 4 10 4 16C4 22 8 26 8 26" stroke={white ? "white" : "#1a3a2a"} strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M14 4C14 4 8 10 8 16C8 22 14 28 14 28" stroke={white ? "white" : "#1a3a2a"} strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M20 6C20 6 16 10 16 16C16 22 20 26 20 26" stroke={white ? "rgba(183,228,199,0.9)" : "#52b788"} strokeWidth="2.5" strokeLinecap="round"/>
      <text x="28" y="22" fontFamily="'Playfair Display', Georgia, serif" fontSize="18" fontWeight="700" fill={white ? "white" : "#1a3a2a"}>Roundi</text>
    </svg>
  );
}

export function Icon({
  d,
  size = 16,
  stroke = "currentColor",
  fill = "none",
  sw = 1.8,
}: {
  d: string;
  size?: number;
  stroke?: string;
  fill?: string;
  sw?: number;
}) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}
