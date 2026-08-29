/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// ============================================================================
// 🌊 앰비언트 사운드 신디사이저 (Web Audio API 기반)
// 실제 밤바다 파도 소리, 밤바람, 가벼운 발걸음 리듬을 생성하여
// 사용자가 걷는 동안 정서적인 몰입감을 극대화합니다.
// ============================================================================

class AmbientAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private waveGain: GainNode | null = null;
  private windGain: GainNode | null = null;
  private isRunning: boolean = false;
  private waveInterval: number | null = null;

  /** 오디오 컨텍스트 초기화 */
  private initContext() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(0.5, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);

      this.waveGain = this.ctx.createGain();
      this.waveGain.gain.setValueAtTime(0.6, this.ctx.currentTime);
      this.waveGain.connect(this.masterGain);

      this.windGain = this.ctx.createGain();
      this.windGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
      this.windGain.connect(this.masterGain);
    }

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  /** 밤바다 파도 소리 버스트 생성 (핑크 노이즈 + 로우패스 필터 스윕) */
  private triggerOceanWave() {
    if (!this.ctx || !this.waveGain || !this.isRunning) return;

    try {
      const bufferSize = this.ctx.sampleRate * 4; // 4초 파도 소리
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);

      // 핑크 노이즈 근사 생성
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < bufferSize; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
        b6 = white * 0.115926;
      }

      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = buffer;

      // 바이쿼드 로우패스 필터 (파도가 차오르고 쓸려나가는 주파수 변조)
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      const now = this.ctx.currentTime;
      filter.frequency.setValueAtTime(250, now);
      filter.frequency.exponentialRampToValueAtTime(750, now + 1.8);
      filter.frequency.exponentialRampToValueAtTime(200, now + 3.8);

      // 엔벨로프 게인
      const envelope = this.ctx.createGain();
      envelope.gain.setValueAtTime(0.001, now);
      envelope.gain.linearRampToValueAtTime(0.7, now + 1.6);
      envelope.gain.linearRampToValueAtTime(0.001, now + 3.8);

      noiseSource.connect(filter);
      filter.connect(envelope);
      envelope.connect(this.waveGain);

      noiseSource.start(now);
      noiseSource.stop(now + 4.0);
    } catch {
      // AudioContext 안전 처리
    }
  }

  /** 잔잔한 밤바람 앰비언스 생성 */
  private startNightBreeze() {
    if (!this.ctx || !this.windGain) return;

    try {
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.03;
      }

      const noiseSource = this.ctx.createBufferSource();
      noiseSource.buffer = buffer;
      noiseSource.loop = true;

      const bandpass = this.ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.setValueAtTime(320, this.ctx.currentTime);
      bandpass.Q.setValueAtTime(3.0, this.ctx.currentTime);

      noiseSource.connect(bandpass);
      bandpass.connect(this.windGain);
      noiseSource.start();
    } catch {
      // AudioContext 안전 처리
    }
  }

  /** 앰비언스 사운드 재생 시작 */
  public startAmbient(type: 'ocean_wave' | 'night_breeze' | 'rain_walk' | 'city_quiet' = 'ocean_wave') {
    this.initContext();
    this.isRunning = true;

    if (this.waveInterval) {
      window.clearInterval(this.waveInterval);
    }

    if (type === 'ocean_wave') {
      // 5초 간격으로 잔잔한 파도 생성
      this.triggerOceanWave();
      this.waveInterval = window.setInterval(() => {
        this.triggerOceanWave();
      }, 5200);
      this.startNightBreeze();
    } else {
      this.startNightBreeze();
    }
  }

  /** 앰비언스 사운드 중지 */
  public stopAmbient() {
    this.isRunning = false;
    if (this.waveInterval) {
      window.clearInterval(this.waveInterval);
      this.waveInterval = null;
    }
  }

  /** 볼륨 조절 (0 ~ 100) */
  public setVolume(volume: number) {
    if (this.masterGain && this.ctx) {
      const clamped = Math.max(0, Math.min(1, volume / 100));
      this.masterGain.gain.setTargetAtTime(clamped, this.ctx.currentTime, 0.05);
    }
  }
}

export const ambientAudio = new AmbientAudioEngine();
