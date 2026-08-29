/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Coordinates, HealingPoint, SceneryPreference, TimeSlot, WalkCourse } from '../types';
import { formatKoreanTimeSlot } from './koreanTimeService';

/** 한국 지자체별 지리 및 랜드마크 정보 인터페이스 */
export interface KoreanGeoData {
  regionKeywords: string[];
  city: string;
  district: string;
  center: Coordinates;
  zoom: number;
  landmarks: {
    name: string;
    description: string;
    sceneryType: SceneryPreference;
    path: Coordinates[];
    healingPoints: {
      title: string;
      locationName: string;
      description: string;
      recommendedPace: string;
      vibe: string;
    }[];
  };
}

/**
 * 🇰🇷 대한민국 전국 17개 광역시·도 및 주요 시·군·구 상세 좌표 & 산책 코스 마스터 데이터베이스
 */
export const KOREAN_GEO_DATABASE: KoreanGeoData[] = [
  // --- 부산광역시 ---
  {
    regionKeywords: ['해운대', '해운대구', '우동', '중동', '좌동', '송정', '미포', '청사포', '달맞이'],
    city: '부산광역시',
    district: '해운대구',
    center: { lat: 35.1587, lng: 129.1604 },
    zoom: 14,
    landmarks: {
      name: '해운대 밤바다 파도소리길',
      description: '동백섬 누리마루를 지나 미포 철길까지 이어지는 어두운 수평선과 밤 파도 치유 산책로',
      sceneryType: 'quiet_sea',
      path: [
        { lat: 35.1535, lng: 129.1520 }, // 동백섬 입구
        { lat: 35.1555, lng: 129.1565 }, // 해운대 이벤트광장
        { lat: 35.1587, lng: 129.1604 }, // 해운대 해수욕장 중앙
        { lat: 35.1610, lng: 129.1680 }, // 엘시티 앞 해변
        { lat: 35.1630, lng: 129.1770 }, // 미포항 블루라인 입구
      ],
      healingPoints: [
        {
          title: '동백섬 산책로 입구 숨고르기',
          locationName: '부산 해운대구 우동 동백공원길',
          description: '어두운 바다 냄새와 솔잎 향을 맡으며 일상의 복잡한 생각을 내려놓는 시작점입니다.',
          recommendedPace: '느린 호흡 (68~70 BPM)',
          vibe: '비움과 쉼'
        },
        {
          title: '해운대 백사장 중앙 파도 쉼터',
          locationName: '부산 해운대구 중동 백사장 벤치',
          description: '밀려오는 파도 거품과 수평선 어둠을 바라보며 마음에 맺힌 감정을 흘려보냅니다.',
          recommendedPace: '차분한 보폭 (72 BPM)',
          vibe: '마음 인정하기'
        },
        {
          title: '미포 포구 달맞이 전망 데크',
          locationName: '부산 해운대구 중동 미포항 해안데크',
          description: '잔잔한 포구 불빛과 파도 소리 속에서 새로운 내일을 맞이할 온기를 채웁니다.',
          recommendedPace: '안정된 걸음 (74 BPM)',
          vibe: '새로운 다짐'
        }
      ]
    }
  },
  {
    regionKeywords: ['광안리', '수영구', '광안동', '민락동', '남천동', '수영'],
    city: '부산광역시',
    district: '수영구',
    center: { lat: 35.1532, lng: 129.1189 },
    zoom: 14,
    landmarks: {
      name: '광안리 해변 & 다이아몬드브릿지 야경길',
      description: '광안대교의 찬란하고 아련한 불빛과 밤바다 물결이 위로를 건네는 해안 산책길',
      sceneryType: 'quiet_sea',
      path: [
        { lat: 35.1470, lng: 129.1120 }, // 남천 삼익비치
        { lat: 35.1505, lng: 129.1155 }, // 광안리 해변 입구
        { lat: 35.1532, lng: 129.1189 }, // 광안리 중앙 만남의 광장
        { lat: 35.1555, lng: 129.1235 }, // 민락회타운 앞
        { lat: 35.1585, lng: 129.1300 }, // 민락수변공원
      ],
      healingPoints: [
        {
          title: '남천동 벚꽃길 해안 시작점',
          locationName: '부산 수영구 남천동 해안산책로',
          description: '멀리 보이는 광안대교 현수교 조명을 바라보며 심호흡을 가다듬는 구간입니다.',
          recommendedPace: '70 BPM',
          vibe: '생각의 환기'
        },
        {
          title: '광안리 백사장 조망 벤치',
          locationName: '부산 수영구 광안동 해변 중앙',
          description: '바다 위에 일렁이는 주황빛 불빛에 시선을 던지며 마음속 무거운 짐을 비웁니다.',
          recommendedPace: '74 BPM',
          vibe: '감정의 정화'
        },
        {
          title: '민락수변공원 야간 쉼터',
          locationName: '부산 수영구 민락동 수변공원 데크',
          description: '마린시티 마천루와 바다가 만나는 야경을 보며 담담한 평온을 되찾습니다.',
          recommendedPace: '72 BPM',
          vibe: '위로와 안정'
        }
      ]
    }
  },
  {
    regionKeywords: ['부산', '부산진구', '서면', '동래', '영도', '남포동', '사하', '다대포', '금정', '북구'],
    city: '부산광역시',
    district: '부산진구·영도구',
    center: { lat: 35.1796, lng: 129.0756 },
    zoom: 13,
    landmarks: {
      name: '부산 시민공원 & 영도 흰여울 해안길',
      description: '도심 속 울창한 밤 숲과 영도 절영해안의 시원한 바닷바람이 어우러진 산책길',
      sceneryType: 'night_park',
      path: [
        { lat: 35.1650, lng: 129.0580 },
        { lat: 35.1685, lng: 129.0620 },
        { lat: 35.1720, lng: 129.0655 },
        { lat: 35.1760, lng: 129.0700 },
        { lat: 35.1800, lng: 129.0750 },
      ],
      healingPoints: [
        {
          title: '기억의 숲 잔디마당 쉼터',
          locationName: '부산 부산진구 연지동 시민공원 잔디광장',
          description: '도심의 소음이 차단된 드넓은 잔디밭에서 밤공기를 들이마시는 힐링 포인트입니다.',
          recommendedPace: '72 BPM',
          vibe: '긴장 이완'
        },
        {
          title: '거울연못 달빛 산책로',
          locationName: '부산 부산진구 시민공원 거울연못',
          description: '물에 비친 달빛과 은은한 조명을 보며 잔잔한 음악에 걸음을 맞춥니다.',
          recommendedPace: '74 BPM',
          vibe: '마음 다독이기'
        },
        {
          title: '도심 숲속 피톤치드 오솔길',
          locationName: '부산 부산진구 시민공원 북문 산책로',
          description: '나무 향기 가득한 오솔길을 걸으며 편안한 마음으로 산책을 정리합니다.',
          recommendedPace: '70 BPM',
          vibe: '평온한 마무리'
        }
      ]
    }
  },

  // --- 서울특별시 ---
  {
    regionKeywords: ['마포', '망원', '홍대', '합정', '상암', '마포구', '연남'],
    city: '서울특별시',
    district: '마포구',
    center: { lat: 37.5539, lng: 126.8996 },
    zoom: 14,
    landmarks: {
      name: '망원 한강공원 & 성산대교 야경길',
      description: '주황빛 성산대교 조명과 잔잔한 한강 강바람이 머릿속의 번뇌를 씻어주는 코스',
      sceneryType: 'river_trail',
      path: [
        { lat: 37.5490, lng: 126.9050 }, // 합정 절두산 앞
        { lat: 37.5515, lng: 126.9020 }, // 망원 초입
        { lat: 37.5539, lng: 126.8996 }, // 망원한강공원 안내센터
        { lat: 37.5565, lng: 126.8960 }, // 성산대교 남단 아래
        { lat: 37.5600, lng: 126.8920 }, // 서울함공원 수변데크
      ],
      healingPoints: [
        {
          title: '망원나들목 진입로 한강 바람길',
          locationName: '서울 마포구 망원동 망원나들목',
          description: '골목을 지나 탁 트인 한강 수변으로 들어서며 답답한 가슴을 활짝 엽니다.',
          recommendedPace: '74 BPM',
          vibe: '환기와 해방감'
        },
        {
          title: '성산대교 주황빛 조명 조망 벤치',
          locationName: '서울 마포구 망원한강공원 성산대교 하부',
          description: '한강물에 번지는 성산대교의 불빛을 바라보며 지난 인연의 무게를 내려놓습니다.',
          recommendedPace: '76 BPM',
          vibe: '깊은 사색'
        },
        {
          title: '서울함공원 잔디마당 쉼터',
          locationName: '서울 마포구 망원동 서울함공원 수변길',
          description: '시원한 강바람을 맞으며 어쿠스틱 선율과 함께 마음의 평정을 되찾습니다.',
          recommendedPace: '72 BPM',
          vibe: '위로와 회복'
        }
      ]
    }
  },
  {
    regionKeywords: ['강남', '서초', '양재', '역삼', '논현', '대치', '도곡', '반포', '잠원'],
    city: '서울특별시',
    district: '강남구·서초구',
    center: { lat: 37.4979, lng: 127.0276 },
    zoom: 14,
    landmarks: {
      name: '양재천 숲길 & 반포 한강 달빛 무지개길',
      description: '도심 속 울창한 메타세콰이어길과 반포 달빛 무지개 분수의 은은한 야경 힐링 코스',
      sceneryType: 'river_trail',
      path: [
        { lat: 37.4850, lng: 127.0350 }, // 양재천 근린공원
        { lat: 37.4880, lng: 127.0420 }, // 도곡동 타워팰리스 앞
        { lat: 37.4920, lng: 127.0500 }, // 대치교
        { lat: 37.4960, lng: 127.0600 }, // 학여울 세텍 수변
        { lat: 37.5020, lng: 127.0700 }, // 탄천 합류부
      ],
      healingPoints: [
        {
          title: '양재천 메타세쿼이아 오솔길',
          locationName: '서울 강남구 개포동 양재천 수변공원',
          description: '빌딩 숲 사이로 흐르는 맑은 개천 물소리를 들으며 발걸음을 옮깁니다.',
          recommendedPace: '72 BPM',
          vibe: '차분한 시작'
        },
        {
          title: '양재천 돌다리 & 억새 쉼터',
          locationName: '서울 강남구 도곡동 양재천 보행데크',
          description: '잔잔한 물결에 흔들리는 수풀을 보며 마음에 차오르는 감정을 정리합니다.',
          recommendedPace: '75 BPM',
          vibe: '사색과 정리'
        },
        {
          title: '달빛 전망대 힐링 벤치',
          locationName: '서울 강남구 대치동 양재천 전망데크',
          description: '따뜻한 기타 선율에 맞춰 조용히 호흡을 정리하고 안식을 얻습니다.',
          recommendedPace: '70 BPM',
          vibe: '포근한 위로'
        }
      ]
    }
  },
  {
    regionKeywords: ['송파', '잠실', '석촌', '방이', '문정', '가락', '신천'],
    city: '서울특별시',
    district: '송파구',
    center: { lat: 37.5133, lng: 127.1001 },
    zoom: 14,
    landmarks: {
      name: '석촌호수 달빛 산책로 & 올림픽공원 숲길',
      description: '롯데월드타워의 은은한 불빛과 석촌호수 수변을 따라 걷는 로맨틱 힐링 코스',
      sceneryType: 'night_park',
      path: [
        { lat: 37.5090, lng: 127.0980 }, // 서호 수변무대
        { lat: 37.5110, lng: 127.1010 }, // 잠실호수교 아래
        { lat: 37.5133, lng: 127.1040 }, // 동호 중앙데크
        { lat: 37.5150, lng: 127.1070 }, // 송파나루공원 입구
        { lat: 37.5170, lng: 127.1120 }, // 방이삼거리 방면
      ],
      healingPoints: [
        {
          title: '석촌호수 서호 수변데크 초입',
          locationName: '서울 송파구 잠실동 석촌호수 서호',
          description: '잔잔한 호숫물에 비친 도시 야경을 마주하며 첫 걸음을 내딛습니다.',
          recommendedPace: '70 BPM',
          vibe: '마음 열기'
        },
        {
          title: '동호 레이크뷰 달빛 포인트',
          locationName: '서울 송파구 신천동 석촌호수 동호',
          description: '호수 위로 불어오는 밤바람을 느끼며 귓가에 맴도는 선율에 집중합니다.',
          recommendedPace: '74 BPM',
          vibe: '감성 충전'
        },
        {
          title: '송파나루 벚나무 쉼터',
          locationName: '서울 송파구 방이동 송파나루공원',
          description: '고요한 벤치에 앉아 상쾌한 공기와 함께 따스한 위로를 받습니다.',
          recommendedPace: '72 BPM',
          vibe: '평온한 안식'
        }
      ]
    }
  },
  {
    regionKeywords: ['성동', '성수', '서울숲', '옥수', '금호', '왕십리'],
    city: '서울특별시',
    district: '성동구',
    center: { lat: 37.5444, lng: 127.0374 },
    zoom: 14,
    landmarks: {
      name: '서울숲 바람의 언덕 & 한강 보행가교길',
      description: '울창한 숲속 바람의 언덕과 한강이 한눈에 펼쳐지는 감성 산책로',
      sceneryType: 'forest_path',
      path: [
        { lat: 37.5400, lng: 127.0360 }, // 서울숲역 입구
        { lat: 37.5425, lng: 127.0370 }, // 거울연못
        { lat: 37.5444, lng: 127.0390 }, // 은행나무 숲
        { lat: 37.5460, lng: 127.0420 }, // 바람의 언덕
        { lat: 37.5480, lng: 127.0460 }, // 한강 보행가교
      ],
      healingPoints: [
        {
          title: '서울숲 거울연못 물결길',
          locationName: '서울 성동구 성수동1가 서울숲 거울연못',
          description: '밤하늘이 비치는 거울연못을 지나며 차분하게 호흡을 고릅니다.',
          recommendedPace: '70 BPM',
          vibe: '차분한 몰입'
        },
        {
          title: '바람의 언덕 억새 숲 포인트',
          locationName: '서울 성동구 서울숲 바람의 언덕',
          description: '바람에 흔들리는 억새 소리를 들으며 마음에 쌓인 응어리를 비워냅니다.',
          recommendedPace: '73 BPM',
          vibe: '비움과 정화'
        },
        {
          title: '한강 보행가교 야경 전망대',
          locationName: '서울 성동구 성수동 한강연결 브릿지',
          description: '한강과 강변북로의 찬란한 차량 불빛 궤적을 바라보며 힘찬 발걸음을 내딛습니다.',
          recommendedPace: '76 BPM',
          vibe: '희망과 용기'
        }
      ]
    }
  },
  {
    regionKeywords: ['종로', '중구', '청계천', '광화문', '을지로', '명동', '삼청동', '혜화'],
    city: '서울특별시',
    district: '종로구·중구',
    center: { lat: 37.5704, lng: 126.9922 },
    zoom: 14,
    landmarks: {
      name: '청계천 달빛 물소리길 & 덕수궁 돌담길',
      description: '빌딩 숲 아래 졸졸 흐르는 청계천 물소리와 고즈넉한 고궁 돌담길의 조화',
      sceneryType: 'river_trail',
      path: [
        { lat: 37.5695, lng: 126.9775 }, // 청계광장 소라탑
        { lat: 37.5690, lng: 126.9830 }, // 광통교
        { lat: 37.5685, lng: 126.9885 }, // 장통교
        { lat: 37.5704, lng: 126.9922 }, // 삼일교
        { lat: 37.5700, lng: 126.9980 }, // 수표교
      ],
      healingPoints: [
        {
          title: '청계광장 모전교 물소리 초입',
          locationName: '서울 종로구 서린동 청계광장',
          description: '도심 한가운데로 떨어지는 분수 폭포 소리를 들으며 일상의 소음을 지웁니다.',
          recommendedPace: '72 BPM',
          vibe: '집중과 이완'
        },
        {
          title: '광통교 옛 돌다리 쉼터',
          locationName: '서울 중구 남대문로1가 광통교 하부',
          description: '은은한 징검다리를 건너며 흐르는 물결에 걱정을 실어 보냅니다.',
          recommendedPace: '74 BPM',
          vibe: '감정의 정화'
        },
        {
          title: '수표교 달빛 조명 벤치',
          locationName: '서울 종로구 관수동 수표교 수변',
          description: '물가에 비친 가로등 불빛 아래에서 편안한 마음으로 생각을 정리합니다.',
          recommendedPace: '70 BPM',
          vibe: '마음의 평화'
        }
      ]
    }
  },
  {
    regionKeywords: ['영등포', '여의도', '당산', '문래', '신길'],
    city: '서울특별시',
    district: '영등포구',
    center: { lat: 37.5284, lng: 126.9248 },
    zoom: 14,
    landmarks: {
      name: '여의도 한강공원 & 물빛광장 야경길',
      description: '마포대교 생명의 다리와 63빌딩, 국회의사당의 웅장한 야경을 감상하는 코스',
      sceneryType: 'river_trail',
      path: [
        { lat: 37.5250, lng: 126.9340 }, // 63빌딩 앞 한강
        { lat: 37.5270, lng: 126.9290 }, // 원효대교 남단
        { lat: 37.5284, lng: 126.9248 }, // 물빛광장 중앙
        { lat: 37.5310, lng: 126.9190 }, // 마포대교 남단
        { lat: 37.5340, lng: 126.9130 }, // 서강대교 남단
      ],
      healingPoints: [
        {
          title: '물빛무대 앞 피아노 분수광장',
          locationName: '서울 영등포구 여의도동 물빛광장',
          description: '넓은 강변 광장에서 밤공기를 마시며 자유로운 걸음을 시작합니다.',
          recommendedPace: '75 BPM',
          vibe: '상쾌한 출발'
        },
        {
          title: '마포대교 바람의 언덕 쉼터',
          locationName: '서울 영등포구 여의도한강공원 마포대교 하부',
          description: '강 건너 마포의 불빛을 바라보며 마음의 복잡한 매듭을 풉니다.',
          recommendedPace: '74 BPM',
          vibe: '비움과 힐링'
        },
        {
          title: '여의도 샛강 생태공원 진입로',
          locationName: '서울 영등포구 여의도동 샛강 수변길',
          description: '고요한 풀벌레 소리를 들으며 오늘의 발걸음을 따뜻하게 마무리합니다.',
          recommendedPace: '70 BPM',
          vibe: '안식과 회복'
        }
      ]
    }
  },
  {
    regionKeywords: ['서울', '용산', '노원', '은평', '도봉', '강북', '성북', '중랑', '동대문', '서대문', '양천', '강서', '구로', '금천', '관악', '동작', '강동'],
    city: '서울특별시',
    district: '서울특별시',
    center: { lat: 37.5665, lng: 126.9780 },
    zoom: 13,
    landmarks: {
      name: '남산 둘레길 & 한강 달빛 수변로',
      description: 'N서울타워의 불빛을 머리에 이고 서울의 밤 정취를 오롯이 누리는 명품 힐링 코스',
      sceneryType: 'forest_path',
      path: [
        { lat: 37.5580, lng: 126.9780 },
        { lat: 37.5540, lng: 126.9820 },
        { lat: 37.5510, lng: 126.9880 },
        { lat: 37.5480, lng: 126.9940 },
        { lat: 37.5440, lng: 127.0000 },
      ],
      healingPoints: [
        {
          title: '남산 북측순환로 소나무 오솔길',
          locationName: '서울 중구 예장동 남산둘레길',
          description: '은은한 가로등이 비추는 황톳길을 걸으며 복잡한 도심 생각을 지웁니다.',
          recommendedPace: '72 BPM',
          vibe: '피톤치드 힐링'
        },
        {
          title: '남산 야경 전망 쉼터',
          locationName: '서울 용산구 남산서울타워 하부 전망대',
          description: '발아래 펼쳐진 서울 도심의 불빛을 내려다보며 마음을 넓게 틔웁니다.',
          recommendedPace: '75 BPM',
          vibe: '넓은 시야와 위로'
        },
        {
          title: '남산 숲속 힐링 약수터 데크',
          locationName: '서울 용산구 한남동 남산 소나무숲길',
          description: '시원한 바람 속에서 차분하게 나 자신을 토닥이며 걸음을 마칩니다.',
          recommendedPace: '70 BPM',
          vibe: '자신에 대한 격려'
        }
      ]
    }
  },

  // --- 대전광역시 ---
  {
    regionKeywords: ['대전', '유성', '유성구', '서구', '둔산', '중구', '동구', '대덕', '갑천', '엑스포'],
    city: '대전광역시',
    district: '유성구·서구',
    center: { lat: 36.3504, lng: 127.3845 },
    zoom: 14,
    landmarks: {
      name: '대전 갑천 수변길 & 엑스포 한빛탑 야경길',
      description: '갑천의 시원한 물줄기와 한빛탑, 엑스포다리의 화려한 조명이 반겨주는 대전 대표 산책로',
      sceneryType: 'river_trail',
      path: [
        { lat: 36.3580, lng: 127.3750 }, // 카이스트 앞 갑천
        { lat: 36.3680, lng: 127.3820 }, // 엑스포다리 서단
        { lat: 36.3740, lng: 127.3880 }, // 한빛탑 앞 갑천잔디광장
        { lat: 36.3660, lng: 127.3940 }, // 대전mbc 앞 수변
        { lat: 36.3590, lng: 127.3910 }, // 한밭수목원 연결 브릿지
      ],
      healingPoints: [
        {
          title: '갑천변 징검다리 앞 쉼터',
          locationName: '대전 유성구 구성동 갑천 수변데크',
          description: '잔잔한 천변 물소리와 갈대밭 소리를 들으며 천천히 걸음을 옮깁니다.',
          recommendedPace: '72 BPM',
          vibe: '마음 환기'
        },
        {
          title: '엑스포다리 붉은 아치 조망 벤치',
          locationName: '대전 서구 만년동 엑스포다리 수변광장',
          description: '엑스포다리의 화려한 빛의 반영을 보며 가슴속 무거운 감정을 덜어냅니다.',
          recommendedPace: '75 BPM',
          vibe: '감정 정화'
        },
        {
          title: '한밭수목원 달빛 숲길 입구',
          locationName: '대전 서구 만년동 한밭수목원 숲길',
          description: '시원한 밤공기 속에서 편안한 어쿠스틱 음악과 함께 기운을 차립니다.',
          recommendedPace: '70 BPM',
          vibe: '평온과 회복'
        }
      ]
    }
  },

  // --- 대구광역시 ---
  {
    regionKeywords: ['대구', '수성', '수성구', '중구', '동구', '서구', '남구', '북구', '달서', '달서구', '수성못', '신천', '두류'],
    city: '대구광역시',
    district: '수성구·달서구',
    center: { lat: 35.8285, lng: 128.6186 },
    zoom: 14,
    landmarks: {
      name: '대구 수성못 달빛 산책로 & 신천 물길',
      description: '수성못 둘레를 따라 흐르는 분수와 버드나무 숲길, 신천의 시원한 야간 힐링 코스',
      sceneryType: 'night_park',
      path: [
        { lat: 35.8250, lng: 128.6140 }, // 상화동산 입구
        { lat: 35.8270, lng: 128.6170 }, // 수성못 수상데크
        { lat: 35.8285, lng: 128.6186 }, // 수성못 영상음악분수 앞
        { lat: 35.8310, lng: 128.6220 }, // 동편 버드나무 숲길
        { lat: 35.8340, lng: 128.6250 }, // 두산오거리 방면
      ],
      healingPoints: [
        {
          title: '수성못 상화동산 버드나무 오솔길',
          locationName: '대구 수성구 두산동 수성못 서편',
          description: '호숫가를 따라 늘어선 버드나무 가지를 스치는 바람을 느끼며 출발합니다.',
          recommendedPace: '70 BPM',
          vibe: '부드러운 시작'
        },
        {
          title: '수성못 수상데크 분수 포인트',
          locationName: '대구 수성구 수성못 중앙 데크로드',
          description: '못 가운데 반짝이는 조명과 물결을 바라보며 마음에 쉼을 선물합니다.',
          recommendedPace: '74 BPM',
          vibe: '감성 몰입'
        },
        {
          title: '수성유원지 야간 힐링 쉼터',
          locationName: '대구 수성구 두산동 수성못 동편 산책로',
          description: '잔잔한 재즈 선율과 함께 하루의 고단함을 털어내고 새로운 에너지를 얻습니다.',
          recommendedPace: '72 BPM',
          vibe: '활력과 위안'
        }
      ]
    }
  },

  // --- 인천광역시 ---
  {
    regionKeywords: ['인천', '송도', '연수', '연수구', '남동', '부평', '계양', '서구', '청라', '중구', '월미도', '영종', '영종도'],
    city: '인천광역시',
    district: '연수구 송도동',
    center: { lat: 37.3916, lng: 126.6508 },
    zoom: 14,
    landmarks: {
      name: '송도 센트럴파크 해수로 & 청라호수공원 야경길',
      description: '이국적인 마천루 야경과 바닷물이 흐르는 해수로를 따라 걷는 미래지향 힐링 산책로',
      sceneryType: 'river_trail',
      path: [
        { lat: 37.3880, lng: 126.6430 }, // 이스트보트하우스
        { lat: 37.3916, lng: 126.6508 }, // 센트럴파크 중앙 브릿지
        { lat: 37.3940, lng: 126.6560 }, // 트라이볼 앞 잔디광장
        { lat: 37.3970, lng: 126.6610 }, // 웨스트보트하우스
        { lat: 37.4000, lng: 126.6670 }, // 미추홀공원 연결로
      ],
      healingPoints: [
        {
          title: '트라이볼 앞 곡선 데크로드',
          locationName: '인천 연수구 송도동 센트럴파크 서편',
          description: '신비로운 조형물과 물길을 마주하며 가슴을 시원하게 열어젖힙니다.',
          recommendedPace: '74 BPM',
          vibe: '새로운 감각'
        },
        {
          title: '센트럴파크 중앙 아치교 뷰포인트',
          locationName: '인천 연수구 송도센트럴파크 보행교',
          description: '물 위에 반사되는 초고층 빌딩의 불빛을 감상하며 생각을 비웁니다.',
          recommendedPace: '76 BPM',
          vibe: '비움과 웅장함'
        },
        {
          title: '한옥마을 달빛 정원 쉼터',
          locationName: '인천 연수구 송도동 송도한옥마을 수변길',
          description: '고즈넉한 기와 처마와 현대적 야경의 조화 속에서 평온을 찾습니다.',
          recommendedPace: '70 BPM',
          vibe: '깊은 안식'
        }
      ]
    }
  },

  // --- 광주광역시 ---
  {
    regionKeywords: ['광주', '광주광역시', '동구', '서구', '남구', '북구', '광산', '광산구', '상무', '수완', '국립아시아문화전당', '양림동', '광주천'],
    city: '광주광역시',
    district: '동구·서구',
    center: { lat: 35.1595, lng: 126.8526 },
    zoom: 14,
    landmarks: {
      name: '광주천 달빛 물결길 & 국립아시아문화전당 숲길',
      description: '광주 도심을 가로지르는 시원한 광주천과 ACC 하늘마당의 감성 잔디 산책로',
      sceneryType: 'river_trail',
      path: [
        { lat: 35.1480, lng: 126.8450 }, // 광주천 상무지구 앞
        { lat: 35.1520, lng: 126.8480 }, // 치평교 수변데크
        { lat: 35.1595, lng: 126.8526 }, // 광천교 중앙
        { lat: 35.1640, lng: 126.8580 }, // 발산마을 앞
        { lat: 35.1680, lng: 126.8640 }, // 양동시장 수변
      ],
      healingPoints: [
        {
          title: '광주천 버들숲 징검다리 초입',
          locationName: '광주 서구 치평동 광주천 수변공원',
          description: '풀잎 흔들리는 천변을 걸으며 무거운 일상의 짐을 가볍게 털어냅니다.',
          recommendedPace: '72 BPM',
          vibe: '가벼운 시작'
        },
        {
          title: 'ACC 하늘마당 달빛 잔디 벤치',
          locationName: '광주 동구 문화전당로 국립아시아문화전당 하늘마당',
          description: '넓은 잔디밭에 누워 밤하늘 별과 도심 불빛을 보며 위로를 받습니다.',
          recommendedPace: '70 BPM',
          vibe: '낭만과 치유'
        },
        {
          title: '양림동 펭귄마을 감성 골목길',
          locationName: '광주 남구 양림동 역사문화마을 오솔길',
          description: '따스한 가로등 골목길을 걸으며 마음의 온도를 1도 높입니다.',
          recommendedPace: '68 BPM',
          vibe: '따뜻한 온기'
        }
      ]
    }
  },

  // --- 울산광역시 ---
  {
    regionKeywords: ['울산', '울산광역시', '중구', '남구', '동구', '북구', '울주', '울주군', '태화강', '대왕암', '간절곶', '일산지'],
    city: '울산광역시',
    district: '중구·남구',
    center: { lat: 35.5384, lng: 129.3114 },
    zoom: 14,
    landmarks: {
      name: '태화강 국가정원 십리대숲 은하수길 & 대왕암 솔숲길',
      description: '밤하늘 은하수를 수놓은 듯한 십리대숲 불빛과 동해 바다 파도소리가 흐르는 힐링 코스',
      sceneryType: 'forest_path',
      path: [
        { lat: 35.5480, lng: 129.2880 }, // 만남의 광장
        { lat: 35.5510, lng: 129.2940 }, // 십리대숲 입구
        { lat: 35.5530, lng: 129.3000 }, // 은하수길 중앙
        { lat: 35.5510, lng: 129.3070 }, // 십리대밭교
        { lat: 35.5480, lng: 129.3150 }, // 태화루 앞 강변
      ],
      healingPoints: [
        {
          title: '십리대숲 은하수길 대나무 터널',
          locationName: '울산 중구 태화동 십리대숲 은하수길',
          description: '대나무 잎 사이로 반짝이는 조명을 보며 환상적인 평온에 빠져듭니다.',
          recommendedPace: '68 BPM',
          vibe: '신비로운 쉼'
        },
        {
          title: '태화강 십리대밭교 달빛 조망대',
          locationName: '울산 남구 신정동 십리대밭교 수변',
          description: '유유히 흐르는 태화강 물결을 바라보며 마음에 남은 슬픔을 흘려보냅니다.',
          recommendedPace: '74 BPM',
          vibe: '흐름에 맡기기'
        },
        {
          title: '태화루 벼랑 위 야경 쉼터',
          locationName: '울산 중구 태화동 태화루 누각',
          description: '시원한 강바람 속에서 굳건한 내일의 용기를 마주합니다.',
          recommendedPace: '72 BPM',
          vibe: '다짐과 회복'
        }
      ]
    }
  },

  // --- 세종특별자치시 ---
  {
    regionKeywords: ['세종', '세종시', '세종특별자치시', '나성', '어진', '도담', '보람', '소담', '다정', '새롬', '한솔', '호수공원', '이응다리'],
    city: '세종특별자치시',
    district: '세종특별자치시',
    center: { lat: 36.4800, lng: 127.2890 },
    zoom: 14,
    landmarks: {
      name: '세종호수공원 수상무대섬 & 금강보행교 이응다리',
      description: '국내 최대 인공호수의 고요한 물결과 금강 위를 둥글게 잇는 이응다리의 화려한 야경길',
      sceneryType: 'night_park',
      path: [
        { lat: 36.4950, lng: 127.2820 }, // 은빛해변
        { lat: 36.4980, lng: 127.2860 }, // 수상무대섬
        { lat: 36.5000, lng: 127.2910 }, // 축제섬
        { lat: 36.4880, lng: 127.2950 }, // 금강보행교 북측
        { lat: 36.4800, lng: 127.2890 }, // 이응다리 원형전망대
      ],
      healingPoints: [
        {
          title: '세종호수공원 수상무대섬 물빛데크',
          locationName: '세종시 연기면 세종호수공원 중앙',
          description: '호수 한가운데 연꽃 모양 무대에서 잔잔한 수면을 보며 호흡을 가다듬습니다.',
          recommendedPace: '70 BPM',
          vibe: '고요한 평정'
        },
        {
          title: '금강보행교 이응다리 원형 전망대',
          locationName: '세종시 보람동 금강보행교(이응다리)',
          description: '금강 위를 원형으로 걷는 이응다리 위에서 반짝이는 세종 야경을 내려다봅니다.',
          recommendedPace: '75 BPM',
          vibe: '탁 트인 시야'
        },
        {
          title: '국립세종수목원 야간 숲바람길',
          locationName: '세종시 수목원로 세종수목원 입구길',
          description: '풀내음과 꽃향기가 실려오는 숲길에서 마음에 깃든 평화를 만끽합니다.',
          recommendedPace: '72 BPM',
          vibe: '자연 치유'
        }
      ]
    }
  },

  // --- 경기도 ---
  {
    regionKeywords: ['수원', '광교', '영통', '장안', '권선', '팔달', '화성행궁'],
    city: '경기도 수원시',
    district: '영통구·팔달구',
    center: { lat: 37.2838, lng: 127.0583 },
    zoom: 14,
    landmarks: {
      name: '광교호수공원 어반레비 & 수원화성 성곽 야경길',
      description: '아름다운 원천호수와 신대호수를 잇는 어반레비 데크와 유네스코 수원화성의 은은한 야경',
      sceneryType: 'night_park',
      path: [
        { lat: 37.2810, lng: 127.0540 },
        { lat: 37.2838, lng: 127.0583 },
        { lat: 37.2870, lng: 127.0630 },
        { lat: 37.2910, lng: 127.0680 },
        { lat: 37.2950, lng: 127.0730 },
      ],
      healingPoints: [
        {
          title: '광교호수공원 어반레비 수변데크',
          locationName: '경기 수원시 영통구 광교호수공원로',
          description: '호수 위에 떠 있는 듯한 데크로드를 걸으며 귓가에 흐르는 음악에 몰입합니다.',
          recommendedPace: '72 BPM',
          vibe: '감성 충만'
        },
        {
          title: '프라이부르크 전망대 달빛 포인트',
          locationName: '경기 수원시 영통구 하동 광교호수전망대',
          description: '호수 전체가 내려다보이는 벤치에서 밤의 정취를 느끼며 마음을 비웁니다.',
          recommendedPace: '74 BPM',
          vibe: '비움과 안정'
        },
        {
          title: '신대호수 조용한 숲 산책로',
          locationName: '경기 수원시 영통구 이의동 신대호수 숲길',
          description: '한적한 수풀 길을 걸으며 따뜻한 평온으로 산책을 매듭짓습니다.',
          recommendedPace: '70 BPM',
          vibe: '포근한 위안'
        }
      ]
    }
  },
  {
    regionKeywords: ['성남', '분당', '판교', '정자', '서현', '야탑', '수내', '탄천', '율동'],
    city: '경기도 성남시',
    district: '분당구',
    center: { lat: 37.3827, lng: 127.1189 },
    zoom: 14,
    landmarks: {
      name: '분당 율동공원 호숫길 & 탄천 수변 힐링로',
      description: '율동공원 번지점프대 앞 넓은 호수와 탄천을 따라 길게 뻗은 자작나무 산책로',
      sceneryType: 'river_trail',
      path: [
        { lat: 37.3750, lng: 127.1150 },
        { lat: 37.3790, lng: 127.1170 },
        { lat: 37.3827, lng: 127.1189 },
        { lat: 37.3870, lng: 127.1220 },
        { lat: 37.3920, lng: 127.1260 },
      ],
      healingPoints: [
        {
          title: '탄천 징검다리 억새 쉼터',
          locationName: '경기 성남시 분당구 정자동 탄천변',
          description: '맑은 개천물 소리와 자작나무 잎 소리를 들으며 차분히 걸음을 시작합니다.',
          recommendedPace: '74 BPM',
          vibe: '상쾌한 걸음'
        },
        {
          title: '율동공원 호수 갈대밭 전망데크',
          locationName: '경기 성남시 분당구 율동공원 호수변',
          description: '호수면에 반사되는 달빛을 보며 마음에 깃든 번뇌를 비워냅니다.',
          recommendedPace: '72 BPM',
          vibe: '내면과의 대화'
        },
        {
          title: '중앙공원 돌마진입로 숲길',
          locationName: '경기 성남시 분당구 수내동 중앙공원 오솔길',
          description: '포근한 나무 그늘 아래에서 새로운 내일을 준비하는 활력을 얻습니다.',
          recommendedPace: '70 BPM',
          vibe: '회복과 안정'
        }
      ]
    }
  },
  {
    regionKeywords: ['고양', '일산', '화정', '행신', '원흥', '삼송', '킨텍스', '호수공원'],
    city: '경기도 고양시',
    district: '일산동구·서구',
    center: { lat: 37.6584, lng: 126.7645 },
    zoom: 14,
    landmarks: {
      name: '일산호수공원 달맞이섬 & 전통정원 숲길',
      description: '동양 최대 인공호수의 달맞이섬 월파정과 백마교를 잇는 고즈넉한 밤 산책로',
      sceneryType: 'night_park',
      path: [
        { lat: 37.6530, lng: 126.7600 },
        { lat: 37.6555, lng: 126.7620 },
        { lat: 37.6584, lng: 126.7645 },
        { lat: 37.6620, lng: 126.7680 },
        { lat: 37.6660, lng: 126.7720 },
      ],
      healingPoints: [
        {
          title: '달맞이섬 월파정 조망 벤치',
          locationName: '경기 고양시 일산동구 장항동 일산호수공원 달맞이섬',
          description: '호수 한가운데 떠 있는 정자에서 물빛을 바라보며 호흡을 가다듬습니다.',
          recommendedPace: '70 BPM',
          vibe: '고즈넉한 쉼'
        },
        {
          title: '호수공원 메타세쿼이아길',
          locationName: '경기 고양시 일산동구 호수로 숲길',
          description: '높게 솟은 나무숲 사이로 스며드는 밤공기를 마시며 마음을 비웁니다.',
          recommendedPace: '72 BPM',
          vibe: '자연의 위로'
        },
        {
          title: '한울광장 야경 수변스탠드',
          locationName: '경기 고양시 일산서구 호수공원 한울광장',
          description: '시원한 호수바람 속에서 긍정적인 생각과 용기를 채웁니다.',
          recommendedPace: '74 BPM',
          vibe: '새로운 에너지'
        }
      ]
    }
  },
  {
    regionKeywords: ['경기', '경기도', '부천', '안양', '용인', '남양주', '화성', '평택', '의정부', '시흥', '파주', '김포', '광명', '하남', '군포', '오산', '이천', '안성', '의왕', '양평', '가평'],
    city: '경기도',
    district: '경기도',
    center: { lat: 37.4138, lng: 127.5183 },
    zoom: 13,
    landmarks: {
      name: '경기 호수 & 생태천변 야간 산책로',
      description: '도시와 자연이 조화롭게 어우러진 수변 공원과 숲길을 따라 걷는 편안한 힐링 코스',
      sceneryType: 'night_park',
      path: [
        { lat: 37.4080, lng: 127.5120 },
        { lat: 37.4110, lng: 127.5150 },
        { lat: 37.4138, lng: 127.5183 },
        { lat: 37.4170, lng: 127.5220 },
        { lat: 37.4200, lng: 127.5260 },
      ],
      healingPoints: [
        {
          title: '수변 생태공원 초입 숨터',
          locationName: '경기 생태공원 산책로 입구',
          description: '맑은 바람을 깊게 들이마시며 묵은 피로와 긴장을 내려놓습니다.',
          recommendedPace: '72 BPM',
          vibe: '마음 이완'
        },
        {
          title: '달빛 호수 전망 벤치',
          locationName: '경기 수변공원 전망데크',
          description: '은은한 조명과 풀벌레 소리를 들으며 마음에 쉼을 줍니다.',
          recommendedPace: '74 BPM',
          vibe: '사색과 정리'
        },
        {
          title: '숲속 쉼터 오솔길',
          locationName: '경기 둘레길 연결로',
          description: '차분한 음악과 함께 내일을 위한 활력을 얻습니다.',
          recommendedPace: '70 BPM',
          vibe: '평온한 안식'
        }
      ]
    }
  },

  // --- 제주특별자치도 ---
  {
    regionKeywords: ['제주', '제주시', '서귀포', '애월', '한림', '성산', '조천', '구좌', '표선', '안덕', '중문', '탑동', '용두암', '협재', '함덕'],
    city: '제주특별자치도',
    district: '서귀포시·제주시',
    center: { lat: 33.2405, lng: 126.5645 },
    zoom: 14,
    landmarks: {
      name: '서귀포 칠십리 해안길 & 탑동 밤바다길',
      description: '남쪽 푸른 바다의 파도 소리와 밤안개가 마음의 상처를 부드럽게 어루만져 주는 제주 명소',
      sceneryType: 'quiet_sea',
      path: [
        { lat: 33.2380, lng: 126.5580 }, // 천지연폭포 입구
        { lat: 33.2405, lng: 126.5645 }, // 새연교 입구
        { lat: 33.2430, lng: 126.5700 }, // 칠십리시공원
        { lat: 33.2460, lng: 126.5760 }, // 자구리공원 해안데크
        { lat: 33.2490, lng: 126.5820 }, // 소정방폭포 방면
      ],
      healingPoints: [
        {
          title: '새연교 새섬 보행데크 초입',
          locationName: '제주 서귀포시 서홍동 새연교 입구',
          description: '화려한 돛단배 모양 새연교 조명을 보며 따뜻한 제주 바닷바람을 맞이합니다.',
          recommendedPace: '68 BPM',
          vibe: '이국적인 설렘'
        },
        {
          title: '자구리해안 섶섬 조망 쉼터',
          locationName: '제주 서귀포시 서귀동 자구리문화예술공원',
          description: '검은 현무암에 부서지는 하얀 파도 거품을 보며 가슴속 슬픔을 씻어냅니다.',
          recommendedPace: '72 BPM',
          vibe: '깊은 정화'
        },
        {
          title: '이중섭거리 고즈넉한 돌담길',
          locationName: '제주 서귀포시 서귀동 이중섭문화거리',
          description: '은은한 감성 조명이 켜진 돌담길을 걸으며 따스한 온기를 품에 안습니다.',
          recommendedPace: '70 BPM',
          vibe: '따뜻한 온기'
        }
      ]
    }
  },

  // --- 강원특별자치도 ---
  {
    regionKeywords: ['강원', '강릉', '속초', '춘천', '원주', '동해', '삼척', '평창', '정선', '양양', '경포', '안목', '소양강', '의암호'],
    city: '강원특별자치도',
    district: '강릉시·춘천시',
    center: { lat: 37.7915, lng: 128.8985 },
    zoom: 14,
    landmarks: {
      name: '강릉 경포호수 달빛길 & 안목 커피거리 밤바다',
      description: '다섯 개의 달이 뜬다는 경포호수의 솔숲과 동해 밤바다의 깊고 웅장한 파도소리길',
      sceneryType: 'quiet_sea',
      path: [
        { lat: 37.7980, lng: 128.8920 }, // 경포대 누각
        { lat: 37.7950, lng: 128.8950 }, // 경포가시연습지
        { lat: 37.7915, lng: 128.8985 }, // 경포호수 중앙 광장
        { lat: 37.7880, lng: 128.9030 }, // 솔향기 숲길
        { lat: 37.7840, lng: 128.9080 }, // 안목해변 커피거리
      ],
      healingPoints: [
        {
          title: '경포호수 솔숲 오솔길 초입',
          locationName: '강원 강릉시 저동 경포호수 둘레길',
          description: '솔잎 향기가 가득한 호숫가를 걸으며 맑은 동해 공기를 폐부 깊숙이 채웁니다.',
          recommendedPace: '70 BPM',
          vibe: '솔잎 힐링'
        },
        {
          title: '경포해변 야간 목재데크로드',
          locationName: '강원 강릉시 강문동 경포해수욕장 중앙',
          description: '거칠게 몰아치는 푸른 동해 파도를 보며 맺힌 마음을 시원하게 터뜨립니다.',
          recommendedPace: '75 BPM',
          vibe: '시원한 해방감'
        },
        {
          title: '안목항 방파제 등대 쉼터',
          locationName: '강원 강릉시 견소동 안목해변 커피거리',
          description: '은은한 커피 향과 등대 불빛 아래에서 편안하게 걸음을 정리합니다.',
          recommendedPace: '72 BPM',
          vibe: '포근한 마무리'
        }
      ]
    }
  },

  // --- 충청남·북도 ---
  {
    regionKeywords: ['충북', '충남', '청주', '천안', '아산', '충주', '제천', '공주', '서산', '당진', '보령', '논산', '무심천', '천호지'],
    city: '충청도',
    district: '천안시·청주시',
    center: { lat: 36.8151, lng: 127.1139 },
    zoom: 14,
    landmarks: {
      name: '천안 천호지 단대호수 야경길 & 청주 무심천변',
      description: '단대호수 물결에 비친 화려한 카페 조명과 무심천의 시원한 벚꽃 둑길 산책로',
      sceneryType: 'night_park',
      path: [
        { lat: 36.8320, lng: 127.1700 },
        { lat: 36.8350, lng: 127.1730 },
        { lat: 36.8380, lng: 127.1770 },
        { lat: 36.8410, lng: 127.1810 },
        { lat: 36.8440, lng: 127.1850 },
      ],
      healingPoints: [
        {
          title: '단대호수 수변 산책데크',
          locationName: '충남 천안시 동남구 안서동 천호지',
          description: '호수 둘레를 따라 부드럽게 이어지는 데크를 걸으며 마음을 가다듬습니다.',
          recommendedPace: '72 BPM',
          vibe: '낭만적인 걸음'
        },
        {
          title: '현수교 러브브릿지 야경 쉼터',
          locationName: '충남 천안시 안서동 천호지 중앙교각',
          description: '호수 위에 반사되는 야경을 보며 마음속 응어리를 조용히 녹여냅니다.',
          recommendedPace: '74 BPM',
          vibe: '감정 정화'
        },
        {
          title: '버드나무 쉼터 달빛 벤치',
          locationName: '충남 천안시 동남구 천호지공원 숲길',
          description: '시원한 바람 속에서 차분하게 생각을 정리합니다.',
          recommendedPace: '70 BPM',
          vibe: '평온과 휴식'
        }
      ]
    }
  },

  // --- 전라남·북도 ---
  {
    regionKeywords: ['전남', '전북', '전주', '여수', '순천', '군산', '익산', '목포', '나주', '남원', '광양', '돌산', '오동도', '순천만', '덕진공원', '한옥마을'],
    city: '전라도',
    district: '전주시·여수시·순천시',
    center: { lat: 35.8242, lng: 127.1480 },
    zoom: 14,
    landmarks: {
      name: '여수 밤바다 종포해양공원 & 전주 덕진공원 연화교',
      description: '낭만포차와 돌산대교의 황홀한 야경, 고즈넉한 전주 한옥마을 돌담길의 감성 코스',
      sceneryType: 'quiet_sea',
      path: [
        { lat: 34.7430, lng: 127.7420 }, // 하멜등대
        { lat: 34.7400, lng: 127.7460 }, // 종포해양공원
        { lat: 34.7370, lng: 127.7500 }, // 이순신광장
        { lat: 34.7340, lng: 127.7540 }, // 돌산대교 남단
        { lat: 34.7310, lng: 127.7580 }, // 돌산공원 케이블카
      ],
      healingPoints: [
        {
          title: '하멜등대 붉은 불빛 수변길',
          locationName: '전남 여수시 종화동 하멜등대 앞',
          description: '선명한 붉은 등대와 돌산대교 야경을 마주하며 낭만적인 위로를 받습니다.',
          recommendedPace: '70 BPM',
          vibe: '낭만과 해방감'
        },
        {
          title: '종포해양공원 버스킹 광장',
          locationName: '전남 여수시 중앙동 여수밤바다 해안산책로',
          description: '멀리서 들려오는 노래와 파도 소리를 들으며 마음의 상처를 달랩니다.',
          recommendedPace: '74 BPM',
          vibe: '음악 치유'
        },
        {
          title: '돌산공원 전망대 야경 포인트',
          locationName: '전남 여수시 돌산읍 돌산공원 정상',
          description: '찬란하게 빛나는 여수 앞바다를 내려다보며 희망찬 발걸음을 다짐합니다.',
          recommendedPace: '72 BPM',
          vibe: '희망과 회복'
        }
      ]
    }
  },

  // --- 경상남·북도 ---
  {
    regionKeywords: ['경남', '경북', '포항', '창원', '김해', '진주', '경주', '구미', '안동', '양산', '거제', '통영', '영일대', '보문호수', '용지호수'],
    city: '경상도',
    district: '창원시·포항시·경주시',
    center: { lat: 35.2285, lng: 128.6811 },
    zoom: 14,
    landmarks: {
      name: '포항 영일대 해상누각 & 창원 용지호수 달빛길',
      description: '바다 위에 떠 있는 영일교 해상누각과 포스코의 웅장한 야경, 용지호수의 낭만 코스',
      sceneryType: 'quiet_sea',
      path: [
        { lat: 36.0520, lng: 129.3780 },
        { lat: 36.0560, lng: 129.3820 },
        { lat: 36.0600, lng: 129.3860 },
        { lat: 36.0640, lng: 129.3900 },
        { lat: 36.0680, lng: 129.3940 },
      ],
      healingPoints: [
        {
          title: '영일대 해수욕장 백사장 초입',
          locationName: '경북 포항시 북구 두호동 영일대해수욕장',
          description: '영일만 바다에서 불어오는 밤바람을 맞으며 차분하게 호흡을 정리합니다.',
          recommendedPace: '72 BPM',
          vibe: '시원한 환기'
        },
        {
          title: '영일교 해상누각 전망데크',
          locationName: '경북 포항시 북구 영일대 누각 중앙',
          description: '바다 한가운데 세워진 누각 난간에서 밤바다의 깊은 침묵을 마주합니다.',
          recommendedPace: '70 BPM',
          vibe: '깊은 사색'
        },
        {
          title: '환호공원 스페이스워크 진입 솔숲길',
          locationName: '경북 포항시 북구 환호동 환호공원 오솔길',
          description: '소나무 향기 속에서 편안한 마음으로 산책을 매듭짓습니다.',
          recommendedPace: '74 BPM',
          vibe: '평온한 안식'
        }
      ]
    }
  }
];

