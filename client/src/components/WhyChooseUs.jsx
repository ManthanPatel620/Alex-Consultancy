import { useRef, useState, useEffect } from 'react';
import { Percent, Monitor, ShieldCheck, Clock, HeadphonesIcon, FileCheck } from 'lucide-react';

const features = [
  {
    icon: Percent,
    title: '20% Discount',
    description: 'Get flat 20% off on all return filing services — the best rates in Talod.',
  },
  {
    icon: Monitor,
    title: '100% Online Service',
    description: 'All your work handled online. No need to visit our office for basic services.',
  },
  {
    icon: ShieldCheck,
    title: 'Expert Professionals',
    description: 'Qualified and experienced team ensuring accurate and compliant filings.',
  },
  {
    icon: Clock,
    title: 'Timely Filing',
    description: 'Never miss a deadline. We track due dates and file on time, every time.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Dedicated Support',
    description: 'Personal attention with direct phone support from Patel Ronak D. and Patel Meet S.',
  },
  {
    icon: FileCheck,
    title: 'Complete GST Solutions',
    description: 'From registration to filing to compliance — everything GST under one roof.',
  },
];

export default function WhyChooseUs() {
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
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-us"
      className="section"
      ref={ref}
      style={{
        background: 'linear-gradient(180deg, var(--color-primary) 0%, rgba(15, 52, 96, 0.15) 50%, var(--color-primary) 100%)',
      }}
    >
      <div className="container">
        <h2 className="section-title">
          Why Choose <span className="accent-text">Alex Consultancy</span>?
        </h2>
        <p className="section-subtitle">
          Trusted by 500+ clients across Talod and beyond. Here's what sets us apart.
        </p>

        <div
          className="why-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '1.25rem',
          }}
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                style={{
                  display: 'flex',
                  gap: '1.25rem',
                  padding: '1.5rem',
                  borderRadius: '14px',
                  background: 'rgba(22, 33, 62, 0.4)',
                  border: '1px solid rgba(212, 168, 67, 0.08)',
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? 'translateX(0)' : 'translateX(-20px)',
                  transition: `all 0.5s ease ${index * 0.1}s`,
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = 'rgba(22, 33, 62, 0.7)';
                  e.currentTarget.style.borderColor = 'rgba(212, 168, 67, 0.2)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'rgba(22, 33, 62, 0.4)';
                  e.currentTarget.style.borderColor = 'rgba(212, 168, 67, 0.08)';
                }}
              >
                <div style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: '12px',
                  background: 'rgba(212, 168, 67, 0.1)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}>
                  <Icon size={22} color="#d4a843" />
                </div>
                <div>
                  <h3 style={{
                    fontFamily: 'Outfit, sans-serif',
                    fontWeight: 600,
                    fontSize: '1.05rem',
                    color: '#ffffff',
                    marginBottom: '0.35rem',
                  }}>
                    {feature.title}
                  </h3>
                  <p style={{
                    fontSize: '0.88rem',
                    color: '#a0a0b0',
                    lineHeight: 1.6,
                  }}>
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) {
          .why-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          .why-grid { grid-template-columns: repeat(3, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
