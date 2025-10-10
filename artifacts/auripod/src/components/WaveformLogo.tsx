import { useAppStore } from "@/store/appStore";

interface WaveformLogoProps {
  size?: number;
  className?: string;
}

export default function WaveformLogo({ size = 52, className = "" }: WaveformLogoProps) {
  const secretsMode = useAppStore((s) => s.secretsMode);
  const accentColor = secretsMode ? "#B6EADA" : "url(#waveGradient)";
  const ringColor1 = secretsMode ? "#B6EADA" : "#a855f7";
  const ringColor2 = secretsMode ? "#22D3EE" : "#ec4899";

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`waveform-logo-ring ${className}`}
    >
      <defs>
        <linearGradient id="waveGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#a855f7" />
          <stop offset="50%" stopColor="#ec4899" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="ringGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={ringColor1} />
          <stop offset="100%" stopColor={ringColor2} />
        </linearGradient>
        <filter id="glow">
          <feGaussianBlur stdDeviation="2" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle
        cx="50"
        cy="50"
        r="46"
        stroke="url(#ringGrad1)"
        strokeWidth="2.5"
        fill="none"
        opacity="0.9"
        filter="url(#glow)"
      />
      <circle
        cx="50"
        cy="50"
        r="38"
        stroke="url(#ringGrad1)"
        strokeWidth="1.5"
        fill="none"
        opacity="0.5"
        strokeDasharray="4 4"
      />

      <g className="waveform-bars" style={{ transformOrigin: '50px 50px' }}>
        <rect x="20" y="42" width="4" height="16" rx="2" fill={accentColor} opacity="0.7" />
        <rect x="27" y="34" width="4" height="32" rx="2" fill={accentColor} opacity="0.85" />
        <rect x="34" y="38" width="4" height="24" rx="2" fill={accentColor} opacity="0.9" />
        <rect x="41" y="30" width="4" height="40" rx="2" fill={accentColor} />
        <rect x="48" y="26" width="4" height="48" rx="2" fill={accentColor} />
        <rect x="55" y="30" width="4" height="40" rx="2" fill={accentColor} />
        <rect x="62" y="36" width="4" height="28" rx="2" fill={accentColor} opacity="0.9" />
        <rect x="69" y="33" width="4" height="34" rx="2" fill={accentColor} opacity="0.85" />
        <rect x="76" y="42" width="4" height="16" rx="2" fill={accentColor} opacity="0.7" />
      </g>
    </svg>
  );
}
