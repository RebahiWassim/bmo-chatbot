import { useEffect, useRef } from 'react';
import anime from 'animejs';
import { useBMOStore, BMOMood } from '../state/bmoStore';

const particleColors: Record<BMOMood, string[]> = {
  idle: ['#6DC9E0', '#4A9BB5'],
  bored: ['#FFD93D', '#FF6B6B'],
  happy: ['#FFD93D', '#6BCB77', '#FF6B6B'],
  sad: ['#4A9BB5', '#6DC9E0'],
  excited: ['#FF6B6B', '#FFD93D', '#6BCB77', '#4CAF50'],
};

const AnimationController = () => {
  const { mood, isSpeaking } = useBMOStore();
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (mood === 'excited' && particlesRef.current) {
      const container = particlesRef.current;
      const colors = particleColors[mood];

      const particles = Array.from({ length: 12 }, (_, i) => {
        const el = document.createElement('div');
        el.className = 'particle';
        el.style.backgroundColor = colors[i % colors.length];
        el.style.width = `${6 + Math.random() * 8}px`;
        el.style.height = el.style.width;
        el.style.borderRadius = '50%';
        el.style.position = 'absolute';
        el.style.left = `${30 + Math.random() * 40}%`;
        el.style.top = `${30 + Math.random() * 40}%`;
        container.appendChild(el);
        return el;
      });

      anime({
        targets: particles,
        translateX: () => anime.random(-80, 80),
        translateY: () => anime.random(-80, 80),
        scale: [1, 0],
        opacity: [1, 0],
        duration: 1000,
        easing: 'easeOutQuad',
        complete: () => {
          particles.forEach((p) => p.remove());
        },
      });
    }
  }, [mood]);

  return (
    <>
      <div ref={particlesRef} className="particles-container" />
      {isSpeaking && (
        <div className="speaking-indicator">
          <span className="sound-wave" />
          <span className="sound-wave" />
          <span className="sound-wave" />
        </div>
      )}
    </>
  );
};

export default AnimationController;
