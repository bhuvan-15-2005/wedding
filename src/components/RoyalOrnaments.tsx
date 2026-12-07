import React from 'react';

interface OrnamentProps {
  className?: string;
}

export const RoyalMandala: React.FC<OrnamentProps> = ({ className = 'w-64 h-64' }) => {
  const petals = Array.from({ length: 16 }, (_, idx) => idx * 22.5);
  const innerPetals = Array.from({ length: 8 }, (_, idx) => idx * 45);

  return (
    <svg
      viewBox="0 0 300 300"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g stroke="currentColor" strokeWidth="0.9">
        <circle cx="150" cy="150" r="142" strokeDasharray="3 5" opacity="0.5" />
        <circle cx="150" cy="150" r="130" opacity="0.7" />
        <circle cx="150" cy="150" r="98" strokeDasharray="2 4" opacity="0.55" />
        <circle cx="150" cy="150" r="74" opacity="0.75" />
        <circle cx="150" cy="150" r="42" opacity="0.65" />
        <circle cx="150" cy="150" r="16" fill="currentColor" fillOpacity="0.16" />

        {petals.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 150 150)`}>
            <path
              d="M150 16 C160 40, 162 60, 150 76 C138 60, 140 40, 150 16 Z"
              fill="currentColor"
              fillOpacity="0.06"
            />
            <circle cx="150" cy="26" r="2.2" fill="currentColor" opacity="0.8" />
          </g>
        ))}

        {innerPetals.map((angle) => (
          <g key={angle} transform={`rotate(${angle} 150 150)`}>
            <path
              d="M150 76 C162 96, 160 116, 150 132 C140 116, 138 96, 150 76 Z"
              fill="currentColor"
              fillOpacity="0.12"
            />
            <path d="M150 132 L156 144 L150 150 L144 144 Z" fill="currentColor" opacity="0.45" />
          </g>
        ))}
      </g>
    </svg>
  );
};

export const RoyalDivider: React.FC<OrnamentProps> = ({ className = 'w-full max-w-md mx-auto' }) => (
  <svg
    viewBox="0 0 420 34"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <line x1="8" y1="17" x2="162" y2="17" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
    <line x1="258" y1="17" x2="412" y2="17" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />
    <circle cx="156" cy="17" r="2.2" fill="currentColor" opacity="0.8" />
    <circle cx="264" cy="17" r="2.2" fill="currentColor" opacity="0.8" />
    <path
      d="M168 17 C178 9, 190 9, 198 17 C190 25, 178 25, 168 17 Z"
      stroke="currentColor"
      strokeWidth="1"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <path
      d="M252 17 C242 9, 230 9, 222 17 C230 25, 242 25, 252 17 Z"
      stroke="currentColor"
      strokeWidth="1"
      fill="currentColor"
      fillOpacity="0.12"
    />
    <path
      d="M210 4 L222 17 L210 30 L198 17 Z"
      stroke="currentColor"
      strokeWidth="1.2"
      fill="currentColor"
      fillOpacity="0.18"
    />
    <circle cx="210" cy="17" r="3.2" fill="currentColor" />
  </svg>
);

export const CornerFiligree: React.FC<{
  position: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  className?: string;
}> = ({ position, className = 'w-12 h-12' }) => {
  const rotationMap = {
    'top-left': 'rotate(0)',
    'top-right': 'scale(-1, 1)',
    'bottom-left': 'scale(1, -1)',
    'bottom-right': 'scale(-1, -1)',
  };

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
      style={{ transform: rotationMap[position] }}
    >
      <path
        d="M4 60 L4 14 C4 8 8 4 14 4 L60 4"
        stroke="currentColor"
        strokeWidth="1.4"
        opacity="0.85"
      />
      <path
        d="M10 50 L10 18 C10 13 13 10 18 10 L50 10"
        stroke="currentColor"
        strokeWidth="0.9"
        opacity="0.5"
      />
      <path
        d="M14 14 C22 14, 26 18, 28 28 C18 26, 14 22, 14 14 Z"
        fill="currentColor"
        fillOpacity="0.22"
        stroke="currentColor"
        strokeWidth="0.9"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
      <circle cx="34" cy="10" r="1.4" fill="currentColor" opacity="0.7" />
      <circle cx="10" cy="34" r="1.4" fill="currentColor" opacity="0.7" />
    </svg>
  );
};

export const RoyalArchHeader: React.FC<OrnamentProps> = ({ className = 'w-44 h-16' }) => (
  <svg viewBox="0 0 220 76" fill="none" aria-hidden="true" className={className}>
    <path
      d="M16 66 C34 66, 40 46, 56 44 C70 42, 74 28, 92 26 C100 25, 106 16, 110 8 C114 16, 120 25, 128 26 C146 28, 150 42, 164 44 C180 46, 186 66, 204 66"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
    />
    <path
      d="M32 66 C48 66, 54 52, 68 50 C80 48, 84 36, 98 34 C104 33, 108 26, 110 20 C112 26, 116 33, 122 34 C136 36, 140 48, 152 50 C166 52, 172 66, 188 66"
      stroke="currentColor"
      strokeWidth="0.85"
      opacity="0.55"
    />
    <circle cx="110" cy="48" r="7" stroke="currentColor" strokeWidth="1" fill="currentColor" fillOpacity="0.16" />
    <path d="M110 38 L113 48 L110 58 L107 48 Z" fill="currentColor" opacity="0.8" />
    <path d="M100 48 L110 45 L120 48 L110 51 Z" fill="currentColor" opacity="0.8" />
    <circle cx="110" cy="7" r="2.5" fill="currentColor" />
  </svg>
);

export const EventMedallion: React.FC<{ eventId: string; className?: string }> = ({
  eventId,
  className = 'w-10 h-10',
}) => {
  switch (eventId) {
    case 'haldi':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1" opacity="0.45" />
          <path d="M12 27 C12 34, 17 38, 24 38 C31 38, 36 34, 36 27 Z" stroke="currentColor" strokeWidth="1.3" fill="currentColor" fillOpacity="0.15" />
          <path d="M10 27 H38" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M24 12 C27 16, 27 21, 24 24 C21 21, 21 16, 24 12 Z" fill="currentColor" opacity="0.85" />
          <path d="M17 17 C20 18, 22 21, 22 24 C19 23, 17 20, 17 17 Z" fill="currentColor" opacity="0.65" />
          <path d="M31 17 C28 18, 26 21, 26 24 C29 23, 31 20, 31 17 Z" fill="currentColor" opacity="0.65" />
        </svg>
      );
    case 'mehendi':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1" opacity="0.45" />
          <path
            d="M24 10 C32 14, 35 24, 31 32 C28 37, 20 38, 16 33 C12 28, 15 20, 21 18 C25 17, 27 21, 25 24"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            fill="currentColor"
            fillOpacity="0.12"
          />
          <circle cx="23" cy="26" r="2.2" fill="currentColor" />
          <circle cx="24" cy="14" r="1.5" fill="currentColor" opacity="0.8" />
        </svg>
      );
    case 'sangeet':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1" opacity="0.45" />
          <path d="M24 11 V17 M15 19 H33" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M16 19 C16 25, 20 29, 24 29 C28 29, 32 25, 32 19" stroke="currentColor" strokeWidth="1.2" fill="currentColor" fillOpacity="0.14" />
          <path d="M24 29 V36 M18 36 H30" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <circle cx="15" cy="22" r="1.5" fill="currentColor" />
          <circle cx="33" cy="22" r="1.5" fill="currentColor" />
          <circle cx="24" cy="24" r="2" fill="currentColor" />
        </svg>
      );
    case 'wedding':
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1" opacity="0.45" />
          <path d="M12 36 V21 C16 18, 20 15, 24 11 C28 15, 32 18, 36 21 V36" stroke="currentColor" strokeWidth="1.3" />
          <path d="M10 36 H38" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
          <path d="M24 21 C27 25, 27 30, 24 33 C21 30, 21 25, 24 21 Z" fill="currentColor" opacity="0.85" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true" className={className}>
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1" opacity="0.45" />
          <path d="M24 10 L27 19 L36 22 L27 25 L24 34 L21 25 L12 22 L21 19 Z" stroke="currentColor" strokeWidth="1.2" fill="currentColor" fillOpacity="0.16" />
          <circle cx="24" cy="22" r="2.2" fill="currentColor" />
        </svg>
      );
  }
};
