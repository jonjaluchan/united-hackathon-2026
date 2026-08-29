/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { WalkCourse, Track, Playlist, UserProfile, MoodType, TimeSlot, SceneryPreference } from '../types';
import { formatKoreanTimeSlot } from './koreanTimeService';
import { buildRegionalWalkCourse, matchKoreanGeoData } from './koreanGeoService';

// ============================================================================
// 🗺️ 산책 코스 데이터베이스 (Walk Courses DB)
// 2030 세대의 정서 회복과 야간 산책에 최적화된 코스 목록 & 위경도 좌표 데이터
// ============================================================================

export const PRESET_WALK_COURSES: WalkCourse[] = [
  {
    id: 'course_haeundae_night_ocean',
    title: '해운대 밤바다 쓸쓸함 달래기 길',
    region: '부산광역시 해운대구',
    locationDetail: '미포 옛 철길 입구 → 해운대 이벤트 광장 → 동백섬 누리마루 등대길',
    sceneryType: 'quiet_sea',
    distanceKm: 3.2,
    durationMin: 45,
    suitableMoods: ['breakup_sadness', 'lonely_empty', 'calm_comfort'],
    description: '어두운 수평선과 잔잔한 밤 파도 소리가 가슴 속 묵힌 허전함을 조용히 감싸 안아주는 밤바다 힐링 코스입니다.',
    themeColor: 'from-cyan-950 via-slate-900 to-indigo-950',
    bgGradient: 'bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900',
    recommendedTime: '자시·축시 (子·丑時 · 밤 23:00 ~ 새벽 03:00)',
    center: { lat: 35.1587, lng: 129.1604 },
    zoom: 14,
    pathCoordinates: [
      { lat: 35.1610, lng: 129.1722 }, // 미포 철길 입구
      { lat: 35.1598, lng: 129.1685 },
      { lat: 35.1587, lng: 129.1604 }, // 해운대 이벤트 광장 (중간)
      { lat: 35.1565, lng: 129.1555 },
      { lat: 35.1532, lng: 129.1524 }, // 동백섬 등대길
      { lat: 35.1520, lng: 129.1508 }, // 누리마루 전망대
    ],
    healingPoints: [
      {
        pointNumber: 1,
        title: '미포 끝자락 파도 관망대',
        locationName: '부산 해운대구 달맞이길62번길 47 (미포)',
        coordinates: { lat: 35.1610, lng: 129.1722 },
        description: '도심 불빛이 희미해지고 파도 소리가 가장 선명해지는 곳. 발걸음을 멈추고 심호흡해보세요.',
        recommendedPace: '느린 보폭 (60~70 BPM)',
        vibe: '고독 속 잔잔한 위로'
      },
      {
        pointNumber: 2,
        title: '백사장 중간 쉼터 벤치',
        locationName: '부산 해운대구 우동 해운대해변로 264',
        coordinates: { lat: 35.1587, lng: 129.1604 },
        description: '밤바람이 뺨을 스칠 때 이어폰 속 멜로디에 온전히 집중하며 걷는 구간입니다.',
        recommendedPace: '편안한 걸음 (75 BPM)',
        vibe: '마음 속 감정 비우기'
      },
      {
        pointNumber: 3,
        title: '동백섬 하얀 등대 야경길',
        locationName: '부산 해운대구 동백로 116 (누리마루)',
        coordinates: { lat: 35.1532, lng: 129.1524 },
        description: '멀리 광안대교 불빛과 밤바다가 어우러지며, 상처받은 마음에 덤덤한 위로를 건넵니다.',
        recommendedPace: '가벼운 정리 (80 BPM)',
        vibe: '스스로를 보듬는 새로운 다짐'
      }
    ]
  },
  {
    id: 'course_gwangalli_night_bridge',
    title: '광안리 고요한 밤 물결 코스',
    region: '부산광역시 수영구',
    locationDetail: '민락수변공원 끝길 → 광안리 백사장 중앙 → 삼익비치 해변산책로',
    sceneryType: 'quiet_sea',
    distanceKm: 2.8,
    durationMin: 40,
    suitableMoods: ['lonely_empty', 'deep_thinking', 'refresh_night'],
    description: '광안대교의 아련한 불빛을 마주보며 얽힌 생각들을 하나씩 풀어내는 야간 해변길입니다.',
    themeColor: 'from-indigo-950 via-slate-900 to-sky-950',
    bgGradient: 'bg-gradient-to-br from-indigo-950 via-slate-950 to-blue-950',
    recommendedTime: '해시·자시 (亥·子時 · 밤 21:30 ~ 24:00)',
    center: { lat: 35.1532, lng: 129.1189 },
    zoom: 14,
    pathCoordinates: [
      { lat: 35.1565, lng: 129.1298 }, // 민락수변공원
      { lat: 35.1548, lng: 129.1245 },
      { lat: 35.1532, lng: 129.1189 }, // 광안리 백사장 중앙
      { lat: 35.1488, lng: 129.1156 },
      { lat: 35.1448, lng: 129.1132 }, // 삼익비치 해변길
    ],
    healingPoints: [
      {
        pointNumber: 1,
        title: '수변 둑길 벤치',
        locationName: '부산 수영구 광안해변로 361 (민락수변공원)',
        coordinates: { lat: 35.1565, lng: 129.1298 },
        description: '일렁이는 바다 윤슬을 바라보며 마음에 쉼표를 찍는 지점.',
        recommendedPace: '여유로운 걷기',
        vibe: '아늑한 몽환'
      },
      {
        pointNumber: 2,
        title: '광안리 중앙 모래사장 산책로',
        locationName: '부산 수영구 광안해변로 219',
        coordinates: { lat: 35.1532, lng: 129.1189 },
        description: '신발 밑으로 모래가 살짝 닿는 고요한 밤의 낭만.',
        recommendedPace: '규칙적인 발걸음',
        vibe: '쓸쓸한 감정 환기'
      },
      {
        pointNumber: 3,
        title: '삼익비치 벚나무 해안길',
        locationName: '부산 수영구 광안해변로 100',
        coordinates: { lat: 35.1448, lng: 129.1132 },
        description: '인적 드문 바닷가 길을 따라 온전히 내 안의 목소리에 귀 기울이는 순간.',
        recommendedPace: '천천히 거닐기',
        vibe: '정서적 안정'
      }
    ]
  },
  {
    id: 'course_mapo_hangang_midnight',
    title: '망원 한강공원 밤바람 치유길',
    region: '서울특별시 마포구',
    locationDetail: '망원나들목 → 성산대교 야경 뷰포인트 → 망원초록길',
    sceneryType: 'river_trail',
    distanceKm: 3.5,
    durationMin: 50,
    suitableMoods: ['breakup_sadness', 'deep_thinking', 'refresh_night', 'hopeful_step'],
    description: '성산대교의 주황빛 조명과 넓은 한강 강바람이 답답하고 복잡한 머릿속을 시원하게 비워줍니다.',
    themeColor: 'from-slate-950 via-teal-950 to-slate-900',
    bgGradient: 'bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900',
    recommendedTime: '해시·자시 (亥·子時 · 밤 22:00 ~ 새벽 01:30)',
    center: { lat: 37.5539, lng: 126.8996 },
    zoom: 14,
    pathCoordinates: [
      { lat: 37.5539, lng: 126.8966 }, // 망원나들목
      { lat: 37.5525, lng: 126.9002 },
      { lat: 37.5516, lng: 126.9032 }, // 성산대교 하단
      { lat: 37.5542, lng: 126.9060 },
      { lat: 37.5571, lng: 126.9085 }, // 망원초록길
    ],
    healingPoints: [
      {
        pointNumber: 1,
        title: '망원나들목 굴다리 앞',
        locationName: '서울 마포구 망원동 450 (망원나들목)',
        coordinates: { lat: 37.5539, lng: 126.8966 },
        description: '도심의 소음에서 한강의 밤공기로 전환되는 지점.',
        recommendedPace: '심호흡하며 걷기',
        vibe: '일상과의 거리두기'
      },
      {
        pointNumber: 2,
        title: '성산대교 하단 강변 스탠드',
        locationName: '서울 마포구 망원동 한강공원 성산대교 북단',
        coordinates: { lat: 37.5516, lng: 126.9032 },
        description: '강물에 비친 조명을 가만히 바라보며 음악을 듣기 가장 좋은 명당.',
        recommendedPace: '잠시 멈춤 및 호흡',
        vibe: '감정의 정화'
      },
      {
        pointNumber: 3,
        title: '망원초록길 잔디밭 둘레길',
        locationName: '서울 마포구 망원동 망원초록길',
        coordinates: { lat: 37.5571, lng: 126.9085 },
        description: '풀내음과 시원한 바람이 전해주는 담담하고 편안한 발걸음.',
        recommendedPace: '경쾌한 템포 회복',
        vibe: '내일로 나아가는 힘'
      }
    ]
  },
  {
    id: 'course_jeju_seogwipo_dawn',
    title: '서귀포 칠십리 바닷길과 새연교',
    region: '제주특별자치도 서귀포시',
    locationDetail: '칠십리시공원 → 서귀포항 방파제 → 새연교 데크로드',
    sceneryType: 'quiet_sea',
    distanceKm: 2.6,
    durationMin: 38,
    suitableMoods: ['calm_comfort', 'hopeful_step', 'lonely_empty'],
    description: '남쪽 바다의 따뜻한 파도 소리와 밤안개가 마음의 상처를 부드럽게 어루만져 주는 코스입니다.',
    themeColor: 'from-blue-950 via-slate-900 to-emerald-950',
    bgGradient: 'bg-gradient-to-br from-blue-950 via-slate-900 to-emerald-950',
    recommendedTime: '인시·묘시 (寅·卯時 · 새벽 04:00 ~ 아침 07:30)',
    center: { lat: 33.2405, lng: 126.5645 },
    zoom: 14,
    pathCoordinates: [
      { lat: 33.2458, lng: 126.5592 }, // 칠십리시공원
      { lat: 33.2421, lng: 126.5615 },
      { lat: 33.2384, lng: 126.5641 }, // 새연교 데크로드 입구
      { lat: 33.2355, lng: 126.5658 }, // 새섬 둘레길
    ],
    healingPoints: [
      {
        pointNumber: 1,
        title: '칠십리 시비(詩碑) 산책로',
        locationName: '제주 서귀포시 서홍동 576-9',
        coordinates: { lat: 33.2458, lng: 126.5592 },
        description: '고요한 자연 속에서 한 편의 시처럼 마음을 가다듬는 길.',
        recommendedPace: '느린 산책',
        vibe: '감성 충전'
      },
      {
        pointNumber: 2,
        title: '새연교 돛단배 조명 테라스',
        locationName: '제주 서귀포시 서홍동 (새연교)',
        coordinates: { lat: 33.2384, lng: 126.5641 },
        description: '바다 한가운데 떠 있는 듯한 다리 위에서 밤하늘과 수평선을 조망.',
        recommendedPace: '여유로운 보폭',
        vibe: '넓은 시야와 위로'
      },
      {
        pointNumber: 3,
        title: '새섬 고요한 숲 데크길',
        locationName: '제주 서귀포시 서홍동 (새섬)',
        coordinates: { lat: 33.2355, lng: 126.5658 },
        description: '파도와 솔바람 소리가 귓가를 맴돌며 마음의 짐을 덜어주는 구간.',
        recommendedPace: '차분한 호흡',
        vibe: '완전한 치유'
      }
    ]
  },
  {
    id: 'course_songjeong_coastal_walk',
    title: '송정 구덕포 노을·밤바다 해변길',
    region: '부산광역시 해운대구',
    locationDetail: '송정해수욕장 죽도공원 → 구덕포 카페거리 해안데크',
    sceneryType: 'quiet_sea',
    distanceKm: 2.4,
    durationMin: 35,
    suitableMoods: ['breakup_sadness', 'calm_comfort', 'lonely_empty'],
    description: '서퍼들의 열기가 가라앉은 밤, 오롯이 혼자만의 파도 소리를 느낄 수 있는 한적한 포구 산책로입니다.',
    themeColor: 'from-slate-900 via-indigo-950 to-slate-900',
    bgGradient: 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900',
    recommendedTime: '술시·해시 (戌·亥時 · 저녁 19:30 ~ 밤 23:30)',
    center: { lat: 35.1785, lng: 129.2012 },
    zoom: 14,
    pathCoordinates: [
      { lat: 35.1788, lng: 129.2001 }, // 죽도공원
      { lat: 35.1755, lng: 129.1965 },
      { lat: 35.1725, lng: 129.1925 }, // 구덕포 갯바위
      { lat: 35.1702, lng: 129.1890 }, // 청사포 방향 데크
    ],
    healingPoints: [
      {
        pointNumber: 1,
        title: '죽도공원 정자',
        locationName: '부산 해운대구 송정동 712-2',
        coordinates: { lat: 35.1788, lng: 129.2001 },
        description: '소나무 사이로 부서지는 파도와 은은한 솔향.',
        recommendedPace: '천천히 음미하기',
        vibe: '소박한 평온'
      },
      {
        pointNumber: 2,
        title: '구덕포 갯바위 전망길',
        locationName: '부산 해운대구 송정광어골로 29',
        coordinates: { lat: 35.1725, lng: 129.1925 },
        description: '가장 바다와 가까운 곳에서 이별의 슬픔을 파도에 띄워 보내기.',
        recommendedPace: '70 BPM 차분한 보폭',
        vibe: '마음의 치유'
      },
      {
        pointNumber: 3,
        title: '송정 옛 철길 해안 연결로',
        locationName: '부산 해운대구 송정동 구덕포 해안길',
        coordinates: { lat: 35.1702, lng: 129.1890 },
        description: '철길 너머로 펼쳐진 밤바다 수평선을 보며 내일을 기약하는 길.',
        recommendedPace: '편안한 걸음',
        vibe: '새로운 다짐'
      }
    ]
  }
];

