/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Bookmark, 
  Play, 
  Trash2, 
  Heart, 
  Clock, 
  MapPin, 
  Waves, 
  Sparkles, 
  Plus, 
  MessageSquare,
  Share2,
  Check
} from 'lucide-react';
import { Playlist, WalkCourse } from '../types';
import { PRESET_WALK_COURSES, findOrGenerateCourseForProfile } from '../services/recommendationEngine';

interface SavedPlaylistsScreenProps {
  savedPlaylists: Playlist[];
  onPlaySavedPlaylist: (course: WalkCourse, playlist: Playlist) => void;
  onDeletePlaylist: (playlistId: string) => Promise<void>;
  onNavigateMood: () => void;
}

export const SavedPlaylistsScreen: React.FC<SavedPlaylistsScreenProps> = ({
  savedPlaylists,
  onPlaySavedPlaylist,
  onDeletePlaylist,
  onNavigateMood
}) => {
  const [filter, setFilter] = useState<'all' | 'favorites' | 'breakup' | 'calm'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredList = savedPlaylists.filter(pl => {
    if (filter === 'favorites') return pl.isFavorite;
    if (filter === 'breakup') return pl.mood === 'breakup_sadness' || pl.mood === 'lonely_empty';
    if (filter === 'calm') return pl.mood === 'calm_comfort' || pl.mood === 'deep_thinking';
    return true;
  });

  const handlePlay = (pl: Playlist) => {
    let course = PRESET_WALK_COURSES.find(c => c.id === pl.courseId);
    if (!course) {
      // 동적 코스 또는 지역 매칭 코스 생성
      course = findOrGenerateCourseForProfile({
        id: 'temp_profile',
        nickname: '산책자',
        region: pl.region || '부산광역시 해운대구',
        ageGroup: '20s_mid_late',
        exactAge: 27,
        preferredTime: pl.timeSlot || 'midnight',
        sceneryPreference: 'quiet_sea',
        updatedAt: new Date().toISOString()
      }, pl.mood);
    }
    onPlaySavedPlaylist(course, pl);
  };

  const handleShare = (pl: Playlist) => {
    const shareText = `[사운드 스텝] ${pl.title}\n${pl.courseTitle} 코스를 걸으며 들은 사운드트랙`;
    navigator.clipboard?.writeText(shareText);
    setCopiedId(pl.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6 pb-24 max-w-2xl mx-auto animate-in fade-in duration-500">
      {/* 헤더 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800/60">
              산책 보관함
            </span>
            <span className="text-xs text-slate-400">
              총 {savedPlaylists.length}개의 맞춤 코스 & 플레이리스트
            </span>
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">
            저장된 플레이 리스트 & 산책 기록
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            지난 밤 나의 마음을 다독여준 산책 코스와 사운드트랙을 다시 꺼내보세요.
          </p>
        </div>

        <button
          onClick={onNavigateMood}
          className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all shadow active:scale-95 self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>새 코스 생성하기</span>
        </button>
      </div>

      {/* 필터 탭 */}
      <div className="flex gap-2 overflow-x-auto pb-1 text-xs">
        {[
          { id: 'all' as const, label: '전체 목록' },
          { id: 'favorites' as const, label: '⭐ 보관/즐겨찾기' },
          { id: 'breakup' as const, label: '💔 이별·쓸쓸함' },
          { id: 'calm' as const, label: '🕯️ 위로·생각정리' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setFilter(tab.id)}
            className={`px-3 py-1.5 rounded-xl font-medium border transition-colors whitespace-nowrap ${
              filter === tab.id
                ? 'bg-teal-950 border-teal-500 text-teal-300 shadow-sm'
                : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* 플레이리스트 목록 */}
      {filteredList.length === 0 ? (
        <div className="text-center py-16 px-4 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-slate-800 text-slate-500 mx-auto flex items-center justify-center">
            <Bookmark className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-200">
              저장된 플레이리스트가 없습니다
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              '오늘의 기분'에서 감정에 알맞은 산책 코스를 생성하여 보관함에 담아보세요.
            </p>
          </div>
          <button
            onClick={onNavigateMood}
            className="px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all shadow"
          >
            지금 산책 코스 생성하기
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredList.map(pl => (
            <div
              key={pl.id}
              className="p-5 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 transition-all space-y-4 shadow-lg group"
            >
              {/* 상단 메타 정보 */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800/60">
                      {pl.moodLabel}
                    </span>
                    <span className="text-xs text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-teal-400" />
                      {pl.region}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-white group-hover:text-teal-200 transition-colors">
                    {pl.title}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {pl.theme}
                  </p>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => handleShare(pl)}
                    className="p-1.5 text-slate-400 hover:text-teal-300 rounded-lg hover:bg-slate-800 transition-colors"
                    title="공유하기"
                  >
                    {copiedId === pl.id ? (
                      <Check className="w-4 h-4 text-teal-400" />
                    ) : (
                      <Share2 className="w-4 h-4" />
                    )}
                  </button>
                  <button
                    onClick={() => onDeletePlaylist(pl.id)}
                    className="p-1.5 text-slate-400 hover:text-rose-400 rounded-lg hover:bg-slate-800 transition-colors"
                    title="삭제"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* 연계 산책 코스 정보 */}
              <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between text-xs text-slate-300">
                <span className="font-semibold text-slate-200">
                  🗺️ 코스: {pl.courseTitle}
                </span>
                <span className="text-slate-400 font-mono text-[11px]">
                  {pl.tracks.length}곡 큐레이션
                </span>
              </div>

              {/* 사용자 감정 메모가 있을 경우 */}
              {pl.userNote && (
                <div className="p-3 rounded-2xl bg-rose-950/20 border border-rose-900/40 text-xs text-rose-200 flex items-start gap-2">
                  <MessageSquare className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                  <span className="leading-relaxed font-medium">"{pl.userNote}"</span>
                </div>
              )}

              {/* 트랙 프리뷰 요약 */}
              <div className="space-y-1 text-xs text-slate-400">
                {pl.tracks.slice(0, 3).map((trk, i) => (
                  <div key={trk.id} className="flex items-center justify-between text-[11px]">
                    <span className="truncate max-w-[280px]">
                      {i + 1}. {trk.title} - <span className="text-slate-500">{trk.artist}</span>
                    </span>
                    <span className="font-mono text-slate-500">{trk.duration}</span>
                  </div>
                ))}
                {pl.tracks.length > 3 && (
                  <span className="text-[10px] text-teal-400 block pt-0.5">
                    + 외 {pl.tracks.length - 3}곡 수록
                  </span>
                )}
              </div>

              {/* 바로 걷기 버튼 */}
              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between">
                <span className="text-[11px] text-slate-500">
                  생성일: {new Date(pl.createdAt).toLocaleDateString('ko-KR')}
                </span>

                <button
                  onClick={() => handlePlay(pl)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold text-xs shadow active:scale-95 transition-all"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>이 코스로 바로 걷기</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
