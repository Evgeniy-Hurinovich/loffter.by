export default function FrameLogo({ className = "size-7" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="3.5"
        y="3.5"
        width="25"
        height="25"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <rect
        x="8.5"
        y="8.5"
        width="15"
        height="15"
        stroke="currentColor"
        strokeWidth="1.1"
        opacity="0.55"
      />
      <path d="M3.5 16h25M16 3.5v25" stroke="currentColor" strokeWidth="0.6" opacity="0.25" />
    </svg>
  );
}
