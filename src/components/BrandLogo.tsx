interface BrandLogoProps {
  size?: 'sm' | 'md';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const dimension = size === 'sm' ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <span
      className={`${dimension} rounded-full bg-slate-950 border border-slate-800 inline-flex items-center justify-center shrink-0 shadow-xs`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-5 h-5"
      >
        <circle cx="18" cy="18" r="16" stroke="#1D4ED8" strokeWidth="1.5" strokeOpacity="0.45" />
        <path
          d="M10.5 23.5L14.5 12.5H16.6L20.6 23.5H18.4L17.5 20.8H13.6L12.7 23.5H10.5ZM14.2 18.9H16.9L15.55 14.8L14.2 18.9Z"
          fill="#FFFFFF"
        />
        <path
          d="M21.8 12.5H23.8V17.4L27.4 12.5H29.8L25.8 17.8L30 23.5H27.5L23.8 18.4V23.5H21.8V12.5Z"
          fill="#60A5FA"
        />
      </svg>
    </span>
  );
}
