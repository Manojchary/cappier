// Basic grayscale shapes for integrations/logos
export const GithubIcon = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
  </svg>
);

export const CappierLogo = ({ className = "w-5 h-5" }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" className={className}>
    <path 
      d="M78 25 A 38 38 0 1 0 78 75" 
      stroke="currentColor" 
      strokeWidth="18" 
      strokeLinecap="round" 
    />
    <path 
      d="M50 32 Q 53 47 68 50 Q 53 53 50 68 Q 47 53 32 50 Q 47 47 50 32 Z" 
      fill="currentColor" 
    />
  </svg>
);

export const DockerIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M22.203 9.473c-.027-.13-.105-.245-.218-.328a.5.5 0 00-.376-.08c-1.348.243-2.61.04-3.528-.46a1.365 1.365 0 00-.47-.196L17.5 8h-3v-.5c0-.276-.224-.5-.5-.5h-2c-.276 0-.5.224-.5.5v1H9.5c-.276 0-.5.224-.5.5v1h-3V9.5c0-.276-.226-.5-.5-.5h-2c-.276 0-.5.224-.5.5v1h-3V9.5c0-.276-.224-.5-.5-.5h-2c-.276 0-.5.224-.5.5v10c0 1.105.895 2 2 2h20c1.026 0 1.868-.782 1.986-1.782l.014-.145v-9.51a.63.63 0 00-.083-.345l-.214-.245z"/>
  </svg>
);

export const GccIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-2h2v2zm0-4h-2V7h2v6zm4 4h-2v-2h2v2zm0-4h-2V7h2v6z"/>
  </svg>
);

export const ReactIcon = ({ className = "w-4 h-4" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.9 14.1l-1.4 1.4L12 15l-2.5 2.5-1.4-1.4L10.6 12 8.1 9.5l1.4-1.4L12 10.6l2.5-2.5 1.4 1.4L13.4 12l2.5 2.5z"/>
  </svg>
);

export const LogoMarqueePlaceholder = ({ className = "w-24 h-8" }: { className?: string }) => (
  <svg viewBox="0 0 100 30" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="96" height="26" rx="4" />
    <path d="M20 15h60 M50 5v20" strokeOpacity="0.4"/>
  </svg>
);
