/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { 
  APIProvider, 
  Map, 
  AdvancedMarker, 
  Pin,
  InfoWindow,
  useMap,
  useMapsLibrary
} from '@vis.gl/react-google-maps';
import { 
  MapPin, 
  Navigation, 
  Footprints, 
  Clock, 
  Sparkles, 
  Layers, 
  Compass, 
  ZoomIn, 
  ZoomOut, 
  Maximize2,
  ExternalLink,
  Info,
  CheckCircle2
} from 'lucide-react';
import { WalkCourse, HealingPoint, Coordinates } from '../types';

interface WalkMapViewProps {
  course: WalkCourse;
  selectedPointIndex?: number;
  onSelectPoint?: (point: HealingPoint, index: number) => void;
  isPlaying?: boolean;
  stepCount?: number;
  heightClassName?: string;
  showControls?: boolean;
  className?: string;
}

// 지도 내 경로 Polyline을 렌더링하고 카메라 뷰포트를 자동 조절하는 보조 컴포넌트
const MapController: React.FC<{
  path: Coordinates[];
  center: Coordinates;
  zoom: number;
  strokeColor?: string;
  strokeWeight?: number;
}> = ({ path, center, zoom, strokeColor = '#2dd4bf', strokeWeight = 5 }) => {
  const map = useMap();
  const mapsLib = useMapsLibrary('maps');

  useEffect(() => {
    if (!map) return;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const googleMaps = (window as any).google?.maps;
    if (!googleMaps) return;

    if (path && path.length >= 2) {
      const googlePath = path.map(p => ({ lat: p.lat, lng: p.lng }));
      const polyline = new googleMaps.Polyline({
        path: googlePath,
        geodesic: true,
        strokeColor: strokeColor,
        strokeOpacity: 0.85,
        strokeWeight: strokeWeight,
        map: map,
      });

      // 경로에 맞춰 지도 뷰포트 자동 조절
      const bounds = new googleMaps.LatLngBounds();
      googlePath.forEach(pt => bounds.extend(pt));
      map.fitBounds(bounds, { top: 40, right: 40, bottom: 40, left: 40 });

      return () => {
        polyline.setMap(null);
      };
    } else if (center) {
      map.panTo(center);
      map.setZoom(zoom || 14);
    }
  }, [map, path, center.lat, center.lng, zoom, strokeColor, strokeWeight, mapsLib]);

  return null;
};

