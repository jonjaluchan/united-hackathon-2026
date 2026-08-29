/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// ==========================================
// 사운드 스텝 (Sound Step) - 공통 데이터 타입 정의
// 초보 개발자도 구조를 쉽게 파악할 수 있도록 상세 주석을 포함했습니다.
// ==========================================

/** 사용자의 나이대 구분 */
export type AgeGroup = '20s_early' | '20s_mid_late' | '30s_early' | '30s_late';

/** 한국 전통 십이지시(12간지) 기반 산책 시간대 구분 */
export type TimeSlot = 
  | 'chook_si'    // 축시 (丑時, 새벽 01:00 ~ 03:00 / 가장 깊은 새벽)
  | 'ja_si'       // 자시 (子時, 밤 23:00 ~ 새벽 01:00 / 자정)
  | 'hae_si'      // 해시 (亥時, 밤 21:00 ~ 23:00 / 늦은 밤)
  | 'sul_si'      // 술시 (戌時, 저녁 19:00 ~ 21:00 / 초저녁)
  | 'yu_si'       // 유시 (酉時, 오후 17:00 ~ 19:00 / 해질녘·노을)
  | 'in_si'       // 인시 (寅時, 새벽 03:00 ~ 05:00 / 동트기 전 새벽)
  | 'myo_si'      // 묘시 (卯時, 새벽 05:00 ~ 07:00 / 여명·일출)
  | 'jin_si'      // 진시 (辰時, 아침 07:00 ~ 09:00 / 아침 산책)
  | 'mi_shin_si'  // 미·신시 (未·申時, 낮 13:00 ~ 17:00 / 오후 산책)
  // 기존 레거시 호환용 alias
  | 'midnight' | 'late_night' | 'sunset' | 'dawn' | 'afternoon';

/** 그날의 핵심 감정 상태 (치유, 정리, 긍정, 활력, 설렘 등) */
export type MoodType = 
  // [정서 회복 & 위로]
  | 'breakup_sadness'  // 이별과 상처
  | 'lonely_empty'     // 쓸쓸함과 허전함
  | 'calm_comfort'     // 잔잔한 위로와 평온
  | 'deep_thinking'    // 생각 정리와 묵상
  | 'refresh_night'    // 답답한 밤공기 환기
  | 'hopeful_step'     // 새로운 시작과 회복
  // [기쁨 & 긍정 & 활력 테마 추가]
  | 'joyful_walk'      // 기분 좋은 설렘 & 행복
  | 'energetic_vitality' // 활력 충전 & 파워 산책
  | 'romantic_sweet'   // 달콤한 로맨틱 & 낭만
  | 'grateful_peace';  // 감사와 마음의 여유

/** 선호하는 산책 풍경 */
export type SceneryPreference = 'quiet_sea' | 'night_park' | 'river_trail' | 'cozy_alley' | 'forest_path';

/** 사용자 프로필 모델 */
export interface UserProfile {
  id: string;
  nickname: string;
  region: string;               // 거주 지역 (예: "부산 해운대구", "서울 마포구")
  ageGroup: AgeGroup;           // 나이대
  exactAge?: number;            // 상세 나이 (예: 27)
  preferredTime: TimeSlot;      // 주 산책 시간대
  sceneryPreference: SceneryPreference; // 선호 풍경
  statusMessage?: string;       // 한 줄 상태 메시지
  updatedAt: string;
}

/** 위경도 좌표 */
export interface Coordinates {
  lat: number;
  lng: number;
}

/** 산책 코스 내 힐링 포인트 (치유 지점) */
export interface HealingPoint {
  pointNumber: number;
  title: string;
  description: string;
  recommendedPace: string;      // 예: "천천히 호흡하며 걷기"
  vibe: string;
  locationName?: string;
  coordinates?: Coordinates;
}

/** 산책 코스 정보 모델 */
export interface WalkCourse {
  id: string;
  title: string;
  region: string;
  locationDetail: string;       // 예: "해운대 해변로 ~ 미포 철길 입구 ~ 동백섬 등대"
  sceneryType: SceneryPreference;
  distanceKm: number;           // 총 거리 (km)
  durationMin: number;          // 소요 시간 (분)
  suitableMoods: MoodType[];
  description: string;
  healingPoints: HealingPoint[];
  themeColor: string;
  bgGradient: string;
  recommendedTime: string;      // 예: "밤 22:00 ~ 새벽 02:00"
  center?: Coordinates;
  zoom?: number;
  pathCoordinates?: Coordinates[];
}

/** 개별 음원 / 사운드트랙 트랙 모델 */
export interface Track {
  id: string;
  title: string;
  artist: string;
  duration: string;             // 예: "3:42"
  durationSeconds: number;
  genre: string;                // 예: "Indie Acoustic", "Lo-Fi Wave", "Atmospheric R&B"
  bpm: number;                  // 걷기 보폭 맞춤 BPM (예: 72 BPM)
  moodTag: string;
  lyricSnippet: string;         // 마음에 닿는 가사/시 구절
  vibeDescription: string;      // 곡이 주는 정서적 감상
  coverColor: string;
}

/** 생성 및 저장되는 플레이리스트 모델 */
export interface Playlist {
  id: string;
  title: string;
  theme: string;
  description: string;
  mood: MoodType;
  moodLabel: string;
  timeSlot: TimeSlot;
  region: string;
  courseId: string;
  courseTitle: string;
  tracks: Track[];
  createdAt: string;
  isFavorite?: boolean;
  userNote?: string;            // 사용자 감정 메모/일기
  ambientSoundType: 'ocean_wave' | 'night_breeze' | 'rain_walk' | 'city_quiet';
}

/** 실시간 산책 & 플레이어 상태 */
export interface WalkSessionState {
  isActive: boolean;
  isPlaying: boolean;
  currentTrackIndex: number;
  progressSeconds: number;
  elapsedWalkSeconds: number;
  stepCount: number;
  ambientVolume: number;         // 자연 파도/바람 앰비언스 볼륨 (0~100)
  musicVolume: number;           // 음악 볼륨 (0~100)
  selectedAmbientSound: 'ocean_wave' | 'night_breeze' | 'rain_walk' | 'city_quiet';
}
