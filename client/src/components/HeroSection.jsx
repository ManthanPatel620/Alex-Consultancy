import { ArrowRight, PhoneCall, ChevronDown } from 'lucide-react';

export default function HeroSection() {
  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '6rem 1.5rem 4rem',
      }}
    >
      {/* Background gradient orbs */}
      <div style={{
        position: 'absolute',
        top: '-20%',
        right: '-10%',
        width: '600px',
        height: '600px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(212, 168, 67, 0.08) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-30%',
        left: '-15%',
        width: '500px',
        height: '500px',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(15, 52, 96, 0.3) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Grid pattern overlay */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: `
          linear-gradient(rgba(212, 168, 67, 0.03) 1px, transparent 1px),
          linear-gradient(90deg, rgba(212, 168, 67, 0.03) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      <div className="container" style={{
        position: 'relative',
        zIndex: 1,
        textAlign: 'center',
        maxWidth: '900px',
      }}>
        {/* Badge */}
        <div
          className="animate-fade-in-up"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.5rem 1.25rem',
            borderRadius: '9999px',
            background: 'rgba(212, 168, 67, 0.1)',
            border: '1px solid rgba(212, 168, 67, 0.2)',
            color: '#d4a843',
            fontSize: '0.85rem',
            fontWeight: 500,
            marginBottom: '2rem',
            animationDelay: '0.1s',
          }}
        >
          ✨ 20% Discount on First GST Filing
        </div>

        {/* Heading */}
        <h1
          className="animate-fade-in-up"
          style={{
            fontSize: 'clamp(2.2rem, 5.5vw, 4rem)',
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            color: '#ffffff',
            marginBottom: '1.5rem',
            lineHeight: 1.15,
            animationDelay: '0.25s',
          }}
        >
          Your Trusted Partner for{' '}
          <span className="animate-shimmer" style={{
            display: 'inline',
          }}>
            GST, Tax & Accounting
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="animate-fade-in-up"
          style={{
            fontSize: 'clamp(1rem, 2vw, 1.2rem)',
            color: '#a0a0b0',
            maxWidth: '650px',
            margin: '0 auto 2.5rem',
            lineHeight: 1.8,
            animationDelay: '0.4s',
          }}
        >
          Expert financial services by qualified professionals. From GST filing to income tax returns,
          we handle all your compliance needs so you can focus on growing your business.
        </p>

        {/* CTA Buttons */}
        <div
          className="animate-fade-in-up"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '1rem',
            flexWrap: 'wrap',
            animationDelay: '0.55s',
          }}
        >
          <button
            className="btn btn-primary"
            onClick={() => scrollTo('#contact')}
            id="hero-cta-primary"
          >
            Get Free Consultation
            <ArrowRight size={18} />
          </button>
          <a
            href="tel:7016793821"
            className="btn btn-outline"
            id="hero-cta-call"
          >
            <PhoneCall size={18} />
            Call: 70167 93821
          </a>
        </div>

        {/* Trust indicators */}
        <div
          className="animate-fade-in-up"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '2rem',
            marginTop: '3.5rem',
            flexWrap: 'wrap',
            animationDelay: '0.7s',
          }}
        >
          {[
            { value: '500+', label: 'Happy Clients' },
            { value: '10+', label: 'Years Experience' },
            { value: '99%', label: 'Success Rate' },
          ].map((item) => (
            <div key={item.label} style={{ textAlign: 'center' }}>
              <div style={{
                fontSize: '1.5rem',
                fontFamily: 'Outfit, sans-serif',
                fontWeight: 700,
                color: '#d4a843',
              }}>
                {item.value}
              </div>
              <div style={{
                fontSize: '0.8rem',
                color: '#a0a0b0',
                marginTop: '0.15rem',
              }}>
                {item.label}
              </div>
            </div>
          ))}
        </div>

        {/* Scroll indicator */}
        <div
          className="animate-float"
          style={{
            marginTop: '3rem',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            cursor: 'pointer',
            opacity: 0.5,
          }}
          onClick={() => scrollTo('#stats')}
        >
          <ChevronDown size={24} color="#a0a0b0" />
        </div>
      </div>
    </section>
  );
}