export const WalkMapView: React.FC<WalkMapViewProps> = ({
  course,
  selectedPointIndex,
  onSelectPoint,
  isPlaying = false,
  stepCount = 0,
  heightClassName = 'h-[360px] sm:h-[420px]',
  showControls = true,
  className = ''
}) => {
  const apiKey = (import.meta as unknown as { env: Record<string, string | undefined> }).env?.VITE_GOOGLE_MAPS_API_KEY || '';
  const [activePoint, setActivePoint] = useState<HealingPoint | null>(null);
  const [mapType, setMapType] = useState<'roadmap' | 'satellite' | 'hybrid'>('roadmap');
  const [useFallback, setUseFallback] = useState<boolean>(!apiKey);

  const center: Coordinates = course.center || 
    (course.healingPoints[0]?.coordinates) || 
    { lat: 35.1587, lng: 129.1604 };

  const pathCoordinates: Coordinates[] = (course.pathCoordinates && course.pathCoordinates.length > 0) ? course.pathCoordinates : [
    { lat: center.lat + 0.003, lng: center.lng - 0.004 },
    { lat: center.lat + 0.001, lng: center.lng - 0.001 },
    { lat: center.lat, lng: center.lng },
    { lat: center.lat - 0.002, lng: center.lng + 0.003 },
    { lat: center.lat - 0.004, lng: center.lng + 0.005 },
  ];

  // 실제 위경도 좌표를 SVG 캔버스 (500x350) 공간으로 투영하는 변환 함수
  const lats = pathCoordinates.map(p => p.lat);
  const lngs = pathCoordinates.map(p => p.lng);
  const minLat = Math.min(...lats);
  const maxLat = Math.max(...lats);
  const minLng = Math.min(...lngs);
  const maxLng = Math.max(...lngs);

  const latSpan = Math.max(maxLat - minLat, 0.002);
  const lngSpan = Math.max(maxLng - minLng, 0.002);

  const projectToSvg = (coord: Coordinates) => {
    // 경도: X축 (60 ~ 440)
    const x = 60 + ((coord.lng - minLng) / lngSpan) * 380;
    // 위도: Y축 (북쪽이 위이므로 역전, 80 ~ 270)
    const y = 270 - ((coord.lat - minLat) / latSpan) * 190;
    return { x, y };
  };

  const projectedPath = pathCoordinates.map(projectToSvg);
  const svgPathD = projectedPath.reduce((acc, pt, idx) => {
    return idx === 0 ? `M ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}` : `${acc} L ${pt.x.toFixed(1)} ${pt.y.toFixed(1)}`;
  }, '');

  // 보폭 시뮬레이션 기반 보행자 현재 위치 계산
  const walkerProgress = ((stepCount % 300) / 300);
  const pathIdx = Math.min(
    pathCoordinates.length - 2,
    Math.floor(walkerProgress * (pathCoordinates.length - 1))
  );
  const ptA = pathCoordinates[pathIdx] || center;
  const ptB = pathCoordinates[pathIdx + 1] || center;
  const subRatio = (walkerProgress * (pathCoordinates.length - 1)) - pathIdx;
  const walkerPos: Coordinates = {
    lat: ptA.lat + (ptB.lat - ptA.lat) * subRatio,
    lng: ptA.lng + (ptB.lng - ptA.lng) * subRatio
  };
  const walkerSvgPos = projectToSvg(walkerPos);

  const handleMarkerClick = (point: HealingPoint, index: number) => {
    setActivePoint(point);
    if (onSelectPoint) {
      onSelectPoint(point, index);
    }
  };

  return (
    <div className={`relative w-full rounded-3xl overflow-hidden border border-slate-800 bg-slate-950 shadow-2xl ${className}`}>
      {/* 상단 오버레이 정보 배지 */}
      <div className="absolute top-3 left-3 right-3 z-20 flex items-center justify-between pointer-events-none gap-2">
        <div className="bg-slate-950/85 backdrop-blur-md px-3 py-1.5 rounded-2xl border border-slate-800/80 text-xs text-slate-200 flex items-center gap-2 pointer-events-auto shadow-lg">
          <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="font-bold text-white tracking-tight">{course.region}</span>
          <span className="text-slate-500">|</span>
          <span className="text-teal-300 font-semibold">{course.distanceKm}km</span>
          <span className="text-slate-400">· 약 {course.durationMin}분</span>
        </div>

        {showControls && (
          <div className="flex items-center gap-1.5 pointer-events-auto">
            <button
              type="button"
              onClick={() => setMapType(prev => prev === 'roadmap' ? 'hybrid' : 'roadmap')}
              className="p-2 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800 text-slate-300 hover:text-white hover:bg-slate-900 transition-colors shadow-lg"
              title="지도/위성 전환"
            >
              <Layers className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setUseFallback(prev => !prev)}
              className="px-2.5 py-1 rounded-xl bg-slate-950/85 backdrop-blur-md border border-slate-800 text-[11px] font-medium text-slate-300 hover:text-teal-300 transition-colors shadow-lg"
              title="뷰 모드 전환"
            >
              {useFallback ? '🗺️ 구글 지도' : '🎨 감성 뷰'}
            </button>
          </div>
        )}
      </div>

      {/* 1. Google Maps JS SDK 지도 렌더러 (API 키 설정 시 실시간 렌더링) */}
      {!useFallback && apiKey ? (
        <div className={`w-full ${heightClassName} relative`}>
          <APIProvider apiKey={apiKey}>
            <Map
              defaultCenter={center}
              defaultZoom={course.zoom || 14}
              mapTypeId={mapType}
              gestureHandling="greedy"
              disableDefaultUI={false}
              mapId="DEMO_MAP_ID"
              internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
              className="w-full h-full"
            >
              {/* 코스 연결 Polyline 경로 및 자동 뷰포트 조절 */}
              <MapController 
                path={pathCoordinates} 
                center={center}
                zoom={course.zoom || 14}
                strokeColor="#2dd4bf" 
                strokeWeight={5} 
              />

              {/* 3단계 치유 체크포인트 마커들 */}
              {course.healingPoints.map((point, idx) => {
                const ptCoord = point.coordinates || pathCoordinates[idx * 2] || pathCoordinates[idx] || center;
                const isSelected = selectedPointIndex === idx || activePoint?.pointNumber === point.pointNumber;

                return (
                  <AdvancedMarker
                    key={point.pointNumber || idx}
                    position={ptCoord}
                    onClick={() => handleMarkerClick(point, idx)}
                    title={`Step ${point.pointNumber}: ${point.title}`}
                  >
                    <div className={`relative flex items-center justify-center cursor-pointer group transition-transform ${isSelected ? 'scale-125 z-30' : 'hover:scale-110 z-10'}`}>
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-lg transition-all ${
                        isSelected 
                          ? 'bg-teal-400 text-slate-950 ring-4 ring-teal-400/40 shadow-teal-500/50' 
                          : 'bg-slate-900 text-teal-300 border-2 border-teal-400 shadow-slate-950'
                      }`}>
                        {point.pointNumber}
                      </div>
                      <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-950/90 text-slate-200 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-slate-800 shadow pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity">
                        {point.title}
                      </div>
                    </div>
                  </AdvancedMarker>
                );
              })}

              {/* 실시간 보행자 현재 위치 마커 */}
              {isPlaying && (
                <AdvancedMarker position={walkerPos} title="현재 산책 위치">
                  <div className="relative flex items-center justify-center">
                    <span className="animate-ping absolute inline-flex h-6 w-6 rounded-full bg-teal-400 opacity-60" />
                    <div className="w-4 h-4 rounded-full bg-teal-300 border-2 border-slate-950 shadow-md flex items-center justify-center">
                      <Footprints className="w-2.5 h-2.5 text-slate-950" />
                    </div>
                  </div>
                </AdvancedMarker>
              )}

              {/* 활성 지점 InfoWindow 상세 팝업 */}
              {activePoint && (
                <InfoWindow
                  position={activePoint.coordinates || center}
                  onCloseClick={() => setActivePoint(null)}
                >
                  <div className="p-2 max-w-xs text-slate-900 font-sans space-y-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-5 h-5 rounded-full bg-teal-600 text-white flex items-center justify-center text-[10px] font-extrabold">
                        {activePoint.pointNumber}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900">
                        {activePoint.title}
                      </h4>
                    </div>
                    <p className="text-[11px] text-slate-600 leading-snug">
                      {activePoint.description}
                    </p>
                    <div className="text-[10px] font-medium text-teal-700 bg-teal-50 p-1.5 rounded-lg border border-teal-200 flex items-center justify-between">
                      <span>권장 보폭: {activePoint.recommendedPace}</span>
                      <span className="font-bold">{activePoint.vibe}</span>
                    </div>
                  </div>
                </InfoWindow>
              )}
            </Map>
          </APIProvider>
        </div>
      ) : (
        /* 2. 감성적인 비주얼 산책 지도 뷰어 (인터랙티브 SVG 맵 엔진) */
        <div className={`w-full ${heightClassName} relative bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950 flex flex-col items-center justify-center overflow-hidden select-none`}>
          {/* 어두운 밤바다 / 공원 맵 그리드 배경 */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#2dd4bf_1px,transparent_1px)] [background-size:20px_20px]" />
          
          {/* 부드러운 앰비언트 글로우 */}
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-10 w-60 h-60 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

          {/* 인터랙티브 벡터 산책 경로 캔버스 */}
          <svg className="w-full h-full absolute inset-0 z-10" viewBox="0 0 500 350" preserveAspectRatio="xMidYMid meet">
            <defs>
              <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#2dd4bf" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#38bdf8" stopOpacity="1" />
                <stop offset="100%" stopColor="#818cf8" stopOpacity="0.9" />
              </linearGradient>
              <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* 자연 지형 배경 트랙 버퍼 (경로 주변 베이스) */}
            <path
              d={svgPathD}
              fill="none"
              stroke="#1e293b"
              strokeWidth="26"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.5"
            />
            <path
              d={svgPathD}
              fill="none"
              stroke="#0f172a"
              strokeWidth="16"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* 실제 산책 코스 트랙 라인 (실제 지리 투영 Glow Polyline) */}
            <path
              d={svgPathD}
              fill="none"
              stroke="url(#routeGradient)"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="5 3"
              className="animate-pulse"
              filter="url(#glow)"
            />

            {/* 3단계 체크포인트 노드 & 핀 (실제 지리 좌표 투영) */}
            {course.healingPoints.map((point, i) => {
              const ptCoord = point.coordinates || pathCoordinates[i * 2] || pathCoordinates[i] || center;
              const node = projectToSvg(ptCoord);
              const stepNumber = point.pointNumber || (i + 1);
              const isSelected = selectedPointIndex === i || activePoint?.pointNumber === stepNumber;

              return (
                <g 
                  key={stepNumber} 
                  className="cursor-pointer group"
                  onClick={() => handleMarkerClick(point, i)}
                >
                  {/* 외곽 파동 링 */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 18 : 14}
                    fill={isSelected ? '#2dd4bf' : '#0f172a'}
                    fillOpacity={isSelected ? 0.35 : 0.85}
                    stroke={isSelected ? '#2dd4bf' : '#38bdf8'}
                    strokeWidth={isSelected ? 3 : 2}
                    className="transition-all duration-300"
                  />
                  {/* 중심 번호 배지 */}
                  <circle
                    cx={node.x}
                    cy={node.y}
                    r={isSelected ? 12 : 10}
                    fill={isSelected ? '#2dd4bf' : '#0f172a'}
                  />
                  <text
                    x={node.x}
                    y={node.y + 4}
                    textAnchor="middle"
                    fill={isSelected ? '#020617' : '#2dd4bf'}
                    fontSize="11"
                    fontWeight="bold"
                  >
                    {stepNumber}
                  </text>
                  {/* 상단 텍스트 라벨 */}
                  <text
                    x={node.x}
                    y={node.y - 18}
                    textAnchor="middle"
                    fill="#f1f5f9"
                    fontSize="10"
                    fontWeight="600"
                    className="drop-shadow-md"
                  >
                    {point.title.length > 9 ? `${point.title.slice(0, 9)}..` : point.title}
                  </text>
                </g>
              );
            })}

            {/* 실시간 보행자 펄스 위치 (실제 투영 트랙 위를 이동) */}
            {isPlaying && (
              <g transform={`translate(${walkerSvgPos.x}, ${walkerSvgPos.y})`}>
                <circle r="16" fill="#2dd4bf" fillOpacity="0.4" className="animate-ping" />
                <circle r="7" fill="#5eead4" stroke="#020617" strokeWidth="2.5" />
              </g>
            )}
          </svg>

          {/* 코스 세부 지점 팝업 카드 */}
          {activePoint && (
            <div className="absolute bottom-4 left-4 right-4 z-30 p-3.5 rounded-2xl bg-slate-950/90 backdrop-blur-md border border-teal-500/50 shadow-2xl animate-in slide-in-from-bottom-2 space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-teal-400 text-slate-950 flex items-center justify-center text-xs font-bold">
                    {activePoint.pointNumber}
                  </span>
                  <h4 className="text-xs sm:text-sm font-bold text-white">
                    {activePoint.title}
                  </h4>
                </div>
                <span className="text-[10px] text-teal-300 px-2 py-0.5 rounded-full bg-teal-950 border border-teal-800">
                  {activePoint.vibe}
                </span>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {activePoint.description}
              </p>
              {activePoint.locationName && (
                <div className="text-[11px] text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-teal-400 shrink-0" />
                  <span className="truncate">{activePoint.locationName}</span>
                </div>
              )}
              <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800">
                <span>권장 템포: {activePoint.recommendedPace}</span>
                <button
                  type="button"
                  onClick={() => setActivePoint(null)}
                  className="text-xs text-slate-400 hover:text-white px-2 py-0.5 rounded"
                >
                  닫기
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 하단 코스 경로 개요 바 */}
      <div className="p-3.5 bg-slate-900/95 border-t border-slate-800/80 flex items-center justify-between flex-wrap gap-2 text-xs">
        <div className="flex items-center gap-2 text-slate-300">
          <Navigation className="w-4 h-4 text-teal-400 shrink-0" />
          <span className="text-[11px] sm:text-xs text-slate-200 line-clamp-1">
            {course.locationDetail}
          </span>
        </div>

        <div className="flex items-center gap-2 text-[11px] text-slate-400">
          <span className="flex items-center gap-1 text-teal-300 font-medium">
            <Footprints className="w-3.5 h-3.5" />
            <span>3단계 치유 구간</span>
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-400">
            {course.recommendedTime}
          </span>
        </div>
      </div>
    </div>
  );
};