/**
 * 사용자가 입력한 지역 문자열(예: '서울 강남구', '대전 유성구', '대구', '수원', '제주' 등)을
 * 분석하여 가장 적합한 실제 지리 마스터 데이터(위경도 및 랜드마크)를 반환
 */
export function matchKoreanGeoData(userRegionInput: string): KoreanGeoData {
  if (!userRegionInput || userRegionInput.trim().length === 0) {
    return KOREAN_GEO_DATABASE[0]; // 기본 해운대
  }

  const normalized = userRegionInput.trim().toLowerCase();

  // 1. 키워드 정확 일치 검색
  for (const geo of KOREAN_GEO_DATABASE) {
    for (const kw of geo.regionKeywords) {
      if (normalized.includes(kw.toLowerCase())) {
        return geo;
      }
    }
  }

  // 2. 단어 토큰 부분 일치 검색
  const tokens = normalized.split(/\s+/).filter(t => t.length >= 2);
  for (const token of tokens) {
    for (const geo of KOREAN_GEO_DATABASE) {
      if (geo.city.toLowerCase().includes(token) || geo.district.toLowerCase().includes(token)) {
        return geo;
      }
      for (const kw of geo.regionKeywords) {
        if (kw.toLowerCase().includes(token) || token.includes(kw.toLowerCase())) {
          return geo;
        }
      }
    }
  }

  // 3. 매칭되지 않을 경우 대한민국 기본 (서울 또는 사용자가 입력한 이름 기반 중심점) 반환
  return KOREAN_GEO_DATABASE[3]; // 서울 마포/한강
}

