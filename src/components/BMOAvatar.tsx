import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { useBMOStore } from '../state/bmoStore';

const BMOAvatar = () => {
  const { mood, hologramActive, triggerHologram } = useBMOStore();
  const eyeLeftRef = useRef<SVGCircleElement>(null);
  const eyeRightRef = useRef<SVGCircleElement>(null);
  const bodyRef = useRef<SVGRectElement>(null);
  const mouthRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (mood === 'bored') {
      triggerHologram(true);
      anime({
        targets: bodyRef.current,
        translateY: [0, 5, 0],
        duration: 800,
        loop: true,
        easing: 'easeInOutQuad',
      });
      if (mouthRef.current) {
        anime({
          targets: mouthRef.current,
          d: [
            'M 75 120 Q 100 110 125 120',
            'M 75 120 Q 100 130 125 120',
            'M 75 120 Q 100 110 125 120',
          ],
          duration: 600,
          loop: true,
          easing: 'easeInOutQuad',
        });
      }
    } else if (mood === 'happy') {
      triggerHologram(false);
      anime({
        targets: [eyeLeftRef.current, eyeRightRef.current],
        r: [12, 18, 12],
        duration: 300,
        loop: 2,
        easing: 'easeInOutQuad',
      });
      anime({
        targets: bodyRef.current,
        translateY: [0, -8, 0],
        duration: 400,
        loop: 2,
        easing: 'easeInOutQuad',
      });
      if (mouthRef.current) {
        anime({
          targets: mouthRef.current,
          d: 'M 75 125 Q 100 140 125 125',
          duration: 200,
          easing: 'easeOutQuad',
        });
      }
    } else if (mood === 'excited') {
      triggerHologram(false);
      anime({
        targets: bodyRef.current,
        scaleX: [1, 1.05, 1, 1.05, 1],
        scaleY: [1, 0.95, 1, 0.95, 1],
        duration: 600,
        loop: 2,
        easing: 'easeInOutQuad',
      });
    } else if (mood === 'sad') {
      triggerHologram(false);
      anime({
        targets: [eyeLeftRef.current, eyeRightRef.current],
        r: [12, 8, 12],
        duration: 500,
        loop: 1,
        easing: 'easeInOutQuad',
      });
      if (mouthRef.current) {
        anime({
          targets: mouthRef.current,
          d: 'M 80 125 Q 100 115 120 125',
          duration: 300,
          easing: 'easeOutQuad',
        });
      }
    } else {
      triggerHologram(false);
      anime.remove(bodyRef.current);
      anime.remove(eyeLeftRef.current);
      anime.remove(eyeRightRef.current);
    }
  }, [mood, triggerHologram]);

  return (
    <div className="bmo-avatar-container">
      <svg width="240" height="280" viewBox="0 0 240 280" className="bmo-svg">
        {/* Antenna */}
        <line x1="120" y1="15" x2="120" y2="50" stroke="#444" strokeWidth="4" />
        <circle cx="120" cy="12" r="8" fill="#4CAF50" className="bmo-antenna-light" />

        {/* Body */}
        <rect
          ref={bodyRef}
          x="40"
          y="50"
          width="160"
          height="130"
          rx="25"
          fill="#6DC9E0"
          stroke="#4A9BB5"
          strokeWidth="3"
          className="bmo-body"
        />

        {/* Screen area */}
        <rect x="55" y="65" width="130" height="70" rx="10" fill="#1a1a2e" className="bmo-screen" />

        {/* Eyes */}
        <circle ref={eyeLeftRef} cx="95" cy="100" r="12" fill="white" className="bmo-eye" />
        <circle cx="95" cy="100" r="5" fill="#222" className="bmo-pupil" />
        <circle ref={eyeRightRef} cx="145" cy="100" r="12" fill="white" className="bmo-eye" />
        <circle cx="145" cy="100" r="5" fill="#222" className="bmo-pupil" />

        {/* Mouth */}
        <path
          ref={mouthRef}
          d="M 80 120 Q 100 130 120 120"
          fill="none"
          stroke="white"
          strokeWidth="3"
          strokeLinecap="round"
          className="bmo-mouth"
        />

        {/* Buttons */}
        <circle cx="100" cy="155" r="7" fill="#FF6B6B" className="bmo-button" />
        <circle cx="120" cy="155" r="7" fill="#FFD93D" className="bmo-button" />
        <circle cx="140" cy="155" r="7" fill="#6BCB77" className="bmo-button" />

        {/* D-pad */}
        <rect x="105" y="135" width="30" height="6" rx="3" fill="#444" />
        <rect x="117" y="128" width="6" height="20" rx="3" fill="#444" />

        {/* Legs */}
        <rect x="65" y="180" width="30" height="55" rx="10" fill="#6DC9E0" stroke="#4A9BB5" strokeWidth="2" className="bmo-leg left-leg" />
        <rect x="145" y="180" width="30" height="55" rx="10" fill="#6DC9E0" stroke="#4A9BB5" strokeWidth="2" className="bmo-leg right-leg" />

        {/* Feet */}
        <rect x="55" y="225" width="50" height="20" rx="10" fill="#4A9BB5" className="bmo-foot" />
        <rect x="135" y="225" width="50" height="20" rx="10" fill="#4A9BB5" className="bmo-foot" />
      </svg>

      {/* Hologram overlay */}
      {hologramActive && (
        <div className="hologram-overlay">
          <div className="hologram-content">
            <div className="hologram-finn" />
            <div className="hologram-jake" />
            <p className="hologram-text">Finn & Jake!</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BMOAvatar;
