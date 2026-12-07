import React, { useMemo } from 'react';

interface AmbientPetalsProps {
  density?: 'intro' | 'page';
}

interface PetalSpec {
  id: number;
  leftPct: number;
  size: number;
  duration: number;
  delay: number;
  kind: 'rose' | 'marigold' | 'spark';
}

export const AmbientPetals: React.FC<AmbientPetalsProps> = ({ density = 'page' }) => {
  const items = useMemo<PetalSpec[]>(() => {
    const count = density === 'intro' ? 22 : 16;
    return Array.from({ length: count }, (_, idx) => {
      const seed = (idx * 37 + 13) % 100;
      const kind: PetalSpec['kind'] =
        idx % 3 === 0 ? 'spark' : idx % 2 === 0 ? 'rose' : 'marigold';
      return {
        id: idx,
        leftPct: (seed * 0.96 + 2),
        size: kind === 'spark' ? 3 + (idx % 3) : 9 + (idx % 6) * 1.6,
        duration: 13 + (idx % 7) * 2.4,
        delay: -(idx * 1.45),
        kind,
      };
    });
  }, [density]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 overflow-hidden"
    >
      {items.map((item) => (
        <span
          key={item.id}
          className="animate-petal-drift absolute top-0 block will-change-transform"
          style={{
            left: `${item.leftPct}%`,
            animationDuration: `${item.duration}s`,
            animationDelay: `${item.delay}s`,
          }}
        >
          {item.kind === 'spark' ? (
            <span
              className="block rounded-full bg-[#F3DF9B]"
              style={{
                width: `${item.size}px`,
                height: `${item.size}px`,
                boxShadow: '0 0 10px 2px rgba(212, 175, 55, 0.55)',
              }}
            />
          ) : (
            <svg
              width={item.size}
              height={item.size * 1.25}
              viewBox="0 0 18 22"
              fill="none"
            >
              <path
                d="M9 1 C14 5, 17 12, 13 18 C11 21, 7 21, 5 18 C1 12, 4 5, 9 1 Z"
                fill={item.kind === 'rose' ? '#B91C47' : '#EA8B1E'}
                fillOpacity={item.kind === 'rose' ? '0.68' : '0.64'}
              />
            </svg>
          )}
        </span>
      ))}
    </div>
  );
};