// ============================================================================
// 🎵 정서 맞춤 트랙 데이터베이스 (Soundtracks DB)
// 2030 이별/쓸쓸함/회복 산책에 최적화된 곡 큐레이션
// ============================================================================

export const MASTER_TRACK_POOL: Track[] = [
  // [이별 & 슬픔 테마]
  {
    id: 'trk_01_night_sea_wave',
    title: '밤바다에 두고 온 이름',
    artist: '새벽세시 (3AM Studio)',
    duration: '3:48',
    durationSeconds: 228,
    genre: 'Lo-Fi Indie Pop',
    bpm: 72,
    moodTag: '이별의 잔향',
    lyricSnippet: '“밀려왔다 부서지는 파도 끝에, 끝내 삼키지 못한 네 이름이 흩어져”',
    vibeDescription: '쓸쓸한 펜더 로즈 건반과 잔잔한 비트가 심야 해운대 밤바다의 정서와 완벽히 맞아떨어지는 곡',
    coverColor: 'bg-gradient-to-tr from-cyan-900 to-blue-950'
  },
  {
    id: 'trk_02_quiet_steps',
    title: '모래 위에 새긴 혼잣말',
    artist: '민우 (Minwoo)',
    duration: '4:12',
    durationSeconds: 252,
    genre: 'Acoustic Ballad',
    bpm: 68,
    moodTag: '허전한 마음',
    lyricSnippet: '“너 없는 밤길을 혼자 걷다 보면, 불어오는 바람조차 내게 말을 건네네”',
    vibeDescription: '담담한 어쿠스틱 기타와 부드러운 중저음 보컬이 지친 마음에 따스한 온기를 건넵니다.',
    coverColor: 'bg-gradient-to-tr from-slate-800 to-indigo-950'
  },
  {
    id: 'trk_03_midnight_fog',
    title: '동백섬의 하얀 밤안개',
    artist: '푸른달 (Blue Moon Ensemble)',
    duration: '3:35',
    durationSeconds: 215,
    genre: 'Atmospheric Ambient',
    bpm: 65,
    moodTag: '생각 비우기',
    lyricSnippet: '“멀어지는 등대 불빛처럼, 흐려져 가는 기억들을 가만히 지켜보자”',
    vibeDescription: '안개 낀 바다를 걷는 듯 몽환적이고 차분한 신스 사운드가 가슴속 찌꺼기를 정화합니다.',
    coverColor: 'bg-gradient-to-tr from-blue-950 to-slate-900'
  },
  {
    id: 'trk_04_cold_wind',
    title: '27살, 어떤 이별의 궤적',
    artist: '이현 & 노을빛',
    duration: '3:58',
    durationSeconds: 238,
    genre: 'K-Indie R&B',
    bpm: 76,
    moodTag: '청춘의 성장통',
    lyricSnippet: '“서툴렀던 우리의 계절을 지나, 이제는 혼자서도 씩씩하게 걸을 수 있기를”',
    vibeDescription: '20대 후반 청춘이 겪는 관계의 상실과 성숙을 덤덤하게 풀어낸 위로의 트랙',
    coverColor: 'bg-gradient-to-tr from-teal-950 to-slate-950'
  },
  {
    id: 'trk_05_ocean_whisper',
    title: '파도가 실어다 준 작은 안식',
    artist: '사운드스텝 프로젝트',
    duration: '4:20',
    durationSeconds: 260,
    genre: 'Neo-Classical Piano',
    bpm: 60,
    moodTag: '깊은 위로',
    lyricSnippet: '“울어도 괜찮아, 어두운 바다는 아무것도 묻지 않고 널 품어주니까”',
    vibeDescription: '부드러운 피아노 아르페지오와 실제 바다 파도 앰비언스가 어우러져 깊은 카타르시스를 선사합니다.',
    coverColor: 'bg-gradient-to-tr from-indigo-900 to-slate-900'
  },

  // [위로 & 생각 정리 테마]
  {
    id: 'trk_06_han_river_breeze',
    title: '달빛 아래 걷는 뚝섬',
    artist: '오후여섯시',
    duration: '3:22',
    durationSeconds: 202,
    genre: 'Chillhop Lo-Fi',
    bpm: 78,
    moodTag: '차분한 정리',
    lyricSnippet: '“복잡했던 서울의 밤도, 강물 흐르듯 그냥 흘려보내면 돼”',
    vibeDescription: '따뜻한 일렉트릭 피아노 코드와 느긋한 드럼이 머릿속 잡념을 씻어줍니다.',
    coverColor: 'bg-gradient-to-tr from-emerald-950 to-slate-900'
  },
  {
    id: 'trk_07_gwangalli_lights',
    title: '불빛 건너편 너에게',
    artist: '스튜디오 소라',
    duration: '3:50',
    durationSeconds: 230,
    genre: 'Dream Pop',
    bpm: 74,
    moodTag: '아련한 그리움',
    lyricSnippet: '“다리 너머 반짝이는 도시를 보며, 비로소 너를 웃으며 떠나보낸다”',
    vibeDescription: '반짝이는 벨 소리와 공간감 넘치는 리버브가 이별의 아픔을 아름다운 추억으로 승화합니다.',
    coverColor: 'bg-gradient-to-tr from-purple-950 to-slate-900'
  },
  {
    id: 'trk_08_new_morning',
    title: '새벽이 지나면 햇살이 와',
    artist: '강유진',
    duration: '3:45',
    durationSeconds: 225,
    genre: 'Acoustic Folk',
    bpm: 82,
    moodTag: '새로운 희망',
    lyricSnippet: '“가장 깊은 어둠이 지나고 나면, 언제나 눈부신 아침이 찾아오니까”',
    vibeDescription: '산책의 마지막 즈음, 다시 일어설 용기와 긍정적인 에너지를 채워주는 밝은 포크 곡',
    coverColor: 'bg-gradient-to-tr from-amber-950 to-slate-900'
  },

  // [긍정 & 활력 & 설렘 테마]
  {
    id: 'trk_09_sunny_stride',
    title: '가벼운 발걸음과 콧노래',
    artist: '선샤인 트리오 (Sunshine Trio)',
    duration: '3:15',
    durationSeconds: 195,
    genre: 'Upbeat Indie Pop',
    bpm: 104,
    moodTag: '기분 좋은 설렘',
    lyricSnippet: '“부는 바람마저 내 편인 것 같아, 사소한 모든 게 반짝이는 오늘”',
    vibeDescription: '경쾌한 어쿠스틱 스트럼과 통통 튀는 베이스라인으로 걸을수록 신나는 에너지 트랙',
    coverColor: 'bg-gradient-to-tr from-amber-600 to-rose-950'
  },
  {
    id: 'trk_10_city_vibes',
    title: '도심 속 네온 러너',
    artist: '네오 시티 (Neo City)',
    duration: '3:32',
    durationSeconds: 212,
    genre: 'Synthwave & Electro Pop',
    bpm: 118,
    moodTag: '활력 충전',
    lyricSnippet: '“밤하늘을 가로지르는 불빛처럼, 거침없이 달려나가는 심장 박동”',
    vibeDescription: '파워풀한 신스 사운드와 추진력 있는 비트로 기운을 북돋워 주는 파워 워킹 곡',
    coverColor: 'bg-gradient-to-tr from-fuchsia-800 to-indigo-950'
  },
  {
    id: 'trk_11_sweet_romance',
    title: '달빛에 스며든 너의 미소',
    artist: '로맨틱 듀오',
    duration: '3:40',
    durationSeconds: 220,
    genre: 'Soft R&B Soul',
    bpm: 88,
    moodTag: '달콤한 낭만',
    lyricSnippet: '“두 손 꼭 잡고 걷는 이 길이 영원했으면, 은은한 달빛 아래 우리 둘”',
    vibeDescription: '감미로운 보컬 하모니와 달달한 멜로디가 설레는 밤의 로맨스를 완성합니다.',
    coverColor: 'bg-gradient-to-tr from-pink-800 to-purple-950'
  },
  {
    id: 'trk_12_grateful_peace',
    title: '모든 것이 고마운 저녁',
    artist: '스튜디오 여백',
    duration: '3:55',
    durationSeconds: 235,
    genre: 'Acoustic Guitar & Whistle',
    bpm: 80,
    moodTag: '마음의 여유와 감사',
    lyricSnippet: '“오늘 하루도 무탈하게 지나간 것에, 작은 숨결 하나에도 감사해”',
    vibeDescription: '포근한 나일론 기타와 휘파람 소리로 충만하고 평화로운 기분을 채워주는 곡',
    coverColor: 'bg-gradient-to-tr from-emerald-800 to-teal-950'
  }
];

