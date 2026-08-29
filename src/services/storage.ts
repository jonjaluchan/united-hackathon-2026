/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UserProfile, Playlist, MoodType } from '../types';

// ============================================================================
// 💡 초보 개발자를 위한 유지보수 가이드 (Storage & Firebase 통합 안내)
//
// 현재 이 파일은 LocalStorage를 사용하여 브라우저에서 즉시 동작하도록 구현되어 있습니다.
// 향후 Firebase Auth 및 Cloud Firestore를 연동할 때 아래 TODO 주석 위치에
// 해당 Firebase SDK 코드를 배치하면 됩니다.
// ============================================================================

const STORAGE_KEYS = {
  PROFILE: 'soundstep_user_profile',
  PLAYLISTS: 'soundstep_saved_playlists',
  RECENT_MOOD: 'soundstep_recent_mood',
  ACTIVE_SESSION: 'soundstep_active_session',
  ONBOARDING_COMPLETED: 'soundstep_onboarding_completed',
};

/** 기본 사용자 프로필 (PRD 시나리오: 27세 남성 / 부산 해운대 거주 / 심야 산책) */
export const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'user_default_27_haeundae',
  nickname: '밤바다 산책자',
  region: '부산광역시 해운대구',
  ageGroup: '20s_mid_late',
  exactAge: 27,
  preferredTime: 'midnight',
  sceneryPreference: 'quiet_sea',
  statusMessage: '밤바다 파도 소리에 마음을 기대어 걷는 중',
  updatedAt: new Date().toISOString(),
};

// ============================================================================
// 1. 프로필 관련 저장소 함수 (Profile Service)
// ============================================================================

/**
 * 사용자 프로필 불러오기
 */
export async function getUserProfile(): Promise<UserProfile> {
  // --------------------------------------------------------------------------
  // TODO: [Firebase Firestore 연동 시]
  // 1. const user = auth.currentUser;
  // 2. if (!user) return DEFAULT_USER_PROFILE;
  // 3. const docRef = doc(firestore, 'users', user.uid);
  // 4. const docSnap = await getDoc(docRef);
  // 5. if (docSnap.exists()) return docSnap.data() as UserProfile;
  // --------------------------------------------------------------------------

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    if (!raw) {
      // 초기 로드 시 기본값 저장
      await saveUserProfile(DEFAULT_USER_PROFILE);
      return DEFAULT_USER_PROFILE;
    }
    return JSON.parse(raw) as UserProfile;
  } catch (error) {
    console.error('[SoundStep] 프로필 로드 실패:', error);
    return DEFAULT_USER_PROFILE;
  }
}

/**
 * 사용자 프로필 저장하기
 * PRD 저장 데이터: 거주 지역, 나이대, 시간대, 그날의 기분 등
 */
export async function saveUserProfile(profile: UserProfile): Promise<void> {
  // --------------------------------------------------------------------------
  // TODO: [Firebase Firestore 연동 시]
  // 1. const user = auth.currentUser;
  // 2. if (user) {
  //      await setDoc(doc(firestore, 'users', user.uid), {
  //        ...profile,
  //        updatedAt: serverTimestamp()
  //      }, { merge: true });
  //    }
  // --------------------------------------------------------------------------

  try {
    const updated = {
      ...profile,
      updatedAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(updated));
  } catch (error) {
    console.error('[SoundStep] 프로필 저장 실패:', error);
  }
}

/**
 * 최초 프로필 입력 온보딩 완료 여부 확인
 */
export function isOnboardingCompleted(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEYS.ONBOARDING_COMPLETED) === 'true';
  } catch {
    return false;
  }
}

/**
 * 온보딩 완료 처리
 */
export function setOnboardingCompleted(completed: boolean = true): void {
  try {
    localStorage.setItem(STORAGE_KEYS.ONBOARDING_COMPLETED, String(completed));
  } catch (error) {
    console.error('[SoundStep] 온보딩 상태 저장 실패:', error);
  }
}

// ============================================================================
// 2. 오늘의 기분 관련 저장소 함수 (Mood History)
// ============================================================================

/**
 * 최근 선택한 기분 저장
 */
