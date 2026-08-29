/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  MapPin, 
  Navigation, 
  Footprints, 
  Clock, 
  Sparkles, 
  Play, 
  Compass, 
  Waves, 
  ChevronRight, 
  Layers,
  Trees,
  Sliders,
  CheckCircle2,
  Globe2
} from 'lucide-react';
import { WalkCourse, UserProfile, HealingPoint, MoodType } from '../types';
import { PRESET_WALK_COURSES, findOrGenerateCourseForProfile } from '../services/recommendationEngine';
import { KOREAN_GEO_DATABASE, buildRegionalWalkCourse } from '../services/koreanGeoService';
import { WalkMapView } from './WalkMapView';

interface WalkMapScreenProps {
  userProfile: UserProfile;
  currentCourse: WalkCourse;
  onSelectCourse: (course: WalkCourse) => void;
  onStartWalkWithCourse: (course: WalkCourse) => void;
  onNavigateProfile: () => void;
  isPlayingMusic?: boolean;
}

export const WalkMapScreen: React.FC<WalkMapScreenProps> = ({
  userProfile,
  currentCourse,
  onSelectCourse,
  onStartWalkWithCourse,
  onNavigateProfile,
  isPlayingMusic = false
}) => {
  const [activeCourse, setActiveCourse] = useState<WalkCourse>(currentCourse);
  const [selectedPointIndex, setSelectedPointIndex] = useState<number>(0);
  const [selectedRegionFilter, setSelectedRegionFilter] = useState<string>('all');

  // 상위에서 currentCourse가 변경되면 동기화
  useEffect(() => {
    setActiveCourse(currentCourse);
    setSelectedPointIndex(0);
  }, [currentCourse]);

  // 사용자 맞춤 대표 코스
  const userPersonalCourse = findOrGenerateCourseForProfile(userProfile, 'breakup_sadness');

  // 전국 시·도별 대표 힐링 코스 목록 구성
  const geoCourses: WalkCourse[] = React.useMemo(() => {
    const courses: WalkCourse[] = [userPersonalCourse];
    
    // 한국 지리 DB의 대표 지역들 코스화
    KOREAN_GEO_DATABASE.forEach(geo => {
      const course = buildRegionalWalkCourse(
        `${geo.city} ${geo.district}`,
        userProfile.preferredTime || 'chook_si',
        userProfile.exactAge || 27,
        userProfile.nickname || '산책자'
      );
      if (!courses.some(c => c.region === course.region)) {
        courses.push(course);
      }
    });

    return courses;
  }, [userProfile]);

  const regionFilterTabs = [
    { id: 'all', label: '전체 보기' },
    { id: 'my', label: `내 지역 (${userProfile.region ? userProfile.region.split(' ')[0] : '설정'})` },
    { id: 'seoul', label: '서울' },
    { id: 'busan', label: '부산' },
    { id: 'gyeonggi', label: '경기·인천' },
    { id: 'daejeon', label: '대전·충청' },
    { id: 'daegu', label: '대구·경북' },
    { id: 'gwangju', label: '광주·전라' },
    { id: 'jeju', label: '제주' },
    { id: 'gangwon', label: '강원' },
  ];

  const filteredCourses = geoCourses.filter(course => {
    if (selectedRegionFilter === 'all') return true;
    if (selectedRegionFilter === 'my') return course.region.includes(userProfile.region) || course.id === userPersonalCourse.id;
    if (selectedRegionFilter === 'seoul') return course.region.includes('서울');
    if (selectedRegionFilter === 'busan') return course.region.includes('부산');
    if (selectedRegionFilter === 'gyeonggi') return course.region.includes('경기') || course.region.includes('인천') || course.region.includes('수원') || course.region.includes('성남') || course.region.includes('고양');
    if (selectedRegionFilter === 'daejeon') return course.region.includes('대전') || course.region.includes('세종') || course.region.includes('충남') || course.region.includes('충북') || course.region.includes('천안');
    if (selectedRegionFilter === 'daegu') return course.region.includes('대구') || course.region.includes('경북') || course.region.includes('경남') || course.region.includes('포항') || course.region.includes('울산');
    if (selectedRegionFilter === 'gwangju') return course.region.includes('광주') || course.region.includes('전남') || course.region.includes('전북') || course.region.includes('전주') || course.region.includes('여수');
    if (selectedRegionFilter === 'jeju') return course.region.includes('제주') || course.region.includes('서귀포');
    if (selectedRegionFilter === 'gangwon') return course.region.includes('강원') || course.region.includes('강릉') || course.region.includes('춘천');
    return true;
  });

  const handleSelectCourse = (course: WalkCourse) => {
    setActiveCourse(course);
    setSelectedPointIndex(0);
    onSelectCourse(course);
  };

  const handlePointSelect = (point: HealingPoint, index: number) => {
    setSelectedPointIndex(index);
  };

  const sceneryBadges: Record<string, string> = {
    quiet_sea: '🌊 밤바다 코스',
    river_trail: '🌉 강변 산책로',
    night_park: '🌳 도심 공원',
    cozy_alley: '🏘️ 한적한 골목',
    forest_path: '🌲 숲길 산책'
  };

  return (
    <div className="space-y-6 pb-24 animate-in fade-in duration-500">
      {/* 1. 상단 타이틀 & 지역 안내 */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-gradient-to-r from-slate-900 via-slate-900 to-cyan-950/60 p-5 rounded-3xl border border-slate-800 shadow-xl">
        <div>
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-teal-950 border border-teal-800/80 text-teal-300">
              <Compass className="w-3.5 h-3.5 text-teal-400" />
              <span>전국 산책로 지리 좌표 뷰어</span>
            </span>
            <span className="text-xs text-slate-400">
              📍 현재 선택: <strong className="text-teal-300">{activeCourse.region}</strong>
            </span>
          </div>

          <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            지역별 실시간 감성 산책 지도
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            원하는 도시나 산책로를 선택하면 해당 지역의 실제 위경도 좌표와 3단계 힐링 포인트로 지도가 즉시 전환됩니다.
          </p>
        </div>

        <button
          onClick={onNavigateProfile}
          className="self-start sm:self-center px-3 py-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-xs text-slate-200 flex items-center gap-1.5 transition-colors"
        >
          <MapPin className="w-3.5 h-3.5 text-teal-400" />
          <span>내 거주지역 변경</span>
        </button>
      </section>

      {/* 2. 전국 권역 필터 탭 */}
      <section className="space-y-2.5">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
            <Globe2 className="w-3.5 h-3.5 text-teal-400" />
            <span>지역별 코스 탐색</span>
          </span>
          <span className="text-[11px] text-teal-400 font-semibold">
            {filteredCourses.length}개 코스
          </span>
        </div>

        {/* 권역 탭 */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {regionFilterTabs.map(tab => {
            const isActive = selectedRegionFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedRegionFilter(tab.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-teal-500 text-slate-950 font-bold shadow-md shadow-teal-500/20'
                    : 'bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* 코스 선택 가로 스크롤러 */}
        <div className="flex gap-2.5 overflow-x-auto pb-2 scrollbar-none snap-x">
          {filteredCourses.map((c) => {
            const isSelected = activeCourse.region === c.region || activeCourse.id === c.id;
            return (
              <button
                key={c.id}
                onClick={() => handleSelectCourse(c)}
                className={`snap-start px-4 py-2.5 rounded-2xl border text-left whitespace-nowrap transition-all shrink-0 flex flex-col gap-0.5 ${
                  isSelected
                    ? 'bg-teal-950/80 border-teal-500 text-white shadow-lg shadow-teal-950/40 scale-[1.02]'
                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] font-bold ${isSelected ? 'text-teal-300' : 'text-slate-400'}`}>
                    {c.region.split(' ').slice(0, 2).join(' ')}
                  </span>
                  <span className="text-[10px] text-slate-500">
                    {c.distanceKm}km
                  </span>
                </div>
                <span className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-300'}`}>
                  {c.title.length > 16 ? `${c.title.slice(0, 16)}...` : c.title}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. 메인 인터랙티브 지도 컴포넌트 */}
      <section className="space-y-3">
        <WalkMapView
          course={activeCourse}
          selectedPointIndex={selectedPointIndex}
          onSelectPoint={handlePointSelect}
          isPlaying={isPlayingMusic}
          heightClassName="h-[380px] sm:h-[450px]"
          showControls={true}
        />
      </section>

      {/* 4. 선택된 코스 상세 정보 & 시작 CTA */}
      <section className="bg-slate-900/90 rounded-3xl border border-slate-800 p-5 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1 flex-wrap">
              <span className="text-xs font-semibold px-2 py-0.5 rounded bg-teal-950 text-teal-300 border border-teal-800/60">
                {sceneryBadges[activeCourse.sceneryType] || '감성 산책'}
              </span>
              <span className="text-xs text-slate-400">
                추천 시간: {activeCourse.recommendedTime}
              </span>
              <span className="text-[11px] text-slate-500">
                좌표: {activeCourse.center.lat.toFixed(4)}°N, {activeCourse.center.lng.toFixed(4)}°E
              </span>
            </div>
            <h2 className="text-lg font-bold text-white">
              {activeCourse.title}
            </h2>
            <p className="text-xs text-slate-300 mt-1 leading-relaxed">
              {activeCourse.description}
            </p>
          </div>

          <button
            onClick={() => onStartWalkWithCourse(activeCourse)}
            className="flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-slate-950 font-bold text-sm shadow-lg shadow-teal-950/60 active:scale-95 transition-all self-start sm:self-auto shrink-0"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>이 코스로 산책 & 음악 시작</span>
          </button>
        </div>

        {/* 3단계 힐링 포인트 목록 카드 */}
        <div className="space-y-2.5 pt-3 border-t border-slate-800">
          <h3 className="text-xs font-bold text-slate-400 flex items-center gap-1.5">
            <Footprints className="w-3.5 h-3.5 text-teal-400" />
            <span>3단계 치유 체크포인트 안내</span>
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {activeCourse.healingPoints.map((point, idx) => {
              const isSelected = selectedPointIndex === idx;
              return (
                <div
                  key={point.pointNumber}
                  onClick={() => setSelectedPointIndex(idx)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                    isSelected
                      ? 'bg-teal-950/70 border-teal-500 shadow-md shadow-teal-950/50'
                      : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-extrabold ${
                        isSelected ? 'bg-teal-400 text-slate-950' : 'bg-slate-800 text-teal-300'
                      }`}>
                        {point.pointNumber}
                      </span>
                      <span className="text-[10px] text-teal-300/90 px-1.5 py-0.5 rounded bg-slate-900 border border-slate-800">
                        {point.vibe}
                      </span>
                    </div>

                    <h4 className={`text-xs font-bold ${isSelected ? 'text-white' : 'text-slate-200'}`}>
                      {point.title}
                    </h4>

                    {point.locationName && (
                      <p className="text-[10px] text-slate-400 mt-0.5 truncate">
                        📍 {point.locationName}
                      </p>
                    )}

                    <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed line-clamp-3">
                      {point.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-400 font-medium">
                    <span>{point.recommendedPace}</span>
                    {isSelected && (
                      <span className="text-teal-400 font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        선택됨
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
