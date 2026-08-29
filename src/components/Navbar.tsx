/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Waves, Compass, Volume2, VolumeX, UserCircle } from 'lucide-react';
import { UserProfile } from '../types';

interface NavbarProps {
  userProfile: UserProfile;
  isAmbientPlaying: boolean;
  onToggleAmbient: () => void;
  onNavigateProfile: () => void;
  onNavigateHome: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  userProfile,
  isAmbientPlaying,
  onToggleAmbient,
  onNavigateProfile,
  onNavigateHome
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-slate-950/85 backdrop-blur-md border-b border-slate-800/80 px-4 py-3 transition-colors">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        {/* 서비스 로고 및 타이틀 */}
        <button
          onClick={onNavigateHome}
          className="flex items-center gap-2.5 text-left group focus:outline-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-500 to-cyan-700 flex items-center justify-center shadow-lg shadow-teal-950/50 group-hover:scale-105 transition-transform">
            <Waves className="w-5 h-5 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-lg font-bold tracking-tight text-white group-hover:text-teal-300 transition-colors">
                사운드 스텝
              </span>
              <span className="text-[10px] font-semibold tracking-wider text-teal-400 bg-teal-950/80 px-1.5 py-0.5 rounded border border-teal-800/50 uppercase">
                Sound Step
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium">
              밤바다와 함께 걷는 감정 치유의 길
            </p>
          </div>
        </button>

        {/* 우측 사용자 컨텍스트 뱃지 및 액션 */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* 현재 사용자 산책 프로필 요약 뱃지 */}
          <div
            onClick={onNavigateProfile}
            className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/90 border border-slate-800 text-xs text-slate-300 hover:border-teal-500/50 hover:bg-slate-800/80 cursor-pointer transition-all"
            title="프로필 설정으로 이동"
          >
            <Compass className="w-3.5 h-3.5 text-teal-400" />
            <span className="font-medium text-slate-200">
              {userProfile.region.split(' ').slice(0, 2).join(' ')}
            </span>
            <span className="text-slate-500">·</span>
            <span className="text-teal-300">{userProfile.exactAge || 27}세</span>
          </div>

          {/* 앰비언트 밤바다 파도 소리 On/Off 토글 */}
          <button
            onClick={onToggleAmbient}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
              isAmbientPlaying
                ? 'bg-teal-950/70 border-teal-500/60 text-teal-300 shadow-sm shadow-teal-900/30'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }`}
            title="밤바다 파도 소리 배경음 토글"
          >
            {isAmbientPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 text-teal-400 animate-pulse" />
                <span className="hidden xs:inline">파도 소리 On</span>
              </>
            ) : (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden xs:inline">파도 소리 Off</span>
              </>
            )}
          </button>

          {/* 프로필 바로가기 */}
          <button
            onClick={onNavigateProfile}
            className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/60 transition-colors focus:outline-none"
            aria-label="프로필 화면 이동"
          >
            <UserCircle className="w-6 h-6" />
          </button>
        </div>
      </div>
    </header>
  );
};
