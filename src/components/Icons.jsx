export function Clover({ size = 24, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <circle cx="8" cy="8" r="5.5" />
      <circle cx="16" cy="8" r="5.5" />
      <circle cx="8" cy="16" r="5.5" />
      <circle cx="16" cy="16" r="5.5" />
      <rect x="7" y="7" width="10" height="10" />
    </svg>
  );
}

export function Star({ size = 24, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d="M12 2C12.8 8 16 11.2 22 12 16 12.8 12.8 16 12 22 11.2 16 8 12.8 2 12 8 11.2 11.2 8 12 2Z" />
    </svg>
  );
}

export function Triangle({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}
         stroke={color} strokeWidth="3" strokeLinejoin="round">
      <polygon points="12,4 21,20 3,20" />
    </svg>
  );
}

export function Chevron({ size = 16, color = "currentColor" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
         stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6,15 12,9 18,15" />
    </svg>
  );
}