/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { Home, Compass, Sparkles, Music, BookmarkCheck, User } from 'lucide-react';

export type ScreenTab = 'home' | 'map' | 'mood' | 'player' | 'archive' | 'profile';

interface BottomNavProps {
  currentTab: ScreenTab;
  onSelectTab: (tab: ScreenTab) => void;
  isPlayingMusic?: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  currentTab,
  onSelectTab,
  isPlayingMusic
}) => {
  const tabs = [
    { id: 'home' as ScreenTab, label: '홈', icon: Home },
    { id: 'map' as ScreenTab, label: '산책 지도', icon: Compass },
    { id: 'mood' as ScreenTab, label: '오늘의 기분', icon: Sparkles },
    { 
      id: 'player' as ScreenTab, 
      label: '플레이어', 
      icon: Music,
      badge: isPlayingMusic ? '재생' : undefined 
    },
    { id: 'archive' as ScreenTab, label: '보관함', icon: BookmarkCheck },
    { id: 'profile' as ScreenTab, label: '프로필', icon: User },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 z-40 bg-slate-950/90 backdrop-blur-lg border-t border-slate-800/80 px-2 pb-5 pt-2 sm:pb-2">
      <div className="w-full flex items-center justify-around">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => onSelectTab(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1 px-2.5 rounded-xl transition-all ${
                isActive
                  ? 'text-teal-400 font-semibold'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform ${isActive ? 'scale-110' : ''}`} />
                {tab.badge && (
                  <span className="absolute -top-1 -right-2 flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-teal-500"></span>
                  </span>
                )}
              </div>
              <span className="text-[11px] mt-1 tracking-tight">
                {tab.label}
              </span>
              {isActive && (
                <div className="w-1.5 h-1.5 rounded-full bg-teal-400 mt-0.5" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
