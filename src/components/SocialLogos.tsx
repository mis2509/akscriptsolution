export function WhatsAppLogo({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        d="M23.15 8.85A10.05 10.05 0 0 0 7.42 21.02L6 26.2l5.31-1.39a10.05 10.05 0 0 0 11.84-15.96Zm-7.1 15.42a8.33 8.33 0 0 1-4.25-1.16l-.3-.18-3.15.83.84-3.07-.2-.32a8.35 8.35 0 1 1 7.06 3.9Zm4.58-6.25c-.25-.13-1.48-.73-1.71-.82-.23-.08-.4-.12-.57.13-.17.25-.65.81-.8.98-.14.17-.29.19-.54.06-.25-.12-1.06-.39-2.01-1.24a7.5 7.5 0 0 1-1.39-1.72c-.15-.25-.02-.39.11-.51.11-.11.25-.29.38-.44.12-.14.16-.25.25-.41.08-.17.04-.32-.02-.44-.06-.13-.57-1.37-.78-1.87-.2-.49-.41-.42-.57-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09s.9 2.43 1.03 2.59c.12.17 1.77 2.7 4.29 3.79.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.19.21-.59.21-1.09.15-1.19-.06-.11-.23-.17-.48-.29Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function YouTubeLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="2" y="6" width="28" height="20" rx="6" fill="#FF0000" />
      <path d="M13 11.5L21.5 16L13 20.5V11.5Z" fill="#FFFFFF" />
    </svg>
  );
}

export function InstagramLogo({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="ig-brand-grad" x1="4" y1="28" x2="28" y2="4" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F58529" />
          <stop offset="40%" stopColor="#DD2A7B" />
          <stop offset="75%" stopColor="#8134AF" />
          <stop offset="100%" stopColor="#515BD4" />
        </linearGradient>
      </defs>
      <rect x="3" y="3" width="26" height="26" rx="7.5" fill="url(#ig-brand-grad)" />
      <rect x="8" y="8" width="16" height="16" rx="4.5" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="16" cy="16" r="3.8" stroke="#FFFFFF" strokeWidth="2" />
      <circle cx="20.7" cy="11.3" r="1.15" fill="#FFFFFF" />
    </svg>
  );
}
