/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TimeSlot } from '../types';

/** 한국 전통 십이지시 시간대 메타데이터 인터페이스 */
export interface KoreanTimeInfo {
  id: TimeSlot;
  koreanName: string;        // 예: '축시 (丑時)'
  hanja: string;             // 예: '丑時'
  hours: string;             // 예: '새벽 01:00 ~ 03:00'
  shortHours: string;        // 예: '01:00~03:00'
  fullDisplay: string;       // 예: '축시 (丑時 · 새벽 1시~3시)'
  summary: string;           // 예: '가장 고요하고 깊은 침묵의 새벽'
  icon: string;              // 예: '🌙'
  recommendedWalkVibe: string; // 예: '혼자만의 깊은 사색과 상처 치유'
}

/**
 * 🇰🇷 한국 전통 12간지(십이지시) 기준 산책 시간대 정의 마스터 데이터
 * (축시: 새벽 1~3시, 자시: 밤 11시~새벽 1시, 해시: 밤 9~11시 등)
 */
export const KOREAN_TIME_SLOTS: KoreanTimeInfo[] = [
  {
    id: 'chook_si',
    koreanName: '축시 (丑時)',
    hanja: '丑時',
    hours: '새벽 01:00 ~ 03:00',
    shortHours: '01:00~03:00',
    fullDisplay: '축시 (丑時 · 새벽 1시~3시)',
    summary: '가장 고요하고 깊은 심야의 침묵',
    icon: '🌙',
    recommendedWalkVibe: '어두운 밤바다나 강변에서 오롯이 혼자만의 호흡에 집중하는 치유 산책'
  },
  {
    id: 'ja_si',
    koreanName: '자시 (子時)',
    hanja: '子時',
    hours: '밤 23:00 ~ 새벽 01:00',
    shortHours: '23:00~01:00',
    fullDisplay: '자시 (子時 · 밤 11시~새벽 1시)',
    summary: '어제와 오늘이 교차하는 자정의 시간',
    icon: '🌌',
    recommendedWalkVibe: '하루 동안 쌓인 생각과 감정을 담담히 정리하고 비워내는 걸음'
  },
  {
    id: 'hae_si',
    koreanName: '해시 (亥時)',
    hanja: '亥時',
    hours: '밤 21:00 ~ 23:00',
    shortHours: '21:00~23:00',
    fullDisplay: '해시 (亥時 · 밤 9시~11시)',
    summary: '도심 불빛이 은은하게 잦아드는 늦은 밤',
    icon: '✨',
    recommendedWalkVibe: '달빛과 가로등 불빛 아래 은은한 음악을 들으며 긴장을 푸는 산책'
  },
  {
    id: 'sul_si',
    koreanName: '술시 (戌時)',
    hanja: '戌時',
    hours: '저녁 19:00 ~ 21:00',
    shortHours: '19:00~21:00',
    fullDisplay: '술시 (戌時 · 저녁 7시~9시)',
    summary: '퇴근길 어스름이 내리는 초저녁',
    icon: '🌆',
    recommendedWalkVibe: '답답한 실내를 벗어나 시원한 밤공기로 마음을 환기하는 가벼운 걸음'
  },
  {
    id: 'yu_si',
    koreanName: '유시 (酉時)',
    hanja: '酉時',
    hours: '오후 17:00 ~ 19:00',
    shortHours: '17:00~19:00',
    fullDisplay: '유시 (酉時 · 해질녘 5시~7시)',
    summary: '붉은 노을과 황혼이 물드는 석양',
    icon: '🌅',
    recommendedWalkVibe: '바다나 강변에 번지는 붉은 노을을 바라보며 감성을 충전하는 낭만 산책'
  },
  {
    id: 'in_si',
    koreanName: '인시 (寅時)',
    hanja: '寅時',
    hours: '새벽 03:00 ~ 05:00',
    shortHours: '03:00~05:00',
    fullDisplay: '인시 (寅時 · 새벽 3시~5시)',
    summary: '어둠이 물러가고 푸른빛이 번지는 새벽',
    icon: '🕯️',
    recommendedWalkVibe: '세상이 잠든 고요 속에서 새로운 다짐과 평온을 마주하는 산책'
  },
  {
    id: 'myo_si',
    koreanName: '묘시 (卯時)',
    hanja: '卯時',
    hours: '새벽 05:00 ~ 07:00',
    shortHours: '05:00~07:00',
    fullDisplay: '묘시 (卯時 · 아침 5시~7시)',
    summary: '첫 여명과 새날의 햇살이 밝아오는 시간',
    icon: '⛅',
    recommendedWalkVibe: '맑고 차가운 아침 공기를 들이마시며 긍정적인 에너지를 채우는 활력 산책'
  },
  {
    id: 'jin_si',
    koreanName: '진시 (辰時)',
    hanja: '辰時',
    hours: '아침 07:00 ~ 09:00',
    shortHours: '07:00~09:00',
    fullDisplay: '진시 (辰時 · 아침 7시~9시)',
    summary: '활기찬 태양과 함께 시작하는 아침',
    icon: '☀️',
    recommendedWalkVibe: '상쾌한 보폭으로 기운차게 하루의 시작을 여는 모닝 산책'
  },
  {
    id: 'mi_shin_si',
    koreanName: '미·신시 (未·申時)',
    hanja: '未·申時',
    hours: '오후 13:00 ~ 17:00',
    shortHours: '13:00~17:00',
    fullDisplay: '미·신시 (未·申時 · 낮 1시~5시)',
    summary: '따스한 햇살을 쬐는 여유로운 오후',
    icon: '🌿',
    recommendedWalkVibe: '공원 나무 그늘과 햇살 아래서 즐기는 여유롭고 편안한 힐링 산책'
  }
];

