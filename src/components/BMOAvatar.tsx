import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { useBMOStore } from '../state/bmoStore';

import idleFace from '../assets/idle.png';
import happyFace from '../assets/happy.png';
import angryFace from '../assets/angry.png';
import excitedFace from '../assets/excited.png';
import speakFace from '../assets/speak.png';

const BMOAvatar = () => {
  const { mood, hologramActive, isListening, isSpeaking, triggerHologram } = useBMOStore();
  const bodyRef = useRef<SVGGElement>(null);
  const leftArmRef = useRef<SVGGElement>(null);
  const rightArmRef = useRef<SVGGElement>(null);
  const leftLegRef = useRef<SVGGElement>(null);
  const rightLegRef = useRef<SVGGElement>(null);

  useEffect(() => {
    // Clean up previous animations
    anime.remove(bodyRef.current);
    anime.remove(leftArmRef.current);
    anime.remove(rightArmRef.current);
    anime.remove(leftLegRef.current);
    anime.remove(rightLegRef.current);

    if (mood === 'bored') {
      triggerHologram(true);
      anime({
        targets: bodyRef.current,
        translateY: [0, 2, 0],
        duration: 1500,
        loop: true,
        easing: 'easeInOutQuad',
      });
    } else if (mood === 'happy') {
      triggerHologram(false);
      anime({
        targets: bodyRef.current,
        translateY: [0, -8, 0],
        duration: 400,
        loop: 2,
        easing: 'easeInOutQuad',
      });
      if (leftArmRef.current && rightArmRef.current) {
        anime({
          targets: leftArmRef.current,
          rotate: [0, -25, 0, -25, 0],
          duration: 500,
          loop: 2,
          easing: 'easeInOutQuad',
        });
        anime({
          targets: rightArmRef.current,
          rotate: [0, 25, 0, 25, 0],
          duration: 500,
          loop: 2,
          easing: 'easeInOutQuad',
        });
      }
    } else if (mood === 'excited') {
      triggerHologram(false);
      anime({
        targets: bodyRef.current,
        translateY: [0, -12, 0, -12, 0],
        duration: 600,
        loop: 2,
        easing: 'easeInOutQuad',
      });
      if (leftArmRef.current && rightArmRef.current) {
        anime({
          targets: leftArmRef.current,
          rotate: [0, -40, 0, -40, 0],
          duration: 400,
          loop: 2,
          easing: 'easeInOutQuad',
        });
        anime({
          targets: rightArmRef.current,
          rotate: [0, 40, 0, 40, 0],
          duration: 400,
          loop: 2,
          easing: 'easeInOutQuad',
        });
      }
    } else if (mood === 'sad') {
      triggerHologram(false);
      anime({
        targets: bodyRef.current,
        translateY: [0, 4, 0],
        duration: 1000,
        loop: true,
        easing: 'easeInOutQuad',
      });
    } else if (mood === 'angry') {
      triggerHologram(false);
      anime({
        targets: bodyRef.current,
        translateX: [0, -3, 3, -3, 3, 0],
        duration: 250,
        loop: true,
        easing: 'linear',
      });
    } else {
      // IDLE
      triggerHologram(false);
    }
  }, [mood, triggerHologram]);

  const getFaceImage = () => {
    if (isSpeaking) return speakFace;
    switch (mood) {
      case 'happy':
        return happyFace;
      case 'excited':
        return excitedFace;
      case 'sad':
      case 'angry':
        return angryFace;
      case 'bored':
      case 'idle':
      default:
        return idleFace;
    }
  };

  return (
    <div className="bmo-avatar-container">
      <svg
        width="420"
        viewBox="0 0 500 580"
        className="bmo-svg"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Shadow filter */}
          <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" floodColor="#000" floodOpacity="0.15" />
          </filter>
          {/* High-fidelity Neon Glow for CRT screen */}
          <filter id="screenNeonGlow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="7" result="blur" />
            <feComponentTransfer in="blur" result="brightGlow">
              <feFuncA type="linear" slope="1.5" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="brightGlow" />
              <feMergeNode in="brightGlow" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          {/* CRT scanline pattern */}
          <pattern id="scanlinesPattern" width="4" height="4" patternUnits="userSpaceOnUse">
            <rect width="4" height="1.8" fill="#0d3530" fillOpacity="0.16" />
          </pattern>
          {/* 3D body gradient for front face */}
          <linearGradient id="bodyFrontGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5bd6c2" />
            <stop offset="30%" stopColor="#4ecdc4" />
            <stop offset="100%" stopColor="#3fb8af" />
          </linearGradient>
          {/* 3D body gradient for right side face */}
          <linearGradient id="bodySideGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#3fb8af" />
            <stop offset="100%" stopColor="#2a9d8f" />
          </linearGradient>
          {/* Top face gradient */}
          <linearGradient id="bodyTopGrad" x1="0%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#5bd6c2" />
            <stop offset="100%" stopColor="#72e8d4" />
          </linearGradient>
          {/* Screen gradient - glowing bright cyan */}
          <linearGradient id="screenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a2ffea" />
            <stop offset="100%" stopColor="#76fbdc" />
          </linearGradient>
          {/* Rounded clip-path for screen image */}
          <clipPath id="screenClip">
            <rect x="138" y="110" width="178" height="150" rx="10" />
          </clipPath>
        </defs>

        {/* ====== SHADOW ON GROUND ====== */}
        <ellipse cx="240" cy="555" rx="120" ry="14" fill="rgba(0,0,0,0.12)" />

        {/* ====== RIGHT ARM (behind body) ====== */}
        <g ref={leftArmRef} style={{ transformOrigin: '110px 250px' }}>
          <path
            d="M 115 257 Q 85 300 75 360 Q 68 390 80 400"
            fill="none"
            stroke="#7eb8b0"
            strokeWidth="14"
            strokeLinecap="round"
          />
          <ellipse cx="82" cy="403" rx="14" ry="12" fill="#7eb8b0" stroke="#4a8a82" strokeWidth="2" />
        </g>

        {/* ====== FULL CHARACTER GROUP (animated) ====== */}
        <g ref={bodyRef}>

          {/* ====== LEGS ====== */}
          <g ref={leftLegRef} style={{ transformOrigin: '190px 430px' }}>
            {/* Left leg */}
            <rect x="182" y="425" width="16" height="100" rx="8" fill="#7eb8b0" stroke="#4a8a82" strokeWidth="2" />
            {/* Left foot */}
            <ellipse cx="180" cy="525" rx="18" ry="8" fill="#7eb8b0" stroke="#4a8a82" strokeWidth="2" />
          </g>
          <g ref={rightLegRef} style={{ transformOrigin: '270px 430px' }}>
            {/* Right leg */}
            <rect x="262" y="425" width="16" height="100" rx="8" fill="#7eb8b0" stroke="#4a8a82" strokeWidth="2" />
            {/* Right foot */}
            <ellipse cx="260" cy="525" rx="18" ry="8" fill="#7eb8b0" stroke="#4a8a82" strokeWidth="2" />
          </g>

          {/* ====== 3D BODY ====== */}
          {/* Right side face (darker) */}
          <path
            d="M 340 80 L 400 55 L 400 405 L 340 430 Z"
            fill="url(#bodySideGrad)"
            stroke="#2a7a70"
            strokeWidth="2.5"
          />

          {/* Top face */}
          <path
            d="M 110 80 L 170 55 L 400 55 L 340 80 Z"
            fill="url(#bodyTopGrad)"
            stroke="#2a7a70"
            strokeWidth="2.5"
          />

          {/* Front face (main) */}
          <rect
            x="110"
            y="80"
            width="230"
            height="350"
            fill="url(#bodyFrontGrad)"
            stroke="#2a7a70"
            strokeWidth="2.5"
          />

          {/* ====== SIDE PANEL DETAILS ====== */}
          {/* BMO text on side */}
          <text
            x="370"
            y="170"
            fontFamily="'Arial Black', 'Impact', sans-serif"
            fontSize="36"
            fontWeight="900"
            fill="#1a5c55"
            textAnchor="middle"
            transform="rotate(0, 370, 170)"
            letterSpacing="3"
            opacity="0.8"
          >
            B
          </text>
          <text
            x="370"
            y="220"
            fontFamily="'Arial Black', 'Impact', sans-serif"
            fontSize="36"
            fontWeight="900"
            fill="#1a5c55"
            textAnchor="middle"
            letterSpacing="3"
            opacity="0.8"
          >
            M
          </text>
          <text
            x="370"
            y="270"
            fontFamily="'Arial Black', 'Impact', sans-serif"
            fontSize="36"
            fontWeight="900"
            fill="#1a5c55"
            textAnchor="middle"
            letterSpacing="3"
            opacity="0.8"
          >
            O
          </text>

          {/* Speaker holes on side */}
          <circle cx="367" cy="80" r="3.5" fill="#1a6b60" opacity="0.7" />
          <circle cx="385" cy="80" r="3.5" fill="#1a6b60" opacity="0.7" />
          <circle cx="375" cy="100" r="3.5" fill="#1a6b60" opacity="0.7" />
          <circle cx="390" cy="100" r="3.5" fill="#1a6b60" opacity="0.7" />
          <circle cx="360" cy="100" r="3.5" fill="#1a6b60" opacity="0.7" />
          <circle cx="367" cy="120" r="3.5" fill="#1a6b60" opacity="0.7" />
          <circle cx="385" cy="120" r="3.5" fill="#1a6b60" opacity="0.7" />

          {/* ====== SCREEN ====== */}
          {/* Screen bezel */}
          <rect
            x="128"
            y="100"
            width="198"
            height="170"
            rx="14"
            fill="#2a9d8f"
            stroke="#1a5c55"
            strokeWidth="2"
          />
          {/* Screen inner with neon glow */}
          <rect
            x="138"
            y="110"
            width="178"
            height="150"
            rx="10"
            fill="url(#screenGrad)"
            stroke="#1a5c55"
            strokeWidth="1.5"
            filter="url(#screenNeonGlow)"
          />

          {/* Screen reflection highlight */}
          <path
            d="M 145 116 Q 170 113, 210 116 Q 175 120, 145 116 Z"
            fill="#FFFFFF"
            opacity="0.25"
            pointerEvents="none"
          />

          {/* ====== FACE (conditional: PC Desktop or normal face) ====== */}
          {isListening ? (
            <g id="pc-desktop">
              {/* Desktop background - retro OS teal */}
              <rect x="138" y="110" width="178" height="150" rx="10" fill="#008080" />

              {/* Sound waveform visualizer in center */}
              <g transform="translate(227, 165)">
                {/* Waveform bars */}
                <rect x="-30" y="-8" width="5" height="16" rx="2" fill="#33ff33" opacity="0.9">
                  <animate attributeName="height" values="16;30;10;24;16" dur="0.6s" repeatCount="indefinite" />
                  <animate attributeName="y" values="-8;-15;-5;-12;-8" dur="0.6s" repeatCount="indefinite" />
                </rect>
                <rect x="-20" y="-12" width="5" height="24" rx="2" fill="#33ff33" opacity="0.9">
                  <animate attributeName="height" values="24;10;28;14;24" dur="0.5s" repeatCount="indefinite" />
                  <animate attributeName="y" values="-12;-5;-14;-7;-12" dur="0.5s" repeatCount="indefinite" />
                </rect>
                <rect x="-10" y="-16" width="5" height="32" rx="2" fill="#33ff33" opacity="0.9">
                  <animate attributeName="height" values="32;18;36;22;32" dur="0.45s" repeatCount="indefinite" />
                  <animate attributeName="y" values="-16;-9;-18;-11;-16" dur="0.45s" repeatCount="indefinite" />
                </rect>
                <rect x="0" y="-14" width="5" height="28" rx="2" fill="#33ff33" opacity="0.9">
                  <animate attributeName="height" values="28;34;12;30;28" dur="0.55s" repeatCount="indefinite" />
                  <animate attributeName="y" values="-14;-17;-6;-15;-14" dur="0.55s" repeatCount="indefinite" />
                </rect>
                <rect x="10" y="-10" width="5" height="20" rx="2" fill="#33ff33" opacity="0.9">
                  <animate attributeName="height" values="20;30;14;26;20" dur="0.5s" repeatCount="indefinite" />
                  <animate attributeName="y" values="-10;-15;-7;-13;-10" dur="0.5s" repeatCount="indefinite" />
                </rect>
                <rect x="20" y="-12" width="5" height="24" rx="2" fill="#33ff33" opacity="0.9">
                  <animate attributeName="height" values="24;14;28;18;24" dur="0.6s" repeatCount="indefinite" />
                  <animate attributeName="y" values="-12;-7;-14;-9;-12" dur="0.6s" repeatCount="indefinite" />
                </rect>
                <rect x="30" y="-6" width="5" height="12" rx="2" fill="#33ff33" opacity="0.9">
                  <animate attributeName="height" values="12;22;8;18;12" dur="0.5s" repeatCount="indefinite" />
                  <animate attributeName="y" values="-6;-11;-4;-9;-6" dur="0.5s" repeatCount="indefinite" />
                </rect>
              </g>

              {/* Microphone icon */}
              <g transform="translate(217, 200)">
                <rect x="5" y="0" width="10" height="18" rx="5" fill="#ccc" stroke="#999" strokeWidth="1" />
                <path d="M 2 14 Q 2 28 10 28 Q 18 28 18 14" fill="none" stroke="#ccc" strokeWidth="1.5" />
                <line x1="10" y1="28" x2="10" y2="34" stroke="#ccc" strokeWidth="1.5" />
                <line x1="5" y1="34" x2="15" y2="34" stroke="#ccc" strokeWidth="1.5" strokeLinecap="round" />
              </g>

              {/* LISTENING status label */}
              <text
                x="227"
                y="248"
                fontSize="9"
                fontWeight="bold"
                fill="#33ff33"
                fontFamily="'Courier New', monospace"
                textAnchor="middle"
              >
                <animate attributeName="opacity" values="1;0.3;1" dur="1s" repeatCount="indefinite" />
                LISTENING...
              </text>
            </g>
          ) : (
            <g>
              <image
                href={getFaceImage()}
                x="138"
                y="110"
                width="178"
                height="150"
                clipPath="url(#screenClip)"
                preserveAspectRatio="xMidYMid slice"
              />

              {/* Screen scanlines overlay (drawn on top of background, eyes, and mouth) */}
              <rect
                x="138"
                y="110"
                width="178"
                height="150"
                rx="10"
                fill="url(#scanlinesPattern)"
                pointerEvents="none"
              />
            </g>
          )}

          {/* ====== CONTROLS BELOW SCREEN ====== */}
          {/* Floppy disk slot */}
          <rect x="165" y="290" width="125" height="12" rx="6" fill="#1a6b60" stroke="#0f4a40" strokeWidth="1.5" />
          <rect x="173" y="293" width="109" height="6" rx="3" fill="#0f4a40" />

          {/* D-PAD (yellow cross) */}
          <g>
            {/* Horizontal bar */}
            <rect x="132" y="330" width="52" height="18" rx="4" fill="#f5d020" stroke="#c4a515" strokeWidth="1.5" />
            {/* Vertical bar */}
            <rect x="149" y="316" width="18" height="48" rx="4" fill="#f5d020" stroke="#c4a515" strokeWidth="1.5" />
            {/* Center circle */}
            <circle cx="158" cy="339" r="5" fill="#dbb810" />
          </g>

          {/* Triangle button (cyan/teal) */}
          <polygon
            points="248,324 272,336 248,348"
            fill="#40d9c0"
            stroke="#20b0a0"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Blue diamond / small button */}
          <rect
            x="290"
            y="328"
            width="14"
            height="14"
            rx="2"
            fill="#4488EE"
            stroke="#2266CC"
            strokeWidth="1.5"
            transform="rotate(45, 297, 335)"
          />

          {/* Two horizontal dash buttons */}
          <rect x="137" y="375" width="24" height="6" rx="3" fill="#4488EE" stroke="#2266CC" strokeWidth="1" />
          <rect x="137" y="388" width="24" height="6" rx="3" fill="#22aa44" stroke="#188832" strokeWidth="1" />

          {/* Big pink/red circle button */}
          <circle cx="280" cy="385" r="20" fill="#e84068" stroke="#c02850" strokeWidth="2.5" />
          <circle cx="276" cy="381" r="7" fill="#ff7890" opacity="0.5" />

          {/* ====== LEFT ARM ====== */}
          <g ref={rightArmRef} style={{ transformOrigin: '370px 257px' }}>
            <path
              d="M 370 257 Q 390 300 400 360 Q 407 390 395 400"
              fill="none"
              stroke="#6aaa9e"
              strokeWidth="14"
              strokeLinecap="round"
            />
            <ellipse cx="393" cy="403" rx="14" ry="12" fill="#6aaa9e" stroke="#4a8a82" strokeWidth="2" />
          </g>

        </g>
      </svg>

      {hologramActive && (
        <div className="hologram-overlay">
          <div className="hologram-content">
            <div className="hologram-finn" />
            <div className="hologram-jake" />
            <p className="hologram-text">Finn, Jake where are you guys?</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BMOAvatar;
