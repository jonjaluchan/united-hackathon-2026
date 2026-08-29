/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Play, Pause, Waves, ChevronUp } from 'lucide-react';
import { Track, WalkCourse } from '../types';

interface MiniPlayerProps {
  track: Track;
  course: WalkCourse;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onExpand: () => void;
}

export const MiniPlayer: React.FC<MiniPlayerProps> = ({
  track,
  course,
  isPlaying,
  onTogglePlay,
  onExpand,
}) => {
  return (
    <div className="fixed bottom-16 left-3 right-3 sm:left-auto sm:right-6 sm:w-96 z-30 animate-in slide-in-from-bottom-3">
      <div 
        onClick={onExpand}
        className="bg-slate-900/95 backdrop-blur-md border border-teal-500/40 rounded-2xl p-2.5 shadow-2xl flex items-center justify-between gap-3 cursor-pointer hover:border-teal-400/70 transition-all group"
      >
        <div className="flex items-center gap-2.5 overflow-hidden">
          <div className={`w-9 h-9 rounded-xl ${track.coverColor || 'bg-cyan-950'} flex items-center justify-center shrink-0 border border-teal-500/30`}>
            <Waves className={`w-4 h-4 text-teal-300 ${isPlaying ? 'animate-pulse' : ''}`} />
          </div>

          <div className="truncate">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-white group-hover:text-teal-300 transition-colors truncate">
                {track.title}
              </span>
              <span className="text-[10px] text-teal-400 bg-teal-950/80 px-1 rounded border border-teal-800/40 shrink-0">
                {track.bpm} BPM
              </span>
            </div>
            <p className="text-[11px] text-slate-400 truncate">
              {track.artist} · <span className="text-slate-500">{course.title.slice(0, 14)}...</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onTogglePlay();
            }}
            className="w-8 h-8 rounded-full bg-teal-500 hover:bg-teal-400 text-slate-950 flex items-center justify-center transition-transform active:scale-95 shadow"
            title={isPlaying ? '일시정지' : '재생'}
          >
            {isPlaying ? (
              <Pause className="w-3.5 h-3.5 fill-current" />
            ) : (
              <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
            )}
          </button>

          <div className="text-slate-400 group-hover:text-slate-200">
            <ChevronUp className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