// ============================================================================
// 🧠 개인 맞춤 추천 엔진 (Recommendation Engine)
// 사용자 프로필(거주 지역, 나이대, 시간대, 선호풍경) + 그날의 기분을 조합하여
// 최적의 산책 코스와 플레이리스트를 실시간으로 맞춤 조율합니다.
// ============================================================================

// 주요 한국 도시 및 지역 기본 좌표 데이터
export function getRegionCoordinates(regionName: string): { center: { lat: number; lng: number }; path: { lat: number; lng: number }[] } {
  const r = regionName.toLowerCase();

  let center = { lat: 37.5665, lng: 126.9780 }; // 기본 서울시청

  if (r.includes('해운대') || r.includes('부산')) {
    center = { lat: 35.1587, lng: 129.1604 };
  } else if (r.includes('마포') || r.includes('망원') || r.includes('홍대') || r.includes('합정')) {
    center = { lat: 37.5539, lng: 126.8996 };
  } else if (r.includes('강남') || r.includes('서초') || r.includes('양재')) {
    center = { lat: 37.4979, lng: 127.0276 };
  } else if (r.includes('송파') || r.includes('잠실') || r.includes('석촌')) {
    center = { lat: 37.5133, lng: 127.1001 };
  } else if (r.includes('영등포') || r.includes('여의도')) {
    center = { lat: 37.5284, lng: 126.9248 };
  } else if (r.includes('종로') || r.includes('중구') || r.includes('청계천')) {
    center = { lat: 37.5704, lng: 126.9922 };
  } else if (r.includes('성동') || r.includes('성수') || r.includes('서울숲')) {
    center = { lat: 37.5444, lng: 127.0374 };
  } else if (r.includes('광안리') || r.includes('수영')) {
    center = { lat: 35.1532, lng: 129.1189 };
  } else if (r.includes('대구') || r.includes('수성')) {
    center = { lat: 35.8285, lng: 128.6186 };
  } else if (r.includes('인천') || r.includes('송도')) {
    center = { lat: 37.3916, lng: 126.6508 };
  } else if (r.includes('광주')) {
    center = { lat: 35.1595, lng: 126.8526 };
  } else if (r.includes('대전') || r.includes('유성')) {
    center = { lat: 36.3504, lng: 127.3845 };
  } else if (r.includes('울산')) {
    center = { lat: 35.5384, lng: 129.3114 };
  } else if (r.includes('수원') || r.includes('광교')) {
    center = { lat: 37.2838, lng: 127.0583 };
  } else if (r.includes('제주') || r.includes('서귀포')) {
    center = { lat: 33.2405, lng: 126.5645 };
  }

  // 중심 좌표 주변으로 현실감 있는 3~4개 지점의 산책 경로 생성
  const path = [
    { lat: center.lat + 0.0035, lng: center.lng - 0.0040 },
    { lat: center.lat + 0.0015, lng: center.lng - 0.0010 },
    { lat: center.lat, lng: center.lng },
    { lat: center.lat - 0.0025, lng: center.lng + 0.0030 },
    { lat: center.lat - 0.0040, lng: center.lng + 0.0055 },
  ];

  return { center, path };
}