/**
 * TimeSlot 키를 받아 한국 십이지시 형식의 친절하고 명확한 표기 문자열로 변환
 */
export function formatKoreanTimeSlot(timeSlot?: TimeSlot | string): string {
  if (!timeSlot) return '축시 (丑時 · 새벽 1시~3시)';

  // 1. 직접 일치 검색
  const matched = KOREAN_TIME_SLOTS.find(item => item.id === timeSlot);
  if (matched) return matched.fullDisplay;

  // 2. 레거시 키 변환
  switch (timeSlot) {
    case 'midnight':
      return '축시 (丑時 · 새벽 1시~3시)';
    case 'late_night':
      return '해시 (亥時 · 밤 9시~11시)';
    case 'sunset':
      return '유시 (酉時 · 해질녘 5시~7시)';
    case 'dawn':
      return '묘시 (卯時 · 아침 5시~7시)';
    case 'afternoon':
      return '미·신시 (未·申時 · 낮 1시~5시)';
    default:
      return '축시 (丑時 · 새벽 1시~3시)';
  }
}

/**
 * 간략한 한국식 시간대 배지 라벨 반환 (예: '축시 丑時 01:00~03:00')
 */
export function getKoreanTimeBadge(timeSlot?: TimeSlot | string): string {
  if (!timeSlot) return '축시 丑時 (01:00~03:00)';

  const matched = KOREAN_TIME_SLOTS.find(item => item.id === timeSlot);
  if (matched) return `${matched.koreanName} · ${matched.shortHours}`;

  switch (timeSlot) {
    case 'midnight':
      return '축시 (丑時) · 01:00~03:00';
    case 'late_night':
      return '해시 (亥時) · 21:00~23:00';
    case 'sunset':
      return '유시 (酉時) · 17:00~19:00';
    case 'dawn':
      return '묘시 (卯時) · 05:00~07:00';
    case 'afternoon':
      return '미·신시 (未·申時) · 13:00~17:00';
    default:
      return '축시 (丑時) · 01:00~03:00';
  }
}

/**
 * 현재 시간(시/분)에 해당하는 한국 전통 십이지시 시간대 정보 반환
 */
export function getCurrentKoreanTimeSlot(): KoreanTimeInfo {
  const currentHour = new Date().getHours();

  if (currentHour >= 1 && currentHour < 3) {
    return KOREAN_TIME_SLOTS.find(s => s.id === 'chook_si')!;
  } else if (currentHour >= 3 && currentHour < 5) {
    return KOREAN_TIME_SLOTS.find(s => s.id === 'in_si')!;
  } else if (currentHour >= 5 && currentHour < 7) {
    return KOREAN_TIME_SLOTS.find(s => s.id === 'myo_si')!;
  } else if (currentHour >= 7 && currentHour < 9) {
    return KOREAN_TIME_SLOTS.find(s => s.id === 'jin_si')!;
  } else if (currentHour >= 13 && currentHour < 17) {
    return KOREAN_TIME_SLOTS.find(s => s.id === 'mi_shin_si')!;
  } else if (currentHour >= 17 && currentHour < 19) {
    return KOREAN_TIME_SLOTS.find(s => s.id === 'yu_si')!;
  } else if (currentHour >= 19 && currentHour < 21) {
    return KOREAN_TIME_SLOTS.find(s => s.id === 'sul_si')!;
  } else if (currentHour >= 21 && currentHour < 23) {
    return KOREAN_TIME_SLOTS.find(s => s.id === 'hae_si')!;
  } else {
    // 23:00 ~ 01:00 (자시)
    return KOREAN_TIME_SLOTS.find(s => s.id === 'ja_si')!;
  }
}
