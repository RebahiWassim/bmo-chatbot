import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { useBMOStore } from '../state/bmoStore';

const BMOAvatar = () => {
  const { mood, hologramActive, triggerHologram } = useBMOStore();
  const eyeLeftRef = useRef<SVGCircleElement>(null);
  const eyeRightRef = useRef<SVGCircleElement>(null);
  const bodyRef = useRef<SVGRectElement>(null);
  const mouthInnerRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (mood === 'bored') {
      triggerHologram(true);
      anime({ targets: bodyRef.current, translateY: [0, 5, 0], duration: 800, loop: true, easing: 'easeInOutQuad' });
      if (mouthInnerRef.current) {
        anime({
          targets: mouthInnerRef.current,
          d: [
            'M 90,148 Q 125,182 160,148 Q 140,170 125,172 Q 110,170 90,148',
            'M 90,148 Q 125,168 160,148 Q 140,160 125,162 Q 110,160 90,148',
            'M 90,148 Q 125,182 160,148 Q 140,170 125,172 Q 110,170 90,148',
          ],
          duration: 600,
          loop: true,
          easing: 'easeInOutQuad',
        });
      }
    } else if (mood === 'happy') {
      triggerHologram(false);
      anime({ targets: [eyeLeftRef.current, eyeRightRef.current], r: [5, 9, 5], duration: 300, loop: 2, easing: 'easeInOutQuad' });
      anime({ targets: bodyRef.current, translateY: [0, -8, 0], duration: 400, loop: 2, easing: 'easeInOutQuad' });
      if (mouthInnerRef.current) {
        anime({
          targets: mouthInnerRef.current,
          d: 'M 85,150 Q 125,185 165,150 Q 145,178 125,180 Q 105,178 85,150',
          duration: 200,
          easing: 'easeOutQuad',
        });
      }
    } else if (mood === 'excited') {
      triggerHologram(false);
      anime({ targets: bodyRef.current, scaleX: [1, 1.05, 1, 1.05, 1], scaleY: [1, 0.95, 1, 0.95, 1], duration: 600, loop: 2, easing: 'easeInOutQuad' });
    } else if (mood === 'sad') {
      triggerHologram(false);
      anime({ targets: [eyeLeftRef.current, eyeRightRef.current], r: [5, 3, 5], duration: 500, loop: 1, easing: 'easeInOutQuad' });
      if (mouthInnerRef.current) {
        anime({
          targets: mouthInnerRef.current,
          d: 'M 94,150 Q 125,165 156,150 Q 140,158 125,160 Q 110,158 94,150',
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
      <svg width="260" height="350" viewBox="0 0 260 350" className="bmo-svg">
        {/* Background circle */}
        <circle cx="130" cy="160" r="115" fill="#F2BC7A" opacity="0.6" />

        {/* 3D extrusion – right face (behind body) */}
        <polygon points="190,80 208,86 208,261 190,255" fill="#289A8E" />
        {/* 3D extrusion – top face (behind body) */}
        <polygon points="60,70 190,70 196,56 66,56" fill="#4ECFC0" />

        {/* Body front */}
        <rect ref={bodyRef} x="60" y="70" width="130" height="185" rx="14" fill="#3DBDB0" />

        {/* Screen bezel */}
        <rect x="67" y="80" width="116" height="108" rx="8" fill="#289A8E" />
        {/* Screen */}
        <rect x="70" y="83" width="110" height="102" rx="6" fill="#C9EDD4" />

        {/* Eyes – small black circles with white highlight */}
        <circle ref={eyeLeftRef} cx="94" cy="130" r="5" fill="#1A1A1A" />
        <circle cx="91" cy="128" r="1.5" fill="white" />
        <circle ref={eyeRightRef} cx="156" cy="130" r="5" fill="#1A1A1A" />
        <circle cx="153" cy="128" r="1.5" fill="white" />

        {/* Mouth – open D-shaped smile */}
        <path ref={mouthInnerRef} d="M 90,148 Q 125,182 160,148 Q 140,170 125,172 Q 110,170 90,148" fill="#2D7A40" />
        <path d="M 90,148 Q 125,160 160,148" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="96" y1="159" x2="154" y2="159" stroke="white" strokeWidth="2" strokeLinecap="round" />

        {/* Cartridge slot */}
        <rect x="90" y="192" width="70" height="6" rx="3" fill="#1A6B65" />

        {/* D-pad – yellow cross */}
        <rect x="79" y="210" width="6" height="16" rx="2" fill="#F5CE00" />
        <rect x="73" y="215" width="18" height="6" rx="2" fill="#F5CE00" />

        {/* Blue circle button */}
        <circle cx="148" cy="218" r="6" fill="#2255CC" />

        {/* Teal triangle button */}
        <polygon points="165,212 160,224 170,224" fill="#3DCCC0" />

        {/* Green circle button */}
        <circle cx="158" cy="236" r="8" fill="#22BB44" />

        {/* Red circle button – dominant */}
        <circle cx="120" cy="238" r="14" fill="#E02244" />

        {/* "BMO" text on side */}
        <text x="199" y="170" fill="#1A6B65" fontSize="11" fontWeight="bold" fontFamily="sans-serif" transform="rotate(4 199 170)" textAnchor="middle">BMO</text>

        {/* Legs – short and stubby */}
        <rect x="82" y="255" width="28" height="50" rx="10" fill="#6B9C9A" />
        <rect x="130" y="255" width="28" height="50" rx="10" fill="#6B9C9A" />

        {/* Feet – oval blobs pointing outward */}
        <ellipse cx="96" cy="308" rx="20" ry="10" fill="#6B9C9A" transform="rotate(-8 96 308)" />
        <ellipse cx="144" cy="308" rx="20" ry="10" fill="#6B9C9A" transform="rotate(8 144 308)" />
      </svg>

      {hologramActive && (
        <div className="hologram-overlay">
          <div className="hologram-content">
            <div className="hologram-finn" />
            <div className="hologram-jake" />
            <p className="hologram-text">Finn &amp; Jake!</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BMOAvatar;
