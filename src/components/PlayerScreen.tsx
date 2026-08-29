/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Play, 
  Pause, 
  SkipBack, 
  SkipForward, 
  Volume2, 
  VolumeX, 
  Shuffle, 
  Repeat, 
  Bookmark, 
  BookmarkCheck, 
  MapPin, 
  Footprints, 
  Clock, 
  Waves, 
  Sparkles, 
  MessageSquareHeart, 
  CheckCircle2, 
  Compass,
  Sliders,
  Wind
} from 'lucide-react';
import { WalkCourse, Playlist, Track, WalkSessionState } from '../types';
import { ambientAudio } from '../services/audioSynthesizer';
import { savePlaylist } from '../services/storage';
import { WalkMapView } from './WalkMapView';

interface PlayerScreenProps {
  course: WalkCourse;
  playlist: Playlist;
  onUpdatePlaylist: (updated: Playlist) => void;
  onNavigateMood: () => void;
}

export const PlayerScreen: React.FC<PlayerScreenProps> = ({
  course,
  playlist,
  onUpdatePlaylist,
  onNavigateMood
}) => {
  // 플레이어 및 산책 세션 상태
  const [session, setSession] = useState<WalkSessionState>({
    isActive: true,
    isPlaying: true,
    currentTrackIndex: 0,
    progressSeconds: 35,
    elapsedWalkSeconds: 120,
    stepCount: 160,
    ambientVolume: 60,
    musicVolume: 80,
    selectedAmbientSound: playlist.ambientSoundType || 'ocean_wave',
  });

  const [activeTab, setActiveTab] = useState<'player' | 'course' | 'ambient'>('player');
  const [isSaved, setIsSaved] = useState<boolean>(!!playlist.isFavorite);
  const [showSaveToast, setShowSaveToast] = useState(false);
  const [memoInput, setMemoInput] = useState(playlist.userNote || '');
  const [isEditingMemo, setIsEditingMemo] = useState(false);

  const currentTrack: Track = playlist.tracks[session.currentTrackIndex] || playlist.tracks[0];

  // 앰비언트 사운드 재생 초기화 및 제어
  useEffect(() => {
    if (session.isPlaying) {
      ambientAudio.startAmbient(session.selectedAmbientSound);
      ambientAudio.setVolume(session.ambientVolume);
    } else {
      ambientAudio.stopAmbient();
    }

    return () => {
      // unmount 시는 유지하거나 필요 시 제어
    };
  }, [session.isPlaying, session.selectedAmbientSound]);

  // 실시간 재생 진행 및 발걸음 시뮬레이션 타이머
  useEffect(() => {
    let interval: number;
    if (session.isPlaying) {
      interval = window.setInterval(() => {
        setSession(prev => {
          const nextProgress = prev.progressSeconds + 1;
          const trackDuration = currentTrack ? currentTrack.durationSeconds : 200;

          // 곡 끝나면 다음 곡으로 자동 이동
          if (nextProgress >= trackDuration) {
            const nextIndex = (prev.currentTrackIndex + 1) % playlist.tracks.length;
            return {
              ...prev,
              currentTrackIndex: nextIndex,
              progressSeconds: 0,
              elapsedWalkSeconds: prev.elapsedWalkSeconds + 1,
              stepCount: prev.stepCount + 1,
            };
          }

          return {
            ...prev,
            progressSeconds: nextProgress,
            elapsedWalkSeconds: prev.elapsedWalkSeconds + 1,
            stepCount: prev.stepCount + (Math.random() > 0.3 ? 1 : 0),
          };
        });
      }, 1000);
    }
    return () => window.clearInterval(interval);
  }, [session.isPlaying, currentTrack, playlist.tracks.length]);

  // 재생/일시정지 토글
  const togglePlay = () => {
    setSession(prev => {
      const next = !prev.isPlaying;
      if (next) {
        ambientAudio.startAmbient(prev.selectedAmbientSound);
      } else {
        ambientAudio.stopAmbient();
      }
      return { ...prev, isPlaying: next };
    });
  };

  // 이전 곡
  const handlePrev = () => {
    setSession(prev => ({
      ...prev,
      currentTrackIndex: prev.currentTrackIndex === 0 ? playlist.tracks.length - 1 : prev.currentTrackIndex - 1,
      progressSeconds: 0,
    }));
  };

  // 다음 곡
  const handleNext = () => {
    setSession(prev => ({
      ...prev,
      currentTrackIndex: (prev.currentTrackIndex + 1) % playlist.tracks.length,
      progressSeconds: 0,
    }));
  };

  // 트랙 직접 선택
  const handleSelectTrack = (index: number) => {
    setSession(prev => ({
      ...prev,
      currentTrackIndex: index,
      progressSeconds: 0,
      isPlaying: true,
    }));
  };

  // 파도/앰비언스 볼륨 조절
  const handleAmbientVolumeChange = (val: number) => {
    setSession(prev => ({ ...prev, ambientVolume: val }));
    ambientAudio.setVolume(val);
  };

  // 보관함 저장 핸들러 (PRD 연동 & Firebase TODO)
  const handleSaveToArchive = async () => {
    const updated: Playlist = {
      ...playlist,
      isFavorite: !isSaved,
      userNote: memoInput,
    };
    setIsSaved(!isSaved);
    onUpdatePlaylist(updated);

    // ========================================================================
    // 💡 TODO: [Firebase Firestore 연동 위치]
    // 1. const user = auth.currentUser;
    // 2. if (user) {
    //      await setDoc(doc(firestore, 'users', user.uid, 'playlists', playlist.id), updated);
    //    }
    // ========================================================================
    await savePlaylist(updated);

    setShowSaveToast(true);
    setTimeout(() => setShowSaveToast(false), 3000);
  };

  // 시간 포맷 (초 -> mm:ss)
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="space-y-6 pb-28 max-w-2xl mx-auto animate-in fade-in duration-500">
      {/* 1. 산책 코스 상단 요약 배너 */}
      <section className="relative overflow-hidden rounded-3xl bg-slate-900 border border-slate-800 p-5 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-teal-950 text-teal-300 border border-teal-800/60 flex items-center gap-1">
              <Waves className="w-3 h-3 animate-pulse" />
              {playlist.moodLabel} 산책 중
            </span>
            <span className="text-xs text-slate-400">{course.region}</span>
          </div>

          <button
            onClick={handleSaveToArchive}
            className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-semibold border transition-all ${
              isSaved
                ? 'bg-teal-950 border-teal-500 text-teal-300'
                : 'bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            {isSaved ? (
              <>
                <BookmarkCheck className="w-3.5 h-3.5 text-teal-400" />
                <span>보관됨</span>
              </>
            ) : (
              <>
                <Bookmark className="w-3.5 h-3.5" />
                <span>보관함 담기</span>
              </>
            )}
          </button>
        </div>

        <div>
          <h1 className="text-lg sm:text-xl font-bold text-white tracking-tight">
            {course.title}
          </h1>
          <p className="text-xs text-slate-400 mt-1 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
            <span>{course.locationDetail}</span>
          </p>
        </div>

        {/* 실시간 산책 보폭 & 시간 대시보드 */}
        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800/80 text-center">
          <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-800/50">
            <span className="text-[10px] text-slate-500 block">진행 시간</span>
            <span className="text-xs sm:text-sm font-bold text-teal-300 flex items-center justify-center gap-1 mt-0.5">
              <Clock className="w-3 h-3" />
              {formatTime(session.elapsedWalkSeconds)}
            </span>
          </div>

          <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-800/50">
            <span className="text-[10px] text-slate-500 block">걸음 수 (스텝)</span>
            <span className="text-xs sm:text-sm font-bold text-cyan-300 flex items-center justify-center gap-1 mt-0.5">
              <Footprints className="w-3 h-3" />
              {session.stepCount.toLocaleString()} 보
            </span>
          </div>

          <div className="bg-slate-950/60 p-2 rounded-xl border border-slate-800/50">
            <span className="text-[10px] text-slate-500 block">권장 보폭</span>
            <span className="text-xs sm:text-sm font-bold text-indigo-300 block mt-0.5">
              {currentTrack.bpm} BPM
            </span>
          </div>
        </div>
      </section>

      {/* 저장 완료 알림 토스트 */}
      {showSaveToast && (
        <div className="p-3 rounded-2xl bg-teal-950/90 border border-teal-500 text-teal-200 text-xs flex items-center gap-2 animate-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-teal-400" />
          <span>플레이리스트가 '저장된 플레이 리스트' 보관함에 기록되었습니다.</span>
        </div>
      )}

      {/* 서브 탭 전환 (노래 플레이어 / 산책 코스 힐링 포인트 / 자연 앰비언스 믹서) */}
      <div className="flex rounded-2xl bg-slate-900/90 p-1 border border-slate-800">
        {[
          { id: 'player' as const, label: '사운드트랙 플레이어' },
          { id: 'course' as const, label: '3단계 치유 코스' },
          { id: 'ambient' as const, label: '밤바다 파도 믹서' },
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === tab.id
                ? 'bg-teal-950 text-teal-300 shadow border border-teal-800/60'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: 사운드트랙 플레이어 본체 */}
      {activeTab === 'player' && (
        <section className="space-y-4">
          {/* 메인 트랙 카드 */}
          <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border border-slate-800 p-6 space-y-5 shadow-2xl relative overflow-hidden">
            {/* 배경 파도 이펙트 */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-teal-500/5 rounded-full blur-3xl pointer-events-none" />

            {/* 상단 앨범 커버 & 무드 비주얼라이저 */}
            <div className="flex flex-col sm:flex-row items-center gap-5">
              <div className={`w-28 h-28 sm:w-32 sm:h-32 rounded-2xl ${currentTrack.coverColor} flex flex-col items-center justify-center p-3 text-center shadow-lg border border-slate-700/50 shrink-0 relative group`}>
                <Waves className={`w-8 h-8 text-teal-300 ${session.isPlaying ? 'animate-pulse' : ''}`} />
                <span className="text-[10px] font-bold text-slate-300 mt-2 px-2 py-0.5 rounded bg-slate-950/80">
                  {currentTrack.genre}
                </span>
                <span className="text-[9px] text-teal-400 mt-1">
                  {currentTrack.bpm} BPM Walk
                </span>
              </div>

              <div className="text-center sm:text-left space-y-1.5 flex-1">
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-teal-950/80 border border-teal-800/50 text-[11px] font-medium text-teal-300">
                  <Sparkles className="w-3 h-3 text-teal-400" />
                  <span>{currentTrack.moodTag}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight">
                  {currentTrack.title}
                </h2>
                <p className="text-sm text-slate-400 font-medium">
                  {currentTrack.artist}
                </p>
                <p className="text-xs text-slate-300/80 italic pt-1 line-clamp-2">
                  {currentTrack.lyricSnippet}
                </p>
              </div>
            </div>

            {/* 정서 해설 카드 */}
            <div className="p-3.5 rounded-2xl bg-slate-950/70 border border-slate-800/80">
              <p className="text-xs text-slate-300 leading-relaxed">
                💡 <span className="font-semibold text-teal-300">산책 큐레이션 노트:</span> {currentTrack.vibeDescription}
              </p>
            </div>

            {/* 인터랙티브 오디오 파형 (Sound Wave Bars) */}
            <div className="flex items-end justify-center gap-1 h-10 px-4 py-1 bg-slate-950/40 rounded-xl">
              {[40, 65, 85, 45, 95, 70, 30, 80, 60, 90, 50, 75, 40, 85, 60, 95, 50, 70, 35, 60].map((h, i) => (
                <div
                  key={i}
                  className={`w-1.5 rounded-full transition-all duration-300 ${
                    session.isPlaying ? 'bg-teal-400 animate-pulse' : 'bg-slate-700'
                  }`}
                  style={{
                    height: session.isPlaying ? `${Math.max(15, (h * ((i % 3) + 1)) % 100)}%` : '20%',
                    animationDelay: `${i * 70}ms`
                  }}
                />
              ))}
            </div>

            {/* 프로그레스 바 & 타임스탬프 */}
            <div className="space-y-1.5">
              <div 
                className="w-full bg-slate-800 h-2.5 rounded-full overflow-hidden cursor-pointer relative group"
                onClick={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const clickX = e.clientX - rect.left;
                  const newPercentage = Math.max(0, Math.min(1, clickX / rect.width));
                  const newProgress = Math.floor(currentTrack.durationSeconds * newPercentage);
                  setSession(prev => ({
                    ...prev,
                    progressSeconds: newProgress
                  }));
                }}
              >
                <div
                  className="bg-gradient-to-r from-teal-400 to-cyan-400 h-full rounded-full transition-all group-hover:opacity-90"
                  style={{
                    width: `${Math.min(100, (session.progressSeconds / currentTrack.durationSeconds) * 100)}%`
                  }}
                />
              </div>
              <div className="flex justify-between text-[11px] text-slate-400 font-mono px-1">
                <span>{formatTime(session.progressSeconds)}</span>
                <span>{currentTrack.duration}</span>
              </div>
            </div>

            {/* 재생 컨트롤러 */}
            <div className="flex items-center justify-center gap-5 sm:gap-8 pt-2">
              <button 
                type="button" 
                className="text-slate-500 hover:text-slate-300 transition-colors"
                title="셔플"
              >
                <Shuffle className="w-4 h-4" />
              </button>

              <button
                onClick={handlePrev}
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-full transition-colors active:scale-95"
                title="이전 곡"
              >
                <SkipBack className="w-6 h-6" />
              </button>

              <button
                onClick={togglePlay}
                className="w-14 h-14 rounded-full bg-gradient-to-tr from-teal-400 to-cyan-500 hover:from-teal-300 hover:to-cyan-400 text-slate-950 flex items-center justify-center shadow-lg shadow-teal-950/60 active:scale-95 transition-all"
                title={session.isPlaying ? '일시정지' : '재생'}
              >
                {session.isPlaying ? (
                  <Pause className="w-6 h-6 fill-current" />
                ) : (
                  <Play className="w-6 h-6 fill-current ml-1" />
                )}
              </button>

              <button
                onClick={handleNext}
                className="p-2 text-slate-300 hover:text-white hover:bg-slate-800 rounded-full transition-colors active:scale-95"
                title="다음 곡"
              >
                <SkipForward className="w-6 h-6" />
              </button>

              <button 
                type="button" 
                className="text-teal-400 hover:text-teal-300 transition-colors"
                title="반복 재생"
              >
                <Repeat className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 트랙 큐 목록 */}
          <div className="bg-slate-900/80 p-5 rounded-3xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <span>사운드트랙 플레이리스트</span>
                <span className="text-xs text-teal-400 font-normal">
                  ({playlist.tracks.length}곡)
                </span>
              </h3>
              <span className="text-[11px] text-slate-400">
                {course.distanceKm}km 코스 맞춤 큐레이션
              </span>
            </div>

            <div className="space-y-2">
              {playlist.tracks.map((trk, idx) => {
                const isCurrent = idx === session.currentTrackIndex;
                return (
                  <div
                    key={trk.id}
                    onClick={() => handleSelectTrack(idx)}
                    className={`p-3 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                      isCurrent
                        ? 'bg-teal-950/60 border-teal-500/80 text-white'
                        : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded-lg bg-slate-900 flex items-center justify-center text-xs font-bold text-teal-400">
                        {isCurrent && session.isPlaying ? (
                          <Waves className="w-4 h-4 animate-bounce" />
                        ) : (
                          `0${idx + 1}`
                        )}
                      </div>
                      <div>
                        <h4 className={`text-xs font-bold ${isCurrent ? 'text-teal-300' : 'text-slate-200'}`}>
                          {trk.title}
                        </h4>
                        <span className="text-[11px] text-slate-400">
                          {trk.artist} · {trk.bpm} BPM
                        </span>
                      </div>
                    </div>

                    <span className="text-xs font-mono text-slate-400">
                      {trk.duration}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* TAB 2: 3단계 치유 코스 가이드 & 실시간 지도 */}
      {activeTab === 'course' && (
        <section className="space-y-4">
          {/* 지도 뷰어 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between px-1">
              <span className="text-xs font-bold text-teal-400 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>산책 코스 실시간 지도</span>
              </span>
              <span className="text-[11px] text-slate-400">
                {course.distanceKm}km · {course.durationMin}분 코스
              </span>
            </div>

            <WalkMapView
              course={course}
              isPlaying={session.isPlaying}
              stepCount={session.stepCount}
              heightClassName="h-[300px] sm:h-[360px]"
              showControls={true}
            />
          </div>

          <div className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-4">
            <div>
              <span className="text-xs font-bold text-teal-400">
                {course.region} 야간 힐링 로드
              </span>
              <h3 className="text-base font-bold text-white mt-1">
                {course.title} 3단계 체크포인트
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                해당 지점을 통과할 때마다 가슴 속 무거운 감정을 하나씩 내려놓아 보세요.
              </p>
            </div>

            <div className="space-y-3 relative">
              {course.healingPoints.map((point) => (
                <div
                  key={point.pointNumber}
                  className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800 relative space-y-2 hover:border-teal-500/40 transition-colors"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-6 h-6 rounded-full bg-teal-500 text-slate-950 flex items-center justify-center text-xs font-extrabold">
                        {point.pointNumber}
                      </span>
                      <h4 className="text-sm font-bold text-white">
                        {point.title}
                      </h4>
                    </div>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-900 text-teal-300 border border-slate-800">
                      {point.vibe}
                    </span>
                  </div>

                  {point.locationName && (
                    <div className="text-[11px] text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-teal-400 shrink-0" />
                      <span>{point.locationName}</span>
                    </div>
                  )}

                  <p className="text-xs text-slate-300 leading-relaxed">
                    {point.description}
                  </p>

                  <div className="text-[11px] text-slate-400 flex items-center gap-1.5 pt-1 border-t border-slate-800/60">
                    <Footprints className="w-3.5 h-3.5 text-teal-400" />
                    <span>권장 걸음: {point.recommendedPace}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* TAB 3: 밤바다 파도 및 앰비언스 믹서 */}
      {activeTab === 'ambient' && (
        <section className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Waves className="w-4 h-4 text-teal-400" />
              실시간 자연 앰비언스 사운드 믹서
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              음악 뒤로 은은하게 깔리는 실제 밤바다 파도 소리와 밤바람을 원하는 비율로 조절하세요.
            </p>
          </div>

          {/* 파도 소리 볼륨 */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-200 flex items-center gap-2">
                <Waves className="w-3.5 h-3.5 text-teal-400" />
                <span>밤바다 파도 소리 (Ocean Waves)</span>
              </label>
              <span className="text-xs font-mono text-teal-400">{session.ambientVolume}%</span>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={session.ambientVolume}
              onChange={e => handleAmbientVolumeChange(parseInt(e.target.value))}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
            />
          </div>

          {/* 앰비언트 배경음 선택 */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-200">
              배경 자연음 선택
            </label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { id: 'ocean_wave' as const, label: '🌊 해운대 밤바다 파도', desc: '밀려왔다 부서지는 파도음' },
                { id: 'night_breeze' as const, label: '🌬️ 밤바람과 솔바람', desc: '시원한 밤공기 앰비언스' },
                { id: 'rain_walk' as const, label: '🌧️ 조용한 밤 빗소리', desc: '차분하게 젖어드는 감성' },
                { id: 'city_quiet' as const, label: '🌃 고요한 심야 도심', desc: '낮게 깔리는 백색소음' },
              ].map(sound => (
                <button
                  key={sound.id}
                  onClick={() => {
                    setSession(prev => ({ ...prev, selectedAmbientSound: sound.id }));
                    ambientAudio.startAmbient(sound.id);
                  }}
                  className={`p-3 rounded-xl text-left border transition-all ${
                    session.selectedAmbientSound === sound.id
                      ? 'bg-teal-950/80 border-teal-500 text-teal-200 shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs font-bold block">{sound.label}</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">{sound.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 하단 감정 메모 및 액션 */}
      <section className="bg-slate-900/70 p-4 rounded-2xl border border-slate-800 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs text-slate-300">
          <MessageSquareHeart className="w-4 h-4 text-rose-400 shrink-0" />
          <span className="line-clamp-1">
            {playlist.userNote ? `메모: "${playlist.userNote}"` : '오늘 밤 산책에서 느낀 감정을 기록해보세요.'}
          </span>
        </div>

        <button
          onClick={onNavigateMood}
          className="text-xs text-teal-400 hover:underline font-semibold shrink-0"
        >
          다른 코스 만들기
        </button>
      </section>
    </div>
  );
};
