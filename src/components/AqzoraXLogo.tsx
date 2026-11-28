interface AqzoraXLogoProps {
  className?: string;
}

export default function AqzoraXLogo({className = 'h-4 w-4'}: AqzoraXLogoProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="aqzorax-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="100%" stopColor="#A78BFA" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5L20.5 7.4V16.6L12 21.5L3.5 16.6V7.4L12 2.5Z"
        stroke="url(#aqzorax-grad)"
        strokeWidth="1.75"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 15.5L12 7.5L15.5 15.5"
        stroke="url(#aqzorax-grad)"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9.75 13H14.25"
        stroke="url(#aqzorax-grad)"
        strokeWidth="1.75"
        strokeLinecap="round"
      />
    </svg>
  );
}
