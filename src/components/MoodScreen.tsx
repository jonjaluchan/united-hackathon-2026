/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Sparkles, 
  Waves, 
  Clock, 
  MapPin, 
  Footprints, 
  Heart, 
  ArrowRight,
  Headphones,
  Check
} from 'lucide-react';
import { UserProfile, MoodType, TimeSlot, WalkCourse, Playlist } from '../types';
import { generatePersonalizedRecommendation } from '../services/recommendationEngine';
import { saveRecentMood } from '../services/storage';
import { KOREAN_TIME_SLOTS, formatKoreanTimeSlot } from '../services/koreanTimeService';

interface MoodScreenProps {
  userProfile: UserProfile;
  initialMood?: MoodType;
  onRecommendationGenerated: (course: WalkCourse, playlist: Playlist) => void;
}

export const MoodScreen: React.FC<MoodScreenProps> = ({
  userProfile,
  initialMood = 'breakup_sadness',
  onRecommendationGenerated
}) => {
  const [selectedMood, setSelectedMood] = useState<MoodType>(initialMood);
  const [selectedTime, setSelectedTime] = useState<TimeSlot>(userProfile.preferredTime || 'midnight');
  const [customNote, setCustomNote] = useState('');
  const [emotionIntensity, setEmotionIntensity] = useState<number>(4); // 1~5
  const [isGenerating, setIsGenerating] = useState(false);

  const MOOD_OPTIONS: {
    type: MoodType;
    icon: string;
    title: string;
    subtitle: string;
    description: string;
    vibeColor: string;
    recommendedBpm: string;
  }[] = [
    {
      type: 'breakup_sadness',
      icon: '💔',
      title: '이별과 상처',
      subtitle: '연애의 아픔, 쓸쓸함, 눈물',
      description: '가슴 속 묵혀둔 눈물과 허전함을 밤바다 파도에 조용히 씻어내는 시간',
      vibeColor: 'border-cyan-500/70 bg-cyan-950/40 text-cyan-200',
      recommendedBpm: '68~72 BPM (느리고 깊은 보폭)'
    },
    {
      type: 'lonely_empty',
      icon: '🌌',
      title: '쓸쓸함과 허전함',
      subtitle: '텅 빈 마음, 서글픈 고독',
      description: '혼자 걷는 밤길에서 차분하게 온전한 나를 마주하는 따뜻한 선곡',
      vibeColor: 'border-indigo-500/70 bg-indigo-950/40 text-indigo-200',
      recommendedBpm: '70~75 BPM (담담한 걸음)'
    },
    {
      type: 'calm_comfort',
      icon: '🕯️',
      title: '잔잔한 위로',
      subtitle: '마음 가라앉히기, 포근한 휴식',
      description: '지친 하루의 긴장을 풀고 부드러운 멜로디로 마음을 다독이는 시간',
      vibeColor: 'border-teal-500/70 bg-teal-950/40 text-teal-200',
      recommendedBpm: '65~70 BPM (평온한 쉼)'
    },
    {
      type: 'deep_thinking',
      icon: '💭',
      title: '생각 정리와 묵상',
      subtitle: '복잡한 머릿속 비우기',
      description: '생각의 소음을 줄이고 오롯이 발걸음과 숨소리에 집중하는 코스',
      vibeColor: 'border-blue-500/70 bg-blue-950/40 text-blue-200',
      recommendedBpm: '74 BPM (규칙적인 리듬)'
    },
    {
      type: 'refresh_night',
      icon: '🌬️',
      title: '밤공기 환기',
      subtitle: '답답한 가슴 틔우기',
      description: '시원한 밤바람을 맞으며 무거운 기분을 털어내고 기분 전환하기',
      vibeColor: 'border-emerald-500/70 bg-emerald-950/40 text-emerald-200',
      recommendedBpm: '78~82 BPM (가벼운 산책)'
    },
    {
      type: 'hopeful_step',
      icon: '🌱',
      title: '새로운 시작',
      subtitle: '회복과 내일을 향한 용기',
      description: '아픔을 딛고 다시 밝은 내일로 나아가는 희망찬 발걸음',
      vibeColor: 'border-amber-500/70 bg-amber-950/40 text-amber-200',
      recommendedBpm: '80~85 BPM (활기찬 템포)'
    },
    {
      type: 'joyful_walk',
      icon: '✨',
      title: '기분 좋은 설렘',
      subtitle: '행복, 미소, 콧노래',
      description: '마음이 몽글몽글 기분 좋은 날, 산뜻하고 가벼운 발걸음으로 즐기는 산책',
      vibeColor: 'border-yellow-500/70 bg-yellow-950/40 text-yellow-200',
      recommendedBpm: '95~105 BPM (경쾌한 리듬)'
    },
    {
      type: 'energetic_vitality',
      icon: '⚡',
      title: '활력 & 에너지 충전',
      subtitle: '파워 워킹, 스트레스 해소',
      description: '심장 박동을 높이고 온몸에 긍정적인 에너지를 채우는 파워풀한 사운드',
      vibeColor: 'border-orange-500/70 bg-orange-950/40 text-orange-200',
      recommendedBpm: '110~120 BPM (신나는 템포)'
    },
    {
      type: 'romantic_sweet',
      icon: '💖',
      title: '달콤한 낭만',
      subtitle: '설렘 가득한 데이트 & 멜로디',
      description: '소중한 사람과 함께 걷거나 은은한 로맨틱 무드를 즐기는 감미로운 선곡',
      vibeColor: 'border-pink-500/70 bg-pink-950/40 text-pink-200',
      recommendedBpm: '85~90 BPM (스위트한 템포)'
    },
    {
      type: 'grateful_peace',
      icon: '🌿',
      title: '감사와 여유',
      subtitle: '평온한 만족, 마음에 쉼표',
      description: '오늘 하루의 소소한 행복에 감사하며 포근하게 숨을 고르는 힐링 산책',
      vibeColor: 'border-emerald-500/70 bg-emerald-950/40 text-emerald-200',
      recommendedBpm: '75~80 BPM (평온하고 따스한 걸음)'
    }
  ];

  const handleGenerate = () => {
    setIsGenerating(true);
    saveRecentMood(selectedMood);

    // 정서적 로딩 트랜지션 (큐레이션 엔진 실행)
    setTimeout(() => {
      const result = generatePersonalizedRecommendation(
        userProfile,
        selectedMood,
        selectedTime,
        customNote
      );
      setIsGenerating(false);
      onRecommendationGenerated(result.course, result.playlist);
    }, 1200);
  };

  // 선택된 감정에 따른 강도 텍스트 동적 계산
  const getIntensityLabel = (intensity: number, mood: MoodType) => {
    // 긍정 / 활력 계열
    if (mood === 'joyful_walk') {
      switch (intensity) {
        case 5: return '최고조의 행복과 벅찬 설렘 ✨';
        case 4: return '콧노래가 절로 나오는 아주 기분 좋은 상태';
        case 3: return '가볍고 산뜻한 발걸음';
        case 2: return '은은하게 미소 짓는 편안함';
        case 1: return '잔잔한 기분 전환';
        default: return '보통';
      }
    }
    if (mood === 'energetic_vitality') {
      switch (intensity) {
        case 5: return '폭발적인 파워 워킹 & 러닝 모드 ⚡';
        case 4: return '심장 박동을 높이는 열정적인 에너지';
        case 3: return '활기차고 템포 있는 걸음';
        case 2: return '가벼운 스트레칭과 리프레시';
        case 1: return '몸을 가볍게 푸는 산책';
        default: return '보통';
      }
    }
    if (mood === 'romantic_sweet') {
      switch (intensity) {
        case 5: return '가장 로맨틱하고 달콤한 무드 💖';
        case 4: return '설렘과 애정이 가득한 밤';
        case 3: return '기분 좋은 로맨스 멜로디';
        case 2: return '은은한 낭만 산책';
        case 1: return '소소한 편안함';
        default: return '보통';
      }
    }
    if (mood === 'grateful_peace' || mood === 'calm_comfort') {
      switch (intensity) {
        case 5: return '완전한 평온과 깊은 감사 🌿';
        case 4: return '마음이 따뜻하게 채워진 상태';
        case 3: return '차분한 숨고르기와 여유';
        case 2: return '잔잔한 편안함';
        case 1: return '가벼운 휴식';
        default: return '보통';
      }
    }
    if (mood === 'hopeful_step') {
      switch (intensity) {
        case 5: return '가장 굳건한 결심과 새로운 도약 🌱';
        case 4: return '밝은 미래를 향한 자신감';
        case 3: return '서서히 회복되는 희망';
        case 2: return '마음을 추스르는 단계';
        case 1: return '조심스러운 첫걸음';
        default: return '보통';
      }
    }

    // 치유 / 슬픔 / 성찰 계열 (이별, 고독, 생각 정리 등)
    switch (intensity) {
      case 5: return '가장 깊은 아픔 (차분한 파도 위로)';
      case 4: return '쓸쓸하고 허전함이 짙음';
      case 3: return '적당한 생각 비우기 필요';
      case 2: return '가벼운 감정 전환';
      case 1: return '상쾌하고 평온한 상태';
      default: return '보통';
    }
  };

  const isPositiveMood = ['joyful_walk', 'energetic_vitality', 'romantic_sweet', 'grateful_peace', 'hopeful_step'].includes(selectedMood);

  return (
    <div className="space-y-6 pb-24 max-w-2xl mx-auto animate-in fade-in duration-500">
      {/* 타이틀 헤더 */}
      <div className="border-b border-slate-800 pb-4">
        <div className="flex items-center gap-2 mb-1">
          <span className="text-xs font-semibold px-2 py-0.5 rounded bg-teal-950 border border-teal-800/80 text-teal-300">
            실시간 감정 맞춤 추천
          </span>
          <span className="text-xs text-slate-400">
            {userProfile.region || '부산 해운대구'} · {userProfile.exactAge || 27}세
          </span>
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">
          오늘 당신의 마음에 알맞은 <br className="sm:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-300 to-cyan-300">
            산책 코스와 사운드트랙
          </span>
          을 만듭니다
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          현재 느끼는 감정 상태를 선택해주시면, 풍경과 발걸음 속도(BPM)에 맞춘 플레이리스트를 큐레이션합니다.
        </p>
      </div>

      {/* 1. 감정 상태 선택 카드 리스트 */}
      <section className="space-y-3">
        <h2 className="text-sm font-bold text-white flex items-center justify-between">
          <span className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-rose-400" />
            1. 지금 가장 와닿는 감정은 무엇인가요?
          </span>
          <span className="text-[11px] font-normal text-slate-400">필수 선택</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {MOOD_OPTIONS.map(opt => {
            const isSelected = selectedMood === opt.type;
            return (
              <button
                key={opt.type}
                type="button"
                onClick={() => setSelectedMood(opt.type)}
                className={`p-4 rounded-2xl text-left border transition-all relative overflow-hidden flex flex-col justify-between group ${
                  isSelected
                    ? `${opt.vibeColor} shadow-lg ring-1 ring-teal-500/50 scale-[1.01]`
                    : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-xl">{opt.icon}</span>
                    {isSelected && (
                      <span className="w-5 h-5 rounded-full bg-teal-500 text-slate-950 flex items-center justify-center text-xs font-bold shadow">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>
                  <h3 className="text-sm font-bold text-white group-hover:text-teal-200 transition-colors">
                    {opt.title}
                  </h3>
                  <p className="text-[11px] text-teal-300/90 font-medium mt-0.5">
                    {opt.subtitle}
                  </p>
                  <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                    {opt.description}
                  </p>
                </div>

                <div className="mt-3 pt-2 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                  <span className="flex items-center gap-1">
                    <Footprints className="w-3 h-3 text-teal-400" />
                    {opt.recommendedBpm}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. 마음의 무게감 / 감정 강도 조절 슬라이더 */}
      <section className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-1">
          <label className="text-xs font-bold text-white flex items-center gap-2">
            <span>2. {isPositiveMood ? '감정의 고조 & 에너지 강도' : '감정의 깊이 & 마음의 무게감'}</span>
          </label>
          <span className="text-xs font-bold text-teal-400">
            {getIntensityLabel(emotionIntensity, selectedMood)}
          </span>
        </div>

        <input
          type="range"
          min="1"
          max="5"
          step="1"
          value={emotionIntensity}
          onChange={e => setEmotionIntensity(parseInt(e.target.value))}
          className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-teal-400"
        />

        <div className="flex justify-between text-[10px] text-slate-500">
          <span>{isPositiveMood ? '은은한 기분' : '가벼운 생각'}</span>
          <span>{isPositiveMood ? '최고조의 에너지 & 벅찬 감정' : '깊은 치유와 위로 필요'}</span>
        </div>
      </section>

      {/* 3. 산책 시간대 선택 (한국 전통 십이지시 표기) */}
      <section className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-xs font-bold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span>3. 언제 산책을 떠나시나요?</span>
            <span className="text-[10px] font-normal text-slate-400">(한국 전통 십이지시 표기)</span>
          </h2>
          <span className="text-[11px] text-teal-300 font-semibold bg-teal-950/80 px-2.5 py-0.5 rounded-full border border-teal-800/60">
            선택: {formatKoreanTimeSlot(selectedTime)}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {KOREAN_TIME_SLOTS.map(time => {
            const isSelected = selectedTime === time.id ||
              (selectedTime === 'midnight' && time.id === 'chook_si') ||
              (selectedTime === 'late_night' && time.id === 'hae_si') ||
              (selectedTime === 'sunset' && time.id === 'yu_si') ||
              (selectedTime === 'dawn' && time.id === 'myo_si') ||
              (selectedTime === 'afternoon' && time.id === 'mi_shin_si');

            return (
              <button
                key={time.id}
                type="button"
                onClick={() => setSelectedTime(time.id)}
                className={`p-3 rounded-2xl text-left border transition-all flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? 'bg-teal-950/90 border-teal-400 text-teal-100 shadow-md ring-1 ring-teal-500/50 scale-[1.01]'
                    : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:border-slate-700 hover:bg-slate-900/60'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-base">{time.icon}</span>
                    <span className="text-xs font-bold text-white tracking-tight">{time.koreanName}</span>
                  </div>
                  <span className="text-[10px] font-mono text-teal-300 bg-teal-950/80 px-1.5 py-0.5 rounded-md border border-teal-800/40">
                    {time.shortHours}
                  </span>
                </div>
                <div className="text-[11px] text-slate-300 leading-snug">
                  {time.hours}
                </div>
                <div className="text-[10px] text-slate-500 line-clamp-1">
                  {time.summary}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. 마음에 담아둔 한 줄 메모 (선택) */}
      <section className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-2">
        <label className="block text-xs font-bold text-white">
          4. 오늘 밤 마음에 맴도는 생각 한 줄 (선택 입력)
        </label>
        <input
          type="text"
          value={customNote}
          onChange={e => setCustomNote(e.target.value)}
          placeholder="예: 해운대 밤바다 파도 소리 들으며 너를 잊고 싶어..."
          className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-sm text-slate-100 placeholder-slate-600 focus:outline-none focus:border-teal-500 transition-colors"
        />
        <p className="text-[11px] text-slate-500">
          * 입력하신 메모는 생성되는 플레이리스트 소개글과 보관함에 함께 기록됩니다.
        </p>
      </section>

      {/* 5. 맞춤 생성 버튼 */}
      <div className="pt-2">
        <button
          type="button"
          disabled={isGenerating}
          onClick={handleGenerate}
          className="w-full py-4 rounded-2xl bg-gradient-to-r from-teal-500 via-cyan-500 to-blue-600 hover:from-teal-400 hover:to-blue-500 text-slate-950 font-extrabold text-base shadow-xl shadow-teal-950/60 flex items-center justify-center gap-2.5 active:scale-98 transition-all disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <Waves className="w-5 h-5 animate-spin text-slate-950" />
              <span>밤바다 풍경과 감정에 맞는 코스 조율 중...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5 text-slate-950" />
              <span>맞춤 산책 코스 & 사운드트랙 플레이리스트 생성</span>
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