export function saveRecentMood(mood: MoodType): void {
  // --------------------------------------------------------------------------
  // TODO: [Firebase Firestore 연동 시]
  // 1. const user = auth.currentUser;
  // 2. if (user) {
  //      await updateDoc(doc(firestore, 'users', user.uid), {
  //        lastMood: mood,
  //        lastMoodAt: serverTimestamp()
  //      });
  //    }
  // --------------------------------------------------------------------------

  try {
    localStorage.setItem(STORAGE_KEYS.RECENT_MOOD, mood);
  } catch (error) {
    console.error('[SoundStep] 기분 저장 실패:', error);
  }
}

/**
 * 최근 선택한 기분 불러오기
 */
export function getRecentMood(): MoodType {
  try {
    const mood = localStorage.getItem(STORAGE_KEYS.RECENT_MOOD) as MoodType;
    return mood || 'breakup_sadness';
  } catch {
    return 'breakup_sadness';
  }
}

// ============================================================================
// 3. 플레이리스트 및 산책 코스 보관함 (Playlist Archive)
// ============================================================================

/**
 * 저장된 플레이리스트 전체 목록 조회
 */
export async function getSavedPlaylists(): Promise<Playlist[]> {
  // --------------------------------------------------------------------------
  // TODO: [Firebase Firestore 연동 시]
  // 1. const user = auth.currentUser;
  // 2. if (!user) return [];
  // 3. const q = query(
  //      collection(firestore, 'users', user.uid, 'playlists'),
  //      orderBy('createdAt', 'desc')
  //    );
  // 4. const snapshot = await getDocs(q);
  // 5. return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })) as Playlist[];
  // --------------------------------------------------------------------------

  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PLAYLISTS);
    if (!raw) return [];
    return JSON.parse(raw) as Playlist[];
  } catch (error) {
    console.error('[SoundStep] 플레이리스트 목록 로드 실패:', error);
    return [];
  }
}

/**
 * 플레이리스트 저장 (신규 추가 또는 업데이트)
 */
export async function savePlaylist(playlist: Playlist): Promise<void> {
  // --------------------------------------------------------------------------
  // TODO: [Firebase Firestore 연동 시]
  // 1. const user = auth.currentUser;
  // 2. if (user) {
  //      const docRef = doc(firestore, 'users', user.uid, 'playlists', playlist.id);
  //      await setDoc(docRef, { ...playlist, savedAt: serverTimestamp() });
  //    }
  // --------------------------------------------------------------------------

  try {
    const current = await getSavedPlaylists();
    const existingIndex = current.findIndex(p => p.id === playlist.id);
    let updatedList: Playlist[];

    if (existingIndex >= 0) {
      updatedList = [...current];
      updatedList[existingIndex] = playlist;
    } else {
      updatedList = [playlist, ...current];
    }

    localStorage.setItem(STORAGE_KEYS.PLAYLISTS, JSON.stringify(updatedList));
  } catch (error) {
    console.error('[SoundStep] 플레이리스트 저장 실패:', error);
  }
}

/**
 * 플레이리스트 삭제
 */
export async function deletePlaylist(playlistId: string): Promise<void> {
  // --------------------------------------------------------------------------
  // TODO: [Firebase Firestore 연동 시]
  // 1. const user = auth.currentUser;
  // 2. if (user) {
  //      await deleteDoc(doc(firestore, 'users', user.uid, 'playlists', playlistId));
  //    }
  // --------------------------------------------------------------------------

  try {
    const current = await getSavedPlaylists();
    const filtered = current.filter(p => p.id !== playlistId);
    localStorage.setItem(STORAGE_KEYS.PLAYLISTS, JSON.stringify(filtered));
  } catch (error) {
    console.error('[SoundStep] 플레이리스트 삭제 실패:', error);
  }
}

// ============================================================================
// 4. Firebase Auth 로그인 / 회원가입 자리 (Authentication Placeholders)
// ============================================================================

/**
 * 구글/익명 로그인 핸들러 가이드
 */
export async function handleFirebaseSignIn(): Promise<void> {
  // --------------------------------------------------------------------------
  // TODO: [Firebase Auth 연동 시]
  // import { signInWithPopup, GoogleAuthProvider, signInAnonymously } from 'firebase/auth';
  //
  // try {
  //   const provider = new GoogleAuthProvider();
  //   const result = await signInWithPopup(auth, provider);
  //   console.log('로그인 성공:', result.user.displayName);
  // } catch (err) {
  //   console.error('로그인 에러:', err);
  // }
  // --------------------------------------------------------------------------
  console.log('[SoundStep] Firebase 로그인 TODO 자리입니다.');
}
