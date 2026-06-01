import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { useBMOStore } from '../state/bmoStore';

const BMOAvatar = () => {
  const { mood, hologramActive, triggerHologram } = useBMOStore();
  const eyeLeftRef = useRef<SVGCircleElement>(null);
  const eyeRightRef = useRef<SVGCircleElement>(null);
  const bodyRef = useRef<SVGGElement>(null);
  const mouthInnerRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (mood === 'bored') {
      triggerHologram(true);
      anime({ targets: bodyRef.current, translateY: [0, 5, 0], duration: 800, loop: true, easing: 'easeInOutQuad' });
      if (mouthInnerRef.current) {
        anime({
          targets: mouthInnerRef.current,
          d: [
            'M 262 215 Q 332 228 402 215 Q 332 248 262 215',
            'M 262 215 Q 332 222 402 215 Q 332 236 262 215',
            'M 262 215 Q 332 228 402 215 Q 332 248 262 215',
          ],
          duration: 600,
          loop: true,
          easing: 'easeInOutQuad',
        });
      }
    } else if (mood === 'happy') {
      triggerHologram(false);
      anime({ targets: [eyeLeftRef.current, eyeRightRef.current], r: [11, 16, 11], duration: 300, loop: 2, easing: 'easeInOutQuad' });
      anime({ targets: bodyRef.current, translateY: [0, -8, 0], duration: 400, loop: 2, easing: 'easeInOutQuad' });
      if (mouthInnerRef.current) {
        anime({
          targets: mouthInnerRef.current,
          d: 'M 254 218 Q 332 252 410 218 Q 332 260 254 218',
          duration: 200,
          easing: 'easeOutQuad',
        });
      }
    } else if (mood === 'excited') {
      triggerHologram(false);
      anime({ targets: bodyRef.current, scaleX: [1, 1.05, 1, 1.05, 1], scaleY: [1, 0.95, 1, 0.95, 1], duration: 600, loop: 2, easing: 'easeInOutQuad' });
    } else if (mood === 'sad') {
      triggerHologram(false);
      anime({ targets: [eyeLeftRef.current, eyeRightRef.current], r: [11, 7, 11], duration: 500, loop: 1, easing: 'easeInOutQuad' });
      if (mouthInnerRef.current) {
        anime({
          targets: mouthInnerRef.current,
          d: 'M 270 222 Q 332 232 394 222 Q 344 236 332 238 Q 320 236 270 222',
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
      <svg width="560" viewBox="0 0 680 520" className="bmo-svg" xmlns="http://www.w3.org/2000/svg">

        {/* Background */}
        <rect width="680" height="520" fill="#F2BC7A" />

        {/* Shadow under feet */}
        <ellipse cx="340" cy="475" rx="105" ry="16" fill="rgba(0,0,0,0.13)" />

        {/* Left leg */}
        <rect x="264" y="355" width="32" height="105" rx="16" fill="#6B9C9A" stroke="#1A1A1A" strokeWidth="2" />
        <path d="M248 455 Q260 448 278 452 Q296 456 296 462 Q296 472 280 474 Q262 476 248 468 Z"
          fill="#5A8C89" stroke="#1A1A1A" strokeWidth="2" />

        {/* Right leg */}
        <rect x="384" y="355" width="32" height="105" rx="16" fill="#6B9C9A" stroke="#1A1A1A" strokeWidth="2" />
        <path d="M384 455 Q384 462 402 468 Q418 474 432 468 Q432 456 416 452 Q400 448 384 455 Z"
          fill="#5A8C89" stroke="#1A1A1A" strokeWidth="2" />

        {/* Animated body group */}
        <g ref={bodyRef}>

          {/* 3D top face */}
          <path d="M218 90 L258 55 L502 55 L462 90 Z" fill="#4ECFC0" stroke="#1A7A72" strokeWidth="2.5" />
          {/* 3D right side face */}
          <path d="M462 90 L502 55 L502 340 L462 365 Z" fill="#289A8E" stroke="#1A7A72" strokeWidth="2.5" />

          {/* Body front */}
          <rect x="218" y="90" width="244" height="275" rx="14" fill="#3DBDB0" stroke="#1A1A1A" strokeWidth="2.5" />

          {/* Speaker holes on right side */}
          {[0,1,2,3,4,5].map(i => (
            <circle key={i} cx={472 + (i % 2) * 12} cy={85 + Math.floor(i / 2) * 12} r="4" fill="#1A6B65" />
          ))}

          {/* BMO text on right side */}
          <text
            x="492" y="200"
            fontFamily="Arial Black, sans-serif"
            fontSize="30"
            fontWeight="900"
            fill="#1A6B65"
            textAnchor="middle"
            transform="rotate(90,492,220)"
            letterSpacing="4"
          >BMO</text>

          {/* Screen bezel */}
          <rect x="234" y="108" width="200" height="152" rx="10" fill="#289A8E" stroke="#1A1A1A" strokeWidth="2" />
          {/* Screen */}
          <rect x="242" y="116" width="184" height="136" rx="7" fill="#C9EDD4" />
          {/* Screen top reflection */}
          <rect x="246" y="120" width="176" height="48" rx="5" fill="#D8F5DC" opacity={0.5} />

          {/* Left eye */}
          <circle ref={eyeLeftRef} cx="296" cy="185" r="11" fill="#1A1A1A" />
          <circle cx="300" cy="181" r="4" fill="white" />

          {/* Right eye */}
          <circle ref={eyeRightRef} cx="372" cy="185" r="11" fill="#1A1A1A" />
          <circle cx="376" cy="181" r="4" fill="white" />

          {/* Mouth — open D-shaped smile */}
          <path
            ref={mouthInnerRef}
            d="M 262 215 Q 332 228 402 215 Q 332 248 262 215"
            fill="#2D7A40"
          />
          <path d="M 262 215 Q 332 228 402 215" fill="none" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="272" y1="230" x2="392" y2="230" stroke="white" strokeWidth="2" strokeLinecap="round" />

          {/* Cartridge slot */}
          <rect x="250" y="270" width="148" height="14" rx="7" fill="#1A6B65" opacity={0.7} />
          <rect x="262" y="273" width="124" height="8" rx="4" fill="#1A6B65" opacity={0.5} />

          {/* D-pad — yellow cross */}
          <rect x="248" y="300" width="48" height="16" rx="5" fill="#F5CE00" stroke="#C8A800" strokeWidth="1.5" />
          <rect x="264" y="288" width="16" height="40" rx="5" fill="#F5CE00" stroke="#C8A800" strokeWidth="1.5" />
          <circle cx="272" cy="308" r="6" fill="#E8BC00" />

          {/* Blue circle button */}
          <circle cx="370" cy="307" r="9" fill="#2255CC" stroke="#1A44BB" strokeWidth="1.5" />
          <circle cx="367" cy="304" r="3" fill="#4488FF" opacity={0.5} />

          {/* Teal triangle button — moved to right of blue */}
          <polygon points="394,300 388,314 400,314" fill="#3DCCC0" stroke="#2AA99A" strokeWidth="1.5" />

          {/* Green circle button — bottom-right */}
          <circle cx="370" cy="340" r="10" fill="#22BB44" stroke="#199933" strokeWidth="1.5" />
          <circle cx="367" cy="337" r="3.5" fill="#55EE66" opacity={0.5} />

          {/* Red circle button — dominant, bottom-center */}
          <circle cx="332" cy="347" r="16" fill="#E02244" stroke="#BB1133" strokeWidth="2" />
          <circle cx="327" cy="342" r="5" fill="#FF5566" opacity={0.55} />

        </g>{/* end animated body group */}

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
