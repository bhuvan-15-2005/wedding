import React, { useState } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { weddingConfig } from '../config/weddingConfig';

interface MusicPlayerProps {
  isPlaying: boolean;
  volume: number;
  onTogglePlay: () => void;
  onVolumeChange: (val: number) => void;
}

export const MusicPlayer: React.FC<MusicPlayerProps> = ({
  isPlaying,
  volume,
  onTogglePlay,
  onVolumeChange,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      aria-label="Background Music Controls"
      className="fixed bottom-4 right-4 z-40 sm:bottom-6 sm:right-6 flex items-center gap-2 rounded-sm border border-[#D4AF37]/55 bg-[#23060E]/95 p-1.5 text-[#FAF3E3] shadow-[0_14px_34px_rgba(0,0,0,0.72)]"
    >
      {/* Expandable Volume Drawer */}
      {expanded && (
        <div className="flex items-center gap-3 pl-2.5 pr-1">
          <div className="hidden sm:block max-w-[140px]">
            <p className="truncate text-[11px] font-medium text-[#EAD18A]">
              {weddingConfig.music.trackTitle}
            </p>
          </div>
          <label className="flex items-center gap-2 text-xs text-[#F5E6CC]/80">
            <span className="sr-only">Music Volume</span>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="h-1.5 w-20 cursor-pointer accent-[#D4AF37]"
              aria-label="Adjust music volume"
            />
          </label>
        </div>
      )}

      {/* Volume Drawer Toggle Button */}
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        aria-label={expanded ? 'Hide volume control' : 'Show volume control'}
        aria-expanded={expanded}
        className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-sm text-[#EAD18A] transition-colors hover:bg-[#3A0C18] focus-visible:outline-2 focus-visible:outline-[#EAD18A]"
      >
        <Music className="h-4 w-4" />
      </button>

      {/* Primary Music ON / OFF Button */}
      <button
        type="button"
        onClick={onTogglePlay}
        aria-label={isPlaying ? 'Pause wedding music' : 'Play wedding music'}
        aria-pressed={isPlaying}
        className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-sm border border-[#D4AF37]/50 bg-[#3C0B19] px-3.5 text-xs font-medium text-[#FAF3E3] transition-colors hover:border-[#EAD18A] hover:bg-[#4F1022] focus-visible:outline-2 focus-visible:outline-[#EAD18A] whitespace-nowrap shrink-0"
      >
        {isPlaying ? (
          <>
            <Volume2 className="h-4 w-4 text-[#EAD18A]" />
            <span>Music On</span>
          </>
        ) : (
          <>
            <VolumeX className="h-4 w-4 text-[#F5E6CC]/65" />
            <span>Music Off</span>
          </>
        )}
      </button>
    </aside>
  );
};
