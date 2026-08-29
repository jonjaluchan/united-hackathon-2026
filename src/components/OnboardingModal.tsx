/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { UserProfile, TimeSlot, SceneryPreference } from '../types';
import { KOREAN_TIME_SLOTS } from '../services/koreanTimeService';
import { 
  MapPin, 
  Clock, 
  Trees, 
  ArrowRight, 
  Waves,
  Compass,
  X,
  Sparkles
} from 'lucide-react';

interface OnboardingModalProps {
  initialProfile?: UserProfile;
  onComplete: (profile: UserProfile) => void;
  onClose?: () => void;
}

const POPULAR_REGIONS = [
  '부산광역시 해운대구',
  '부산광역시 수영구',
  '부산광역시 남구',
  '서울특별시 마포구',
  '서울특별시 영등포구',
  '강원도 강릉시',
  '제주특별자치도 제주시',
];

export const OnboardingModal: React.FC<OnboardingModalProps> = ({
  initialProfile,
  onComplete,
  onClose,
}) => {
  // 사용자의 기존 저장 프로필이 있으면 가져오고, 없으면 빈 칸으로 시작
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    id: initialProfile?.id || `user_${Date.now()}`,
    nickname: initialProfile?.nickname || '',
    region: initialProfile?.region || '',
    ageGroup: initialProfile?.ageGroup,
    exactAge: initialProfile?.exactAge,
    preferredTime: initialProfile?.preferredTime,
    sceneryPreference: initialProfile?.sceneryPreference,
    statusMessage: initialProfile?.statusMessage || '',
    updatedAt: initialProfile?.updatedAt || new Date().toISOString(),
  });
  const [step, setStep] = useState<1 | 2>(1);

  // initialProfile prop이 변경될 때 상태 동기화
  useEffect(() => {
    if (initialProfile) {
      setProfile({
        id: initialProfile.id,
        nickname: initialProfile.nickname || '',
        region: initialProfile.region || '',
        ageGroup: initialProfile.ageGroup,
        exactAge: initialProfile.exactAge,
        preferredTime: initialProfile.preferredTime,
        sceneryPreference: initialProfile.sceneryPreference,
        statusMessage: initialProfile.statusMessage || '',
        updatedAt: initialProfile.updatedAt,
      });
    }
  }, [initialProfile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1) {
      setStep(2);
    } else {
      const fullProfile: UserProfile = {
        id: profile.id || `user_${Date.now()}`,
        nickname: profile.nickname?.trim() || '산책자',
        region: profile.region?.trim() || '내 동네',
        ageGroup: profile.ageGroup || (profile.exactAge && profile.exactAge >= 30 ? '30s_early' : '20s_mid_late'),
        exactAge: profile.exactAge || 25,
        preferredTime: profile.preferredTime || 'midnight',
        sceneryPreference: profile.sceneryPreference || 'quiet_sea',
        statusMessage: profile.statusMessage?.trim() || '',
        updatedAt: new Date().toISOString(),
      };
      onComplete(fullProfile);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="relative w-full max-w-lg bg-[#0c0c14] border border-white/15 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-indigo-950/50 text-[#E0E0E6] overflow-hidden">
        {/* 장식용 글로우 배경 */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* 상단 인디케이터 & 헤더 */}
        <div className="relative z-10 space-y-3 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-[0_0_12px_rgba(99,102,241,0.6)]">
                <Waves className="w-4 h-4 text-white" />
              </div>
              <span className="text-sm font-bold text-white tracking-tight">사운드 스텝 (Sound Step)</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400">
                <span className={`w-2 h-2 rounded-full ${step === 1 ? 'bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]' : 'bg-gray-700'}`} />
                <span className={`w-2 h-2 rounded-full ${step === 2 ? 'bg-indigo-400 shadow-[0_0_8px_rgba(99,102,241,0.8)]' : 'bg-gray-700'}`} />
                <span className="ml-1 text-gray-500">Step {step}/2</span>
              </div>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="p-1 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
                  aria-label="닫기"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
              {step === 1 ? (
                <>
                  반갑습니다! <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-200 to-sky-300">
                    산책 프로필
                  </span>
                  을 입력해주세요
                </>
              ) : (
                <>
                  어떤 분위기에서 <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-purple-200 to-sky-300">
                    걷고 싶으신가요?
                  </span>
                </>
              )}
            </h2>
            <p className="text-xs text-gray-400 mt-1 leading-relaxed">
              {step === 1 
                ? '입력하신 지역과 나이대에 맞추어 발걸음(BPM)과 힐링 사운드트랙을 맞춤 설계합니다.' 
                : '선호하는 시간대와 주변 풍경을 선택하시면 최적의 산책 코스를 조율해 드립니다.'}
            </p>
          </div>
        </div>

        {/* 폼 입력 영역 */}
        <form onSubmit={handleSubmit} className="relative z-10 space-y-4">
          {step === 1 ? (
            <div className="space-y-4">
              {/* 닉네임 & 나이 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    닉네임
                  </label>
                  <input
                    type="text"
                    value={profile.nickname || ''}
                    onChange={e => setProfile({ ...profile, nickname: e.target.value })}
                    placeholder="사용하실 닉네임을 입력하세요"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-colors"
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                    나이 (만 나이)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={profile.exactAge !== undefined ? profile.exactAge : ''}
                    onChange={e => {
                      const val = e.target.value;
                      const num = val === '' ? undefined : parseInt(val, 10);
                      setProfile({ ...profile, exactAge: num });
                    }}
                    placeholder="나이 입력 (1~100)"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-colors"
                    required
                  />
                </div>
              </div>

              {/* 거주 지역 */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-indigo-400" />
                    거주 지역 (산책 중심지)
                  </span>
                  <span className="text-[11px] text-gray-500 font-normal">시/구 단위 입력</span>
                </label>
                <input
                  type="text"
                  value={profile.region || ''}
                  onChange={e => setProfile({ ...profile, region: e.target.value })}
                  placeholder="예: 서울 마포구, 부산 해운대구 등"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-colors"
                  required
                />

                <div className="flex flex-wrap gap-1.5 mt-2">
                  {POPULAR_REGIONS.map(reg => (
                    <button
                      type="button"
                      key={reg}
                      onClick={() => setProfile({ ...profile, region: reg })}
                      className={`px-2 py-0.5 rounded-lg text-[11px] border transition-colors ${
                        profile.region === reg
                          ? 'bg-indigo-950 border-indigo-500 text-indigo-300 font-medium'
                          : 'bg-black/30 border-white/10 text-gray-400 hover:text-gray-200'
                      }`}
                    >
                      {reg.split(' ').slice(0, 2).join(' ')}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {/* 선호 시간대 (한국 전통 십이지시 표기) */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-purple-400" />
                    주요 산책 시간대 (한국 십이지시)
                  </span>
                  <span className="text-[11px] text-purple-300/80 font-normal">예: 축시(丑時) = 새벽 1~3시</span>
                </label>
                <div className="grid grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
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
                        className={`p-2 rounded-xl text-left border transition-all ${
                          isSelected
                            ? 'bg-indigo-950/90 border-indigo-500 text-indigo-200 shadow-[0_0_10px_rgba(99,102,241,0.3)] ring-1 ring-indigo-500'
                            : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                        }`}
                      >
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-sm">{time.icon}</span>
                          <span className="text-xs font-bold text-white tracking-tight">{time.koreanName}</span>
                        </div>
                        <div className="text-[11px] text-purple-300 font-mono">{time.hours}</div>
                        <div className="text-[10px] text-gray-400 truncate mt-0.5">{time.summary}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 선호 풍경 */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
                  <Trees className="w-3.5 h-3.5 text-teal-400" />
                  선호하는 주변 풍경
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: 'quiet_sea' as SceneryPreference, label: '고요한 밤바다 & 파도', icon: '🌊' },
                    { id: 'river_trail' as SceneryPreference, label: '강변 산책로 & 다리', icon: '🌉' },
                    { id: 'night_park' as SceneryPreference, label: '도심 속 조용한 공원', icon: '🌳' },
                    { id: 'cozy_alley' as SceneryPreference, label: '한적한 동네 골목길', icon: '🏘️' },
                  ].map(sc => (
                    <button
                      type="button"
                      key={sc.id}
                      onClick={() => setProfile({ ...profile, sceneryPreference: sc.id })}
                      className={`p-2.5 rounded-xl text-xs font-medium border transition-all text-left ${
                        profile.sceneryPreference === sc.id
                          ? 'bg-indigo-950/90 border-indigo-500 text-indigo-200 shadow-[0_0_10px_rgba(99,102,241,0.3)]'
                          : 'bg-white/5 border-white/10 text-gray-400 hover:border-white/20'
                      }`}
                    >
                      <div className="text-base mb-0.5">{sc.icon}</div>
                      <span>{sc.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* 상태 메시지 / 한 줄 다짐 */}
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1.5">
                  산책 상태 메시지 (선택)
                </label>
                <input
                  type="text"
                  value={profile.statusMessage || ''}
                  onChange={e => setProfile({ ...profile, statusMessage: e.target.value })}
                  placeholder="오늘의 다짐이나 생각을 자유롭게 남겨보세요"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/10 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition-colors"
                />
              </div>
            </div>
          )}

          {/* 하단 버튼 제어 */}
          <div className="pt-3 flex gap-2.5">
            {step === 2 && (
              <button
                type="button"
                onClick={() => setStep(1)}
                className="px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-gray-300 text-xs font-semibold hover:bg-white/10 transition-colors"
              >
                이전 단계
              </button>
            )}

            <button
              type="submit"
              className="flex-1 py-3.5 rounded-2xl bg-white text-black font-bold text-sm shadow-xl hover:bg-gray-100 active:scale-98 transition-all flex items-center justify-center gap-2"
            >
              {step === 1 ? (
                <>
                  <span>다음 단계로 이동</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              ) : (
                <>
                  <Compass className="w-4 h-4" />
                  <span>사운드 스텝 시작하기</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
