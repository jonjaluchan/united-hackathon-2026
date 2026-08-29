/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { BottomNav, ScreenTab } from './components/BottomNav';
import { HomeScreen } from './components/HomeScreen';
import { ProfileScreen } from './components/ProfileScreen';
import { MoodScreen } from './components/MoodScreen';
import { PlayerScreen } from './components/PlayerScreen';
import { SavedPlaylistsScreen } from './components/SavedPlaylistsScreen';
import { WalkMapScreen } from './components/WalkMapScreen';
import { MiniPlayer } from './components/MiniPlayer';
import { OnboardingModal } from './components/OnboardingModal';

import { UserProfile, WalkCourse, Playlist, MoodType } from './types';
import { 
  getUserProfile, 
  saveUserProfile, 
  getSavedPlaylists, 
  savePlaylist, 
  deletePlaylist,
  isOnboardingCompleted,
  setOnboardingCompleted,
  DEFAULT_USER_PROFILE 
} from './services/storage';
import { 
  PRESET_WALK_COURSES, 
  generatePersonalizedRecommendation 
} from './services/recommendationEngine';
import { ambientAudio } from './services/audioSynthesizer';

export default function App() {
  // 1. 네비게이션 탭 상태 (PRD 5개 화면: 홈, 오늘의 기분, 노래/플레이어, 보관함, 프로필)
  const [currentTab, setCurrentTab] = useState<ScreenTab>('home');

  // 2. 사용자 프로필 상태 (PRD 저장 데이터: 거주 지역, 나이대, 시간대, 그날의 기분)
  const [userProfile, setUserProfile] = useState<UserProfile>(DEFAULT_USER_PROFILE);

  // 3. 현재 활성화된 산책 코스 및 플레이리스트 (기본값: PRD 27세 해운대 밤바다 이별 치유 코스)
  const initialData = generatePersonalizedRecommendation(
    DEFAULT_USER_PROFILE,
    'breakup_sadness',
    'midnight'
  );
  const [currentCourse, setCurrentCourse] = useState<WalkCourse>(initialData.course);
  const [currentPlaylist, setCurrentPlaylist] = useState<Playlist>(initialData.playlist);

  // 4. 저장된 플레이리스트 보관함 목록
  const [savedPlaylists, setSavedPlaylists] = useState<Playlist[]>([]);

  // 5. 앰비언트 밤바다 파도 소리 상태
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // 6. 첫 방문 시 프로필 정보 입력 모달(온보딩) 노출 상태
  const [showOnboarding, setShowOnboarding] = useState(false);

  // 초기 데이터 로드 (LocalStorage 및 Firebase 연동부)
  useEffect(() => {
    async function initData() {
      const loadedProfile = await getUserProfile();
      setUserProfile(loadedProfile);

      // 사용자의 저장된 프로필에 맞는 코스와 플레이리스트로 초기화
      const profileRec = generatePersonalizedRecommendation(
        loadedProfile,
        'breakup_sadness',
        loadedProfile.preferredTime || 'midnight'
      );
      setCurrentCourse(profileRec.course);
      setCurrentPlaylist(profileRec.playlist);

      // 온보딩 완료 여부 확인 -> 완료되지 않았으면 모달 노출
      const completed = isOnboardingCompleted();
      if (!completed) {
        setShowOnboarding(true);
      }

      const loadedPlaylists = await getSavedPlaylists();
      if (loadedPlaylists.length === 0) {
        // 첫 방문 시 프로필 추천 플레이리스트를 보관함에 샘플로 등록
        await savePlaylist(profileRec.playlist);
        setSavedPlaylists([profileRec.playlist]);
      } else {
        setSavedPlaylists(loadedPlaylists);
      }
    }
    initData();
  }, []);

  // 온보딩 프로필 입력 완료 핸들러
  const handleOnboardingComplete = async (completedProfile: UserProfile) => {
    setUserProfile(completedProfile);
    await saveUserProfile(completedProfile);
    setOnboardingCompleted(true);
    setShowOnboarding(false);

    // 완료된 프로필 정보로 기본 추천 코스 및 플레이리스트 새로고침
    const newRec = generatePersonalizedRecommendation(
      completedProfile,
      'breakup_sadness',
      completedProfile.preferredTime || 'midnight'
    );
    setCurrentCourse(newRec.course);
    setCurrentPlaylist(newRec.playlist);
  };

  // 앰비언트 파도 소리 토글 핸들러
  const handleToggleAmbient = () => {
    setIsAmbientPlaying(prev => {
      const next = !prev;
      if (next) {
        ambientAudio.startAmbient(currentPlaylist.ambientSoundType || 'ocean_wave');
      } else {
        ambientAudio.stopAmbient();
      }
      return next;
    });
  };

  // 홈에서 빠른 산책 시작 클릭 시
  const handleStartQuickWalk = (mood: MoodType) => {
    const result = generatePersonalizedRecommendation(
      userProfile,
      mood,
      userProfile.preferredTime || 'midnight'
    );
    setCurrentCourse(result.course);
    setCurrentPlaylist(result.playlist);
    setIsMusicPlaying(true);
    setIsAmbientPlaying(true);
    ambientAudio.startAmbient(result.playlist.ambientSoundType || 'ocean_wave');
    setCurrentTab('player');
  };

  // 특정 코스 선택 시
  const handleSelectCourse = (course: WalkCourse) => {
    const result = generatePersonalizedRecommendation(
      userProfile,
      'breakup_sadness',
      userProfile.preferredTime || 'midnight'
    );
    setCurrentCourse(course);
    setCurrentPlaylist({ ...result.playlist, courseId: course.id, courseTitle: course.title });
    setIsMusicPlaying(true);
    setIsAmbientPlaying(true);
    ambientAudio.startAmbient('ocean_wave');
    setCurrentTab('player');
  };

  // 오늘의 기분 화면에서 맞춤 생성 완료 시
  const handleRecommendationGenerated = async (course: WalkCourse, playlist: Playlist) => {
    setCurrentCourse(course);
    setCurrentPlaylist(playlist);
    setIsMusicPlaying(true);
    setIsAmbientPlaying(true);
    ambientAudio.startAmbient(playlist.ambientSoundType || 'ocean_wave');

    // 새로 생성된 플레이리스트 보관함 자동 동기화
    await savePlaylist(playlist);
    const updated = await getSavedPlaylists();
    setSavedPlaylists(updated);

    setCurrentTab('player');
  };

  // 보관함에서 특정 플레이리스트 선택 시 재생
  const handlePlaySavedPlaylist = (course: WalkCourse, playlist: Playlist) => {
    setCurrentCourse(course);
    setCurrentPlaylist(playlist);
    setIsMusicPlaying(true);
    setIsAmbientPlaying(true);
    ambientAudio.startAmbient(playlist.ambientSoundType || 'ocean_wave');
    setCurrentTab('player');
  };

  // 프로필 저장 핸들러
  const handleSaveProfile = async (profile: UserProfile) => {
    setUserProfile(profile);
    await saveUserProfile(profile);

    // 변경된 프로필 정보로 기본 추천 코스 및 플레이리스트 즉시 새로고침
    const newRec = generatePersonalizedRecommendation(
      profile,
      'breakup_sadness',
      profile.preferredTime || 'midnight'
    );
    setCurrentCourse(newRec.course);
    setCurrentPlaylist(newRec.playlist);
  };

  // 플레이리스트 삭제 핸들러
  const handleDeletePlaylist = async (playlistId: string) => {
    await deletePlaylist(playlistId);
    setSavedPlaylists(prev => prev.filter(p => p.id !== playlistId));
  };

  // 플레이리스트 정보 업데이트 (즐겨찾기/메모 등)
  const handleUpdatePlaylist = async (updated: Playlist) => {
    setCurrentPlaylist(updated);
    await savePlaylist(updated);
    const refreshed = await getSavedPlaylists();
    setSavedPlaylists(refreshed);
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center font-sans text-slate-100 selection:bg-teal-500 selection:text-white">
      <div className="w-full max-w-[430px] h-[100dvh] sm:h-[850px] sm:max-h-[95vh] sm:rounded-[40px] bg-slate-950 flex flex-col relative shadow-2xl sm:border-[8px] border-slate-800 overflow-hidden transform-gpu">
        {/* 상단 네비게이션 헤더 */}
        <Navbar
          userProfile={userProfile}
          isAmbientPlaying={isAmbientPlaying}
          onToggleAmbient={handleToggleAmbient}
          onNavigateProfile={() => setCurrentTab('profile')}
          onNavigateHome={() => setCurrentTab('home')}
        />

        {/* 메인 화면 컨테이너 */}
        <main className="flex-1 w-full overflow-y-auto overflow-x-hidden px-4 py-5 pb-24">
          {currentTab === 'home' && (
            <HomeScreen
              userProfile={userProfile}
              onStartQuickWalk={handleStartQuickWalk}
              onSelectCourse={handleSelectCourse}
              onNavigateMood={() => setCurrentTab('mood')}
              onNavigateProfile={() => setCurrentTab('profile')}
              onNavigateMap={(course) => {
                if (course) setCurrentCourse(course);
                setCurrentTab('map');
              }}
              onSelectPlaylist={(pl) => {
                const course = PRESET_WALK_COURSES.find(c => c.id === pl.courseId) || PRESET_WALK_COURSES[0];
                handlePlaySavedPlaylist(course, pl);
              }}
            />
          )}

          {currentTab === 'map' && (
            <WalkMapScreen
              userProfile={userProfile}
              currentCourse={currentCourse}
              onSelectCourse={(course) => {
                setCurrentCourse(course);
              }}
              onStartWalkWithCourse={(course) => {
                handleSelectCourse(course);
              }}
              onNavigateProfile={() => setCurrentTab('profile')}
              isPlayingMusic={isMusicPlaying}
            />
          )}

          {currentTab === 'mood' && (
            <MoodScreen
              userProfile={userProfile}
              initialMood={currentPlaylist.mood || 'breakup_sadness'}
              onRecommendationGenerated={handleRecommendationGenerated}
            />
          )}

          {currentTab === 'player' && (
            <PlayerScreen
              course={currentCourse}
              playlist={currentPlaylist}
              onUpdatePlaylist={handleUpdatePlaylist}
              onNavigateMood={() => setCurrentTab('mood')}
            />
          )}

          {currentTab === 'archive' && (
            <SavedPlaylistsScreen
              savedPlaylists={savedPlaylists}
              onPlaySavedPlaylist={handlePlaySavedPlaylist}
              onDeletePlaylist={handleDeletePlaylist}
              onNavigateMood={() => setCurrentTab('mood')}
            />
          )}

          {currentTab === 'profile' && (
            <ProfileScreen
              initialProfile={userProfile}
              onSaveProfile={handleSaveProfile}
              onOpenOnboarding={() => setShowOnboarding(true)}
            />
          )}
        </main>

        {/* 플레이어 화면 외에서 재생 중일 때 하단에 플로팅되는 미니 플레이어 */}
        {currentTab !== 'player' && isMusicPlaying && (
          <MiniPlayer
            track={currentPlaylist.tracks[0]}
            course={currentCourse}
            isPlaying={isMusicPlaying}
            onTogglePlay={() => setIsMusicPlaying(!isMusicPlaying)}
            onExpand={() => setCurrentTab('player')}
          />
        )}

        {/* 하단 탭 바 (5개 화면 탭) */}
        <BottomNav
          currentTab={currentTab}
          onSelectTab={setCurrentTab}
          isPlayingMusic={isMusicPlaying}
        />

        {/* 처음 방문 시 또는 입력창 다시 보기 클릭 시 프로필 정보 입력 모달 */}
        {showOnboarding && (
          <OnboardingModal
            initialProfile={userProfile}
            onComplete={handleOnboardingComplete}
            onClose={() => setShowOnboarding(false)}
          />
        )}
      </div>
    </div>
  );
}