/**
 * 사용자 프로필에 맞춰 실제 지역 좌표가 반영된 완전한 WalkCourse 객체 생성
 */
export function buildRegionalWalkCourse(
  userRegion: string,
  preferredTime: TimeSlot = 'chook_si',
  exactAge: number = 27,
  nickname: string = '산책자'
): WalkCourse {
  const geo = matchKoreanGeoData(userRegion);
  const displayRegion = userRegion.trim() || geo.district || geo.city;

  const bgThemeMap: Record<SceneryPreference, { bg: string; color: string }> = {
    quiet_sea: { bg: 'bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900', color: 'from-cyan-950 via-slate-900 to-indigo-950' },
    river_trail: { bg: 'bg-gradient-to-br from-slate-950 via-teal-950 to-slate-900', color: 'from-slate-950 via-teal-950 to-slate-900' },
    night_park: { bg: 'bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900', color: 'from-indigo-950 via-slate-900 to-sky-950' },
    cozy_alley: { bg: 'bg-gradient-to-br from-slate-950 via-amber-950 to-slate-900', color: 'from-amber-950 via-slate-900 to-slate-900' },
    forest_path: { bg: 'bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900', color: 'from-emerald-950 via-slate-900 to-slate-900' }
  };

  const theme = bgThemeMap[geo.landmarks.sceneryType] || bgThemeMap.quiet_sea;

  return {
    id: `course_geo_${geo.district.replace(/[^a-zA-Z0-9]/g, '_')}_${Date.now()}`,
    title: `${displayRegion} ${geo.landmarks.name}`,
    region: displayRegion,
    locationDetail: `${displayRegion} 중심 산책로 → ${geo.landmarks.healingPoints[1]?.locationName.split(' ').slice(-2).join(' ') || '쉼터'} → 전망 벤치`,
    sceneryType: geo.landmarks.sceneryType,
    distanceKm: 3.2,
    durationMin: 45,
    suitableMoods: ['breakup_sadness', 'lonely_empty', 'calm_comfort', 'deep_thinking', 'joyful_walk', 'hopeful_step'],
    description: `${displayRegion}의 아름다운 밤 풍경 속에서 ${nickname}님의 지친 마음을 다독이는 ${exactAge}세 맞춤형 치유 코스입니다. ${geo.landmarks.description}`,
    themeColor: theme.color,
    bgGradient: theme.bg,
    center: geo.center,
    zoom: geo.zoom,
    pathCoordinates: geo.landmarks.path,
    recommendedTime: formatKoreanTimeSlot(preferredTime),
    healingPoints: geo.landmarks.healingPoints.map((pt, idx) => ({
      pointNumber: idx + 1,
      title: pt.title,
      locationName: pt.locationName,
      coordinates: geo.landmarks.path[idx * 2] || geo.landmarks.path[idx] || geo.center,
      description: pt.description,
      recommendedPace: pt.recommendedPace,
      vibe: pt.vibe
    }))
  };
}
