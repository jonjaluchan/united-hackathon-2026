/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Save, 
  MapPin, 
  Clock, 
  Compass, 
  ShieldCheck, 
  CheckCircle2, 
  RotateCcw,
  Database,
  Sparkles
} from 'lucide-react';
import { UserProfile, TimeSlot, SceneryPreference } from '../types';
import { KOREAN_TIME_SLOTS, formatKoreanTimeSlot } from '../services/koreanTimeService';

interface ProfileScreenProps {
  initialProfile: UserProfile;
  onSaveProfile: (profile: UserProfile) => Promise<void>;
  onOpenOnboarding?: () => void;
}

export const ProfileScreen: React.FC<ProfileScreenProps> = ({
  initialProfile,
  onSaveProfile,
  onOpenOnboarding
}) => {
  const [profile, setProfile] = useState<UserProfile>(initialProfile);
  const [isSaving, setIsSaving] = useState(false);
  const [showSavedToast, setShowSavedToast] = useState(false);

  // initialProfile 변경 시 폼 상태 동기화
  useEffect(() => {
    setProfile(initialProfile);
  }, [initialProfile]);

  // 시/도 및 주요 구 예시 옵션
  const POPULAR_REGIONS = [
    '부산광역시 해운대구',
    '부산광역시 수영구',
    '부산광역시 남구',
    '서울특별시 마포구',
    '서울특별시 영등포구',
    '서울특별시 송파구',
    '제주특별자치도 서귀포시',
    '강원특별자치도 강릉시',
  ];

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    // ========================================================================
    // 💡 TODO: [Firebase Firestore 연동 위치]
    // 1. const user = auth.currentUser;
    // 2. if (user) {
    //      await setDoc(doc(firestore, 'users', user.uid), profile, { merge: true });
    //    }
    // 3. 아래 onSaveProfile()은 현재 LocalStorage에 저장합니다.
    // ========================================================================
    await onSaveProfile(profile);

    setIsSaving(false);
    setShowSavedToast(true);
    setTimeout(() => setShowSavedToast(false), 3000);
  };

  return (
    <div className="space-y-6 pb-24 max-w-2xl mx-auto animate-in fade-in duration-500">
      {/* 헤더 섹션 */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
        <div>
          <h1 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
            <span>프로필 및 산책 성향 설정</span>
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            거주 지역, 나이대, 선호 시간대를 기반으로 최적의 산책 코스와 사운드트랙을 추천합니다.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          {onOpenOnboarding && (
            <button
              type="button"
              onClick={onOpenOnboarding}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/5 border border-white/15 text-gray-300 text-xs hover:bg-white/10 transition-colors"
              title="최초 시작 프로필 입력 모달 다시 열기"
            >
              <Compass className="w-3.5 h-3.5 text-indigo-400" />
              <span>입력창 다시 보기</span>
            </button>
          )}
        </div>
      </div>

      {/* 성공 토스트 알림 */}
      {showSavedToast && (
        <div className="p-3.5 rounded-2xl bg-teal-950/90 border border-teal-500 text-teal-200 text-xs flex items-center gap-2.5 animate-in slide-in-from-top-2">
          <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
          <span>프로필 설정이 안전하게 저장되었습니다. (LocalStorage & Firestore 연동 준비 완료)</span>
        </div>
      )}

      {/* 설정 폼 */}
      <form onSubmit={handleSave} className="space-y-5">
        {/* 1. 닉네임 & 나이대 */}
        <div className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-teal-400" />
            기본 정보
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                닉네임
              </label>
              <input
                type="text"
                value={profile.nickname || ''}
                onChange={e => setProfile({ ...profile, nickname: e.target.value })}
                placeholder="닉네임을 입력하세요"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">
                나이 (만 나이, 1~100세)
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={profile.exactAge !== undefined ? profile.exactAge : ''}
                onChange={e => {
                  const val = e.target.value;
                  setProfile({ ...profile, exactAge: val === '' ? undefined : parseInt(val, 10) });
                }}
                placeholder="나이 입력 (1~100)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* 2. 거주 지역 설정 (PRD 필수 데이터) */}
        <div className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-400" />
              거주 지역 (산책 중심지)
            </h2>
            <span className="text-[11px] text-slate-400">PRD 저장 데이터</span>
          </div>

          <div>
            <input
              type="text"
              value={profile.region || ''}
              onChange={e => setProfile({ ...profile, region: e.target.value })}
              placeholder="예: 서울 마포구, 부산 해운대구 등"
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
              required
            />
          </div>

          <div>
            <span className="block text-xs text-slate-400 mb-2">빠른 지역 선택:</span>
            <div className="flex flex-wrap gap-1.5">
              {POPULAR_REGIONS.map(reg => (
                <button
                  type="button"
                  key={reg}
                  onClick={() => setProfile({ ...profile, region: reg })}
                  className={`px-2.5 py-1 rounded-lg text-xs border transition-colors ${
                    profile.region === reg
                      ? 'bg-teal-950 border-teal-500 text-teal-300 font-semibold'
                      : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {reg}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 3. 선호 산책 시간대 & 풍경 */}
        <div className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-4">
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            주요 산책 시간대 & 선호 풍경
          </h2>

          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-xs font-medium text-slate-300">
                주요 산책 시간대 (한국 전통 십이지시 표기)
              </label>
              <span className="text-[11px] text-cyan-400 font-medium">
                현재 선택: {formatKoreanTimeSlot(profile.preferredTime)}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {KOREAN_TIME_SLOTS.map(time => {
                const isSelected = profile.preferredTime === time.id || 
                  (profile.preferredTime === 'midnight' && time.id === 'chook_si') ||
                  (profile.preferredTime === 'late_night' && time.id === 'hae_si') ||
                  (profile.preferredTime === 'sunset' && time.id === 'yu_si') ||
                  (profile.preferredTime === 'dawn' && time.id === 'myo_si') ||
                  (profile.preferredTime === 'afternoon' && time.id === 'mi_shin_si');

                return (
                  <button
                    type="button"
                    key={time.id}
                    onClick={() => setProfile({ ...profile, preferredTime: time.id })}
                    className={`p-3 rounded-2xl text-left border transition-all ${
                      isSelected
                        ? 'bg-cyan-950/90 border-cyan-400 text-cyan-100 shadow-md ring-1 ring-cyan-500/50'
                        : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/60'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">{time.icon}</span>
                        <span className="text-xs font-bold text-white tracking-tight">{time.koreanName}</span>
                      </div>
                      <span className="text-[10px] font-mono text-cyan-300 bg-cyan-950/80 px-1.5 py-0.5 rounded-md border border-cyan-800/40">
                        {time.shortHours}
                      </span>
                    </div>
                    <div className="text-[11px] text-slate-300 font-medium mt-0.5">{time.hours}</div>
                    <div className="text-[10px] text-slate-500 mt-1 leading-snug">{time.summary}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">
              가장 치유받는 선호 풍경
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { id: 'quiet_sea' as SceneryPreference, label: '🌊 조용한 밤바다', desc: '파도 소리와 수평선' },
                { id: 'river_trail' as SceneryPreference, label: '🌉 강변 산책로', desc: '다리 야경과 강바람' },
                { id: 'night_park' as SceneryPreference, label: '🌳 밤의 도심 공원', desc: '가로등 아래 나무숲' },
                { id: 'cozy_alley' as SceneryPreference, label: '🏮 아늑한 골목길', desc: '조용한 동네 골목' },
                { id: 'forest_path' as SceneryPreference, label: '🌲 숲길 산책로', desc: '풀내음과 흙길' },
              ].map(scene => (
                <button
                  type="button"
                  key={scene.id}
                  onClick={() => setProfile({ ...profile, sceneryPreference: scene.id })}
                  className={`p-2.5 rounded-xl text-left border transition-all ${
                    profile.sceneryPreference === scene.id
                      ? 'bg-teal-950/80 border-teal-500 text-teal-200 shadow-sm'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-xs font-semibold block">{scene.label}</span>
                  <span className="text-[10px] text-slate-500 block mt-0.5">{scene.desc}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. 상태 메시지 */}
        <div className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-3">
          <label className="block text-xs font-bold text-white">
            나만의 산책 한 줄 다짐 / 마음 메모 (선택)
          </label>
          <input
            type="text"
            value={profile.statusMessage || ''}
            onChange={e => setProfile({ ...profile, statusMessage: e.target.value })}
            placeholder="오늘의 마음가짐이나 다짐을 자유롭게 적어보세요"
            className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
          />
        </div>

        {/* 저장 버튼 */}
        <button
          type="submit"
          disabled={isSaving}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-slate-950 font-bold text-sm shadow-lg shadow-teal-950/50 flex items-center justify-center gap-2 active:scale-98 transition-all disabled:opacity-50"
        >
          <Save className="w-4 h-4" />
          <span>{isSaving ? '저장 중...' : '프로필 저장하기'}</span>
        </button>
      </form>

      {/* 초보 개발자를 위한 Firebase 안내 카드 (PRD 제약조건 가이드) */}
      <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800/80 space-y-2">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-300">
          <Database className="w-3.5 h-3.5 text-teal-400" />
          <span>초보 팀을 위한 Firebase 연동 주석 안내</span>
        </div>
        <p className="text-[11px] text-slate-400 leading-relaxed">
          이 프로젝트는 초보 개발자도 손쉽게 파이어베이스를 연동할 수 있도록 
          <code className="text-teal-300 px-1 py-0.5 bg-slate-950 rounded mx-1">/src/services/storage.ts</code> 
          파일에 <span className="text-amber-300 font-mono">/* TODO: Firebase Firestore / Auth 연동 */</span> 주석과 단계별 가이드라인이 명시되어 있습니다. 
          현재는 브라우저 LocalStorage로 즉시 모든 상태가 자동 보존됩니다.
        </p>
      </div>
    </div>
  );
};
