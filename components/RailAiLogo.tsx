type RailAiLogoProps = {
  className?: string;
};

export default function RailAiLogo({ className }: RailAiLogoProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="1" y="1" width="46" height="46" rx="13" fill="#176b4b" />
      <path d="M12 19a5 5 0 0 1 5-5h13a5 5 0 0 1 5 5v14H12V19Z" stroke="white" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M12 24h23M18 19v3M29 19v3M16 33l-2 5m18-5 2 5M14 38h20" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="18" cy="28.5" r="1.5" fill="#e6a34b" />
      <circle cx="29" cy="28.5" r="1.5" fill="#e6a34b" />
      <path d="m38 7 1.6 4.4L44 13l-4.4 1.6L38 19l-1.6-4.4L32 13l4.4-1.6L38 7Z" fill="#f1bc69" />
    </svg>
  );
}