/**
 * 사용자가 입력한 프로필(지역, 선호 풍경, 나이대)에 가장 적합한 코스를 찾거나 실제 한국 지리 좌표로 완벽 매칭 생성
 */
export function findOrGenerateCourseForProfile(
  profile: UserProfile,
  mood: MoodType = 'breakup_sadness'
): WalkCourse {
  const userRegion = (profile.region || '').trim();

  // 1. 프리셋 중 사용자 지역명과 시/구 키워드가 직접 일치하는 코스 확인
  if (userRegion) {
    const directMatch = PRESET_WALK_COURSES.find(c => {
      const regionTokens = userRegion.split(/\s+/).filter(t => t.length >= 2);
      return regionTokens.some(token => c.region.includes(token) || c.title.includes(token));
    });
    if (directMatch) {
      return {
        ...directMatch,
        recommendedTime: formatKoreanTimeSlot(profile.preferredTime)
      };
    }
  }

  // 2. 대한민국 지리 마스터 데이터베이스(전국 17개 시·도 및 60여 개 시·군·구)에서 완벽한 실제 좌표 & 랜드마크 코스 생성
  return buildRegionalWalkCourse(
    userRegion || '부산광역시 해운대구',
    profile.preferredTime || 'chook_si',
    profile.exactAge || 27,
    profile.nickname || '산책자'
  );
}

