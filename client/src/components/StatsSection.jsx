import { useState, useEffect, useRef } from 'react';
import { Users, Calendar, FileCheck, Award } from 'lucide-react';

const stats = [
  { icon: Users, value: 500, suffix: '+', label: 'Clients Served', duration: 2000 },
  { icon: Calendar, value: 10, suffix: '+', label: 'Years of Experience', duration: 1500 },
  { icon: FileCheck, value: 5000, suffix: '+', label: 'Returns Filed', duration: 2500 },
  { icon: Award, value: 99, suffix: '%', label: 'Client Satisfaction', duration: 2000 },
];

function AnimatedCounter({ value, suffix, duration, isVisible }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime = null;
    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * value));
      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };
    requestAnimationFrame(animate);
  }, [isVisible, value, duration]);

  return (
    <span>{count}{suffix}</span>
  );
}

export default function StatsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="stats"
      ref={ref}
      style={{
        padding: '4rem 1.5rem',
        background: 'linear-gradient(135deg, rgba(15, 52, 96, 0.3) 0%, rgba(26, 26, 46, 0.8) 100%)',
        borderTop: '1px solid rgba(212, 168, 67, 0.08)',
        borderBottom: '1px solid rgba(212, 168, 67, 0.08)',
      }}
    >
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: '2rem',
        }}
          className="stats-grid"
        >
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                style={{
                  textAlign: 'center',
                  padding: '1.5rem 1rem',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateY(0)' : 'translateY(20px)',
                  transition: `all 0.6s ease ${index * 0.15}s`,
                }}
              >
                <div style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: '14px',
                  background: 'rgba(212, 168, 67, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1rem',
                }}>
                  <Icon size={26} color="#d4a843" />
                </div>
                <div style={{
                  fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)',
                  fontFamily: 'Outfit, sans-serif',
                  fontWeight: 800,
                  color: '#ffffff',
                  lineHeight: 1.1,
                }}>
                  <AnimatedCounter
                    value={stat.value}
                    suffix={stat.suffix}
                    duration={stat.duration}
                    isVisible={isVisible}
                  />
                </div>
                <div style={{
                  fontSize: '0.9rem',
                  color: '#a0a0b0',
                  marginTop: '0.35rem',
                  fontWeight: 500,
                }}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .stats-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
