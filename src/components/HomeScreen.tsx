/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Play, 
  MapPin, 
  Clock, 
  Footprints, 
  Sparkles, 
  HeartHandshake, 
  ChevronRight, 
  Waves, 
  Compass, 
  Headphones,
  Moon,
  Trees,
  UserCheck,
  Map as MapIcon
} from 'lucide-react';
import { UserProfile, WalkCourse, Playlist, MoodType } from '../types';
import { PRESET_WALK_COURSES, findOrGenerateCourseForProfile } from '../services/recommendationEngine';
import { formatKoreanTimeSlot, getKoreanTimeBadge } from '../services/koreanTimeService';
import { WalkMapView } from './WalkMapView';

interface HomeScreenProps {
  userProfile: UserProfile;
  onStartQuickWalk: (mood: MoodType) => void;
  onSelectCourse: (course: WalkCourse) => void;
  onNavigateMood: () => void;
  onNavigateProfile: () => void;
  onNavigateMap?: (course?: WalkCourse) => void;
  onSelectPlaylist: (playlist: Playlist) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  userProfile,
  onStartQuickWalk,
  onSelectCourse,
  onNavigateMood,
  onNavigateProfile,
  onNavigateMap
}) => {
  const [showMapPreview, setShowMapPreview] = useState(true);
  // 사용자 프로필(지역, 선호 풍경, 나이대)에 100% 맞춤화된 추천 코스 동적 계산
  const flagshipCourse = findOrGenerateCourseForProfile(userProfile, 'breakup_sadness');

  const sceneryLabels = {
    quiet_sea: '밤바다 & 파도 물결',
    river_trail: '강변 산책로 & 다리 야경',
    night_park: '도심 속 조용한 숲과 공원',
    cozy_alley: '한적한 동네 골목길'
  };

  const userRegionName = userProfile.region || '내 거주지역';
  const userNick = userProfile.nickname || '산책자';
  const userAge = userProfile.exactAge || 27;

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-500">
      {/* 1. 개인화된 웰컴 헤더 및 현재 상태 카드 (입력받은 정보 100% 반영) */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/70 border border-slate-800 p-5 sm:p-6 shadow-xl">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10">
          <div className="flex items-center justify-between gap-2 mb-3 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-teal-950/80 border border-teal-700/60 text-teal-300">
                <Moon className="w-3.5 h-3.5 text-teal-400" />
                <span>{formatKoreanTimeSlot(userProfile.preferredTime)} 산책 모드</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs bg-slate-800/80 border border-slate-700 text-slate-300">
                <MapPin className="w-3 h-3 text-teal-400" />
                <span className="font-semibold text-white">{userRegionName}</span>
                <span className="text-slate-500">·</span>
                <span>{userAge}세</span>
              </span>
            </div>
            <button
              onClick={onNavigateProfile}
              className="text-xs text-slate-400 hover:text-teal-300 flex items-center gap-1 transition-colors bg-white/5 px-2.5 py-1 rounded-lg border border-white/10"
            >
              <Compass className="w-3.5 h-3.5" />
              <span>프로필 수정</span>
            </button>
          </div>

          <div className="mb-2">
            <span className="text-xs font-semibold text-teal-400 inline-flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5" />
              <span>{userNick}님을 위한 맞춤 힐링 사운드스텝</span>
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight leading-snug">
            {userProfile.statusMessage ? (
              <>
                &ldquo;{userProfile.statusMessage}&rdquo; <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-200 to-blue-300">
                  {userRegionName} {sceneryLabels[userProfile.sceneryPreference || 'quiet_sea']}
                </span>
                에서 마음을 털어내 보세요.
              </>
            ) : (
              <>
                허전하고 복잡한 밤, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-200 to-blue-300">
                  {userRegionName} {sceneryLabels[userProfile.sceneryPreference || 'quiet_sea']}
                </span>
                을 걸어보세요.
              </>
            )}
          </h1>

          <p className="mt-2 text-sm text-slate-300 leading-relaxed max-w-xl">
            {userNick}님의 연령대({userAge}세)와 선호하시는 풍경({sceneryLabels[userProfile.sceneryPreference || 'quiet_sea']})에 맞춰
            가장 편안한 발걸음(BPM)과 힐링 사운드트랙을 준비했습니다.
          </p>

          {/* 원클릭 추천 시작 CTA */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              onClick={() => onStartQuickWalk('breakup_sadness')}
              className="flex items-center gap-2.5 px-5 py-3 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-slate-950 font-bold text-sm shadow-lg shadow-teal-950/60 active:scale-95 transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>{userRegionName.split(' ').slice(0, 2).join(' ')} {userAge}세 맞춤 코스 걷기</span>
            </button>

            <button
              onClick={onNavigateMood}
              className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-slate-800/90 hover:bg-slate-700/90 border border-slate-700 text-slate-200 text-sm font-medium transition-all"
            >
              <Sparkles className="w-4 h-4 text-teal-400" />
              <span>오늘의 다른 기분 고르기</span>
            </button>
          </div>
        </div>
      </section>

      {/* 2. 오늘의 감정 빠른 큐레이션 선택 바 */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartHandshake className="w-4 h-4 text-teal-400" />
            <h2 className="text-base font-bold text-white tracking-tight">
              오늘 밤, 어떤 마음으로 걷고 싶으신가요?
            </h2>
          </div>
          <button 
            onClick={onNavigateMood}
            className="text-xs text-teal-400 hover:underline flex items-center"
          >
            전체 보기 <ChevronRight className="w-3 h-3" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
          {[
            {
              mood: 'joyful_walk' as MoodType,
              title: '✨ 기분 좋은 설렘',
              subtitle: '행복과 미소 가득',
              desc: '경쾌한 팝 & 발걸음',
              color: 'hover:border-yellow-500/60 bg-slate-900/80',
            },
            {
              mood: 'energetic_vitality' as MoodType,
              title: '⚡ 활력 충전',
              subtitle: '파워 워킹 & 리프레시',
              desc: '신나는 신스 & 에너지',
              color: 'hover:border-orange-500/60 bg-slate-900/80',
            },
            {
              mood: 'romantic_sweet' as MoodType,
              title: '💖 달콤한 낭만',
              subtitle: '설레는 밤 & 멜로디',
              desc: '감미로운 R&B 사운드',
              color: 'hover:border-pink-500/60 bg-slate-900/80',
            },
            {
              mood: 'grateful_peace' as MoodType,
              title: '🌿 감사와 여유',
              subtitle: '평온한 하루의 마무리',
              desc: '포근한 어쿠스틱 쉼표',
              color: 'hover:border-emerald-500/60 bg-slate-900/80',
            },
            {
              mood: 'breakup_sadness' as MoodType,
              title: '💔 이별과 상처',
              subtitle: '눈물과 허전함 흘려보내기',
              desc: `${userRegionName.split(' ').slice(0, 2).join(' ')} 치유길`,
              color: 'hover:border-cyan-500/60 bg-slate-900/80',
            },
            {
              mood: 'lonely_empty' as MoodType,
              title: '🌌 쓸쓸함과 공허',
              subtitle: '조용한 나만의 시간',
              desc: '포근한 선율과 앰비언스',
              color: 'hover:border-indigo-500/60 bg-slate-900/80',
            },
            {
              mood: 'calm_comfort' as MoodType,
              title: '🕯️ 잔잔한 위로',
              subtitle: '마음 가라앉히기',
              desc: '어쿠스틱 & 네오클래식',
              color: 'hover:border-teal-500/60 bg-slate-900/80',
            },
            {
              mood: 'hopeful_step' as MoodType,
              title: '🌱 새로운 시작',
              subtitle: '내일로 나아가는 용기',
              desc: '희망찬 포크 사운드',
              color: 'hover:border-amber-500/60 bg-slate-900/80',
            },
          ].map(item => (
            <button
              key={item.mood}
              onClick={() => onStartQuickWalk(item.mood)}
              className={`p-3.5 rounded-2xl border border-slate-800 text-left transition-all hover:scale-[1.02] active:scale-95 flex flex-col justify-between ${item.color}`}
            >
              <div>
                <span className="text-sm font-semibold text-white block">
                  {item.title}
                </span>
                <span className="text-xs text-slate-400 mt-1 block">
                  {item.subtitle}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between text-[11px] text-teal-400/90 font-medium">
                <span>{item.desc}</span>
                <Play className="w-3 h-3 fill-current opacity-75" />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* 3. 대표 맞춤 추천 코스 상세 카드 */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Waves className="w-4 h-4 text-teal-400" />
            <h2 className="text-base font-bold text-white tracking-tight">
              {userNick}님 맞춤 추천 코스 & 사운드스텝
            </h2>
          </div>
          <div className="flex items-center gap-2">
            {onNavigateMap && (
              <button
                type="button"
                onClick={() => onNavigateMap(flagshipCourse)}
                className="text-xs text-teal-300 hover:text-teal-200 flex items-center gap-1 font-semibold transition-colors"
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>전체 지도 보기</span>
              </button>
            )}
            <span className="text-xs text-teal-300 font-semibold px-2 py-0.5 rounded bg-teal-950/80 border border-teal-800/60">
              {flagshipCourse.region}
            </span>
          </div>
        </div>

        <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 space-y-4 hover:border-slate-700 transition-colors shadow-lg">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                <span className="px-2 py-0.5 rounded text-[11px] font-medium bg-teal-950 text-teal-300 border border-teal-800/60">
                  {sceneryLabels[flagshipCourse.sceneryType] || '감성 치유'} 맞춤
                </span>
                <span className="text-xs text-slate-400">
                  추천 시간: {flagshipCourse.recommendedTime}
                </span>
              </div>
              <h3 className="text-lg font-bold text-white">
                {flagshipCourse.title}
              </h3>
            </div>

            <div className="flex items-center gap-3 text-xs text-slate-300 bg-slate-950/70 px-3 py-2 rounded-xl border border-slate-800 self-start sm:self-auto">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-teal-400" />
                {flagshipCourse.distanceKm} km
              </span>
              <span className="text-slate-600">|</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                약 {flagshipCourse.durationMin}분
              </span>
              <span className="text-slate-600">|</span>
              <span className="flex items-center gap-1">
                <Footprints className="w-3.5 h-3.5 text-indigo-400" />
                68~75 BPM
              </span>
            </div>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            {flagshipCourse.description}
          </p>

          {/* 🗺️ 코스 지도 뷰어 (실시간 경로 및 체크포인트) */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-400 flex items-center gap-1.5">
                <MapIcon className="w-3.5 h-3.5 text-teal-400" />
                <span>산책로 지도 & 경로</span>
              </span>
              <button
                type="button"
                onClick={() => setShowMapPreview(prev => !prev)}
                className="text-[11px] text-teal-400 hover:text-teal-300 transition-colors"
              >
                {showMapPreview ? '지도 접기' : '지도 펼치기'}
              </button>
            </div>

            {showMapPreview && (
              <WalkMapView
                course={flagshipCourse}
                heightClassName="h-[260px] sm:h-[300px]"
                showControls={false}
              />
            )}
          </div>

          {/* 3단계 힐링 포인트 미리보기 */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2 border-t border-slate-800/80">
            {flagshipCourse.healingPoints.map((point) => (
              <div
                key={point.pointNumber}
                className="bg-slate-950/60 p-3 rounded-xl border border-slate-800/60 space-y-1"
              >
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold text-teal-400">
                    Step 0{point.pointNumber}
                  </span>
                  <span className="text-[10px] text-slate-400 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                    {point.vibe}
                  </span>
                </div>
                <h4 className="text-xs font-semibold text-slate-100">
                  {point.title}
                </h4>
                <p className="text-[11px] text-slate-400 leading-normal line-clamp-2">
                  {point.description}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Headphones className="w-4 h-4 text-teal-400" />
              <span>{userAge}세 맞춤 사운드트랙 5곡 + 힐링 앰비언트 자동 믹싱</span>
            </div>

            <div className="flex items-center gap-2">
              {onNavigateMap && (
                <button
                  type="button"
                  onClick={() => onNavigateMap(flagshipCourse)}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition-all border border-slate-700"
                >
                  <MapIcon className="w-3.5 h-3.5 text-teal-400" />
                  <span>지도 크게보기</span>
                </button>
              )}
              <button
                onClick={() => onSelectCourse(flagshipCourse)}
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-teal-500 hover:bg-teal-400 text-slate-950 text-xs font-bold transition-all shadow-md active:scale-95"
              >
                <span>코스 시작 & 음악 듣기</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. 전국 주요 힐링 산책 코스 리스트 */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Compass className="w-4 h-4 text-teal-400" />
            <h2 className="text-base font-bold text-white tracking-tight">
              다른 지역 감성 산책 코스
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {PRESET_WALK_COURSES.map(course => (
            <div
              key={course.id}
              onClick={() => onSelectCourse(course)}
              className="p-4 rounded-2xl border border-slate-800 bg-slate-900/60 hover:bg-slate-900/90 hover:border-slate-700 cursor-pointer transition-all flex flex-col justify-between space-y-3 group"
            >
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[11px] font-medium text-teal-400">
                    {course.region}
                  </span>
                  <span className="text-[11px] text-slate-500">
                    {course.distanceKm}km · {course.durationMin}분
                  </span>
                </div>
                <h3 className="text-sm font-bold text-white group-hover:text-teal-300 transition-colors">
                  {course.title}
                </h3>
                <p className="text-xs text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-400 pt-2 border-t border-slate-800/60">
                <span className="text-[11px] text-slate-500">
                  {course.locationDetail.split('→')[0]} 출발
                </span>
                <span className="text-teal-400 group-hover:translate-x-1 transition-transform inline-flex items-center gap-1 font-medium text-[11px]">
                  둘러보기 <ChevronRight className="w-3 h-3" />
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

