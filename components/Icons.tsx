
import React from 'react';

type IconProps = {
  className?: string;
};

export const MicIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 2a3 3 0 00-3 3v6a3 3 0 006 0V5a3 3 0 00-3-3z" />
    <path d="M19 10v1a7 7 0 01-14 0v-1h2v1a5 5 0 0010 0v-1h2z" />
    <path d="M12 19a2 2 0 01-2-2v-3h4v3a2 2 0 01-2 2z" />
  </svg>
);

export const StopIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M4.5 7.5a3 3 0 013-3h9a3 3 0 013 3v9a3 3 0 01-3 3h-9a3 3 0 01-3-3v-9z" clipRule="evenodd" />
    </svg>
);


export const BrainCircuitIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M12 2a4.5 4.5 0 00-4.5 4.5v.5a4.5 4.5 0 009 0v-.5A4.5 4.5 0 0012 2zM12 13a4.5 4.5 0 00-4.5 4.5v.5a4.5 4.5 0 009 0v-.5a4.5 4.5 0 00-4.5-4.5z" />
        <path d="M12 2v2M7.5 6.5H6M18 6.5h-1.5M12 11v2M6 17.5h1.5M18 17.5h-1.5M12 22v-2" />
        <path d="M7.5 6.5A4.5 4.5 0 003 11v2a4.5 4.5 0 004.5 4.5M16.5 6.5a4.5 4.5 0 014.5 4.5v2a4.5 4.5 0 01-4.5 4.5" />
    </svg>
);

export const UsersIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M15 6a3 3 0 11-6 0 3 3 0 016 0zM19 8a4 4 0 01-8 0 4 4 0 018 0zM16 15a4 4 0 10-8 0H5v2h14v-2h-3zM8 15a2 2 0 10-4 0v2h4v-2z" />
  </svg>
);

export const UserIcon: React.FC<IconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
  >
    <path d="M12 12a5 5 0 110-10 5 5 0 010 10zM12 14c-3.86 0-7 1.79-7 4v2h14v-2c0-2.21-3.14-4-7-4z" />
  </svg>
);

export const BackArrowIcon: React.FC<IconProps> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
  </svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const XCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);