export function generatePersonalizedRecommendation(
  profile: UserProfile,
  mood: MoodType,
  timeSlot: TimeSlot,
  customMoodNote?: string
): { course: WalkCourse; playlist: Playlist } {
  // 1. 코스 매칭: 사용자 프로필 기반 지능형 코스 탐색 또는 동적 생성
  const matchedCourse = findOrGenerateCourseForProfile(profile, mood);

  // 사용자 맞춤 타이틀 생성
  let playlistTitle = '밤바다와 함께 걷는 마음 치유의 길';
  let playlistTheme = '이별 후 쓸쓸함을 다독이는 심야 사운드트랙';
  let playlistDesc = '차가운 밤바람과 풍경에 맞춰 서툰 슬픔을 비워내는 맞춤 큐레이션';
  let ambientType: 'ocean_wave' | 'night_breeze' | 'rain_walk' | 'city_quiet' = 'ocean_wave';

  const userAgeText = profile.exactAge ? `${profile.exactAge}세` : '2030';
  const locationText = profile.region || '우리 동네';
  const userNameText = profile.nickname || '산책자';

  // 풍경 기반 앰비언트 사운드 결정
  if (matchedCourse.sceneryType === 'quiet_sea') {
    ambientType = 'ocean_wave';
  } else if (matchedCourse.sceneryType === 'river_trail') {
    ambientType = 'night_breeze';
  } else if (matchedCourse.sceneryType === 'night_park') {
    ambientType = 'night_breeze';
  } else {
    ambientType = 'city_quiet';
  }

  switch (mood) {
    case 'breakup_sadness':
      playlistTitle = `${locationText} · ${userNameText}(${userAgeText})를 위한 이별 치유 발걸음`;
      playlistTheme = '슬픈 감정을 억누르지 않고 밤공기와 멜로디에 흘려보내는 사운드트랙';
      playlistDesc = `${profile.statusMessage ? `"${profile.statusMessage}" — ` : ''}연애의 상처로 허전한 밤, 아무 말 없이 곁을 지켜주는 잔잔한 인디 & 어쿠스틱 선곡`;
      break;
    case 'lonely_empty':
      playlistTitle = `텅 빈 마음을 채우는 ${locationText} 밤 산책길`;
      playlistTheme = '쓸쓸함 속에서 온전한 나를 마주하는 시간';
      playlistDesc = `${profile.statusMessage ? `"${profile.statusMessage}" — ` : ''}혼자만의 고독이 외로움이 아닌 오롯한 휴식이 되도록 도와주는 포근한 선곡`;
      break;
    case 'calm_comfort':
      playlistTitle = `차분한 호흡과 ${locationText}의 밤 풍경`;
      playlistTheme = '복잡한 생각을 가라앉히는 감성 네오클래식 & 앰비언트';
      playlistDesc = `${profile.statusMessage ? `"${profile.statusMessage}" — ` : ''}발걸음 템포(65~75 BPM)에 맞추어 천천히 마음의 균형을 되찾는 평화로운 힐링 플레이리스트`;
      break;
    case 'deep_thinking':
      playlistTitle = `${locationText} 성찰과 정리를 위한 심야 사운드스텝`;
      playlistTheme = '생각의 매듭을 하나씩 풀어내는 칠합 & 앰비언스';
      playlistDesc = `${profile.statusMessage ? `"${profile.statusMessage}" — ` : ''}가사보다는 무드에 집중하여 밤길을 묵묵히 걸을 수 있도록 설계된 몰입형 큐레이션`;
      break;
    case 'refresh_night':
      playlistTitle = `답답한 가슴을 틔워주는 ${locationText} 밤공기 워크`;
      playlistTheme = '시원한 바람과 함께 기분을 환기하는 감각적인 R&B';
      playlistDesc = `${profile.statusMessage ? `"${profile.statusMessage}" — ` : ''}가벼운 보폭으로 걸으며 새로운 에너지를 충전하는 리프레시 사운드트랙`;
      break;
    case 'hopeful_step':
      playlistTitle = `${userNameText}님을 위한 다시 시작하는 내일의 발걸음`;
      playlistTheme = '따스한 햇살을 기다리는 희망의 어쿠스틱 포크';
      playlistDesc = `${profile.statusMessage ? `"${profile.statusMessage}" — ` : ''}지나간 아픔을 딛고 한 걸음 더 앞으로 나아가는 용기를 전하는 플레이리스트`;
      break;
    case 'joyful_walk':
      playlistTitle = `콧노래가 절로 나오는 ${locationText} 기분 좋은 산책`;
      playlistTheme = '발걸음마다 경쾌함을 더해주는 업비트 인디팝';
      playlistDesc = `${profile.statusMessage ? `"${profile.statusMessage}" — ` : ''}마음이 몽글몽글 피어오르는 날, 가볍고 상쾌하게 걷는 활력 플레이리스트`;
      break;
    case 'energetic_vitality':
      playlistTitle = `지친 일상을 깨우는 ${locationText} 파워 워킹`;
      playlistTheme = '당당하고 힘찬 비트의 신스웨이브 & 일렉트로';
      playlistDesc = `${profile.statusMessage ? `"${profile.statusMessage}" — ` : ''}심장 박동을 높이고 긍정의 에너지를 가득 채우는 신나는 사운드스텝`;
      break;
    case 'romantic_sweet':
      playlistTitle = `달콤한 밤공기와 ${locationText} 낭만 데이트 산책`;
      playlistTheme = '설레는 마음을 담은 감미로운 로맨틱 R&B';
      playlistDesc = `${profile.statusMessage ? `"${profile.statusMessage}" — ` : ''}소중한 사람과 함께 걷거나 설레는 기분을 만끽하는 달달한 선곡`;
      break;
    case 'grateful_peace':
      playlistTitle = `모든 것이 평화로운 ${locationText} 저녁 쉼표`;
      playlistTheme = '감사와 여유를 음미하는 포근한 어쿠스틱 기타';
      playlistDesc = `${profile.statusMessage ? `"${profile.statusMessage}" — ` : ''}오늘 하루 무탈함에 감사하며 편안한 숨을 고르는 힐링 플레이리스트`;
      break;
  }

  // 트랙 정렬 및 필터 (감정에 최적화된 곡 우선 배치)
  let selectedTracks: Track[] = [];
  if (mood === 'breakup_sadness' || mood === 'lonely_empty') {
    selectedTracks = [
      MASTER_TRACK_POOL[0], // 밤바다에 두고 온 이름
      MASTER_TRACK_POOL[1], // 모래 위에 새긴 혼잣말
      MASTER_TRACK_POOL[4], // 파도가 실어다 준 작은 안식
      MASTER_TRACK_POOL[2], // 동백섬의 하얀 밤안개
      MASTER_TRACK_POOL[3], // 27살, 어떤 이별의 궤적
    ];
  } else if (mood === 'calm_comfort' || mood === 'deep_thinking') {
    selectedTracks = [
      MASTER_TRACK_POOL[2], // 동백섬의 하얀 밤안개
      MASTER_TRACK_POOL[4], // 파도가 실어다 준 작은 안식
      MASTER_TRACK_POOL[5], // 달빛 아래 걷는 뚝섬
      MASTER_TRACK_POOL[1], // 모래 위에 새긴 혼잣말
      MASTER_TRACK_POOL[6], // 불빛 건너편 너에게
    ];
  } else if (mood === 'joyful_walk') {
    selectedTracks = [
      MASTER_TRACK_POOL[8], // 가벼운 발걸음과 콧노래
      MASTER_TRACK_POOL[7], // 새벽이 지나면 햇살이 와
      MASTER_TRACK_POOL[11], // 모든 것이 고마운 저녁
      MASTER_TRACK_POOL[5], // 달빛 아래 걷는 뚝섬
      MASTER_TRACK_POOL[10], // 달빛에 스며든 너의 미소
    ];
  } else if (mood === 'energetic_vitality') {
    selectedTracks = [
      MASTER_TRACK_POOL[9], // 도심 속 네온 러너
      MASTER_TRACK_POOL[8], // 가벼운 발걸음과 콧노래
      MASTER_TRACK_POOL[7], // 새벽이 지나면 햇살이 와
      MASTER_TRACK_POOL[5], // 달빛 아래 걷는 뚝섬
      MASTER_TRACK_POOL[3], // 27살, 어떤 이별의 궤적
    ];
  } else if (mood === 'romantic_sweet') {
    selectedTracks = [
      MASTER_TRACK_POOL[10], // 달빛에 스며든 너의 미소
      MASTER_TRACK_POOL[6], // 불빛 건너편 너에게
      MASTER_TRACK_POOL[8], // 가벼운 발걸음과 콧노래
      MASTER_TRACK_POOL[11], // 모든 것이 고마운 저녁
      MASTER_TRACK_POOL[1], // 모래 위에 새긴 혼잣말
    ];
  } else if (mood === 'grateful_peace') {
    selectedTracks = [
      MASTER_TRACK_POOL[11], // 모든 것이 고마운 저녁
      MASTER_TRACK_POOL[7], // 새벽이 지나면 햇살이 와
      MASTER_TRACK_POOL[5], // 달빛 아래 걷는 뚝섬
      MASTER_TRACK_POOL[4], // 파도가 실어다 준 작은 안식
      MASTER_TRACK_POOL[8], // 가벼운 발걸음과 콧노래
    ];
  } else {
    selectedTracks = [
      MASTER_TRACK_POOL[5], // 달빛 아래 걷는 뚝섬
      MASTER_TRACK_POOL[6], // 불빛 건너편 너에게
      MASTER_TRACK_POOL[3], // 27살, 어떤 이별의 궤적
      MASTER_TRACK_POOL[7], // 새벽이 지나면 햇살이 와
      MASTER_TRACK_POOL[8], // 가벼운 발걸음과 콧노래
    ];
  }

  const moodLabels: Record<MoodType, string> = {
    breakup_sadness: '이별과 상처',
    lonely_empty: '쓸쓸함과 허전함',
    calm_comfort: '잔잔한 위로',
    deep_thinking: '생각 정리',
    refresh_night: '밤공기 환기',
    hopeful_step: '새로운 시작',
    joyful_walk: '기분 좋은 설렘',
    energetic_vitality: '활력 충전',
    romantic_sweet: '달콤한 낭만',
    grateful_peace: '감사와 평화'
  };

  const newPlaylist: Playlist = {
    id: `pl_${Date.now()}`,
    title: playlistTitle,
    theme: playlistTheme,
    description: customMoodNote ? `"${customMoodNote}" - ${playlistDesc}` : playlistDesc,
    mood,
    moodLabel: moodLabels[mood],
    timeSlot,
    region: matchedCourse.region,
    courseId: matchedCourse.id,
    courseTitle: matchedCourse.title,
    tracks: selectedTracks,
    createdAt: new Date().toISOString(),
    isFavorite: false,
    ambientSoundType: ambientType,
  };

  return {
    course: matchedCourse,
    playlist: newPlaylist
  };
}
