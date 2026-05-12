import * as LucideIcons from 'lucide-react';
import { ArrowRight } from 'lucide-react';

export default function ServiceCard({ service, index, onClick }) {
  const IconComponent = LucideIcons[service.icon] || LucideIcons.FileText;

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.();
    }
  };

  return (
    <div
      id={`service-card-${index}`}
      className="glass service-card"
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      style={{
        padding: '2rem',
        borderRadius: '16px',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px)';
        e.currentTarget.style.borderColor = 'rgba(212, 168, 67, 0.4)';
        e.currentTarget.style.boxShadow = '0 0 30px rgba(212, 168, 67, 0.15), 0 20px 40px rgba(0,0,0,0.3)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.borderColor = 'rgba(212, 168, 67, 0.15)';
        e.currentTarget.style.boxShadow = 'none';
      }}
    >
      {/* Top glow line */}
      <div style={{
        position: 'absolute',
        top: 0,
        left: '50%',
        transform: 'translateX(-50%)',
        width: '60%',
        height: '2px',
        background: 'linear-gradient(90deg, transparent, rgba(212, 168, 67, 0.5), transparent)',
        borderRadius: '2px',
      }} />

      {/* Icon */}
      <div style={{
        width: '52px',
        height: '52px',
        borderRadius: '12px',
        background: 'linear-gradient(135deg, rgba(212, 168, 67, 0.15), rgba(212, 168, 67, 0.05))',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: '1.25rem',
      }}>
        <IconComponent size={24} color="#d4a843" />
      </div>

      {/* Title */}
      <h3 style={{
        fontFamily: 'Outfit, sans-serif',
        fontWeight: 700,
        fontSize: '1.15rem',
        color: '#ffffff',
        marginBottom: '0.75rem',
      }}>
        {service.title}
      </h3>

      {/* Description */}
      <p style={{
        fontSize: '0.9rem',
        color: '#a0a0b0',
        lineHeight: 1.7,
        marginBottom: '1.25rem',
      }}>
        {service.description}
      </p>

      {/* Features */}
      {service.features && service.features.length > 0 && (
        <ul style={{
          listStyle: 'none',
          padding: 0,
          margin: 0,
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          marginBottom: '1.5rem',
          flex: 1,
        }}>
          {service.features.map((feature, i) => (
            <li key={i} style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.82rem',
              color: '#c0c0d0',
            }}>
              <span style={{
                width: '5px',
                height: '5px',
                borderRadius: '50%',
                background: '#d4a843',
                flexShrink: 0,
              }} />
              {feature}
            </li>
          ))}
        </ul>
      )}

      {/* View Pricing CTA */}
      <div className="service-card-cta" style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.4rem',
        fontSize: '0.88rem',
        fontWeight: 600,
        color: '#d4a843',
        marginTop: 'auto',
        paddingTop: '0.5rem',
        transition: 'gap 0.3s ease',
      }}>
        View Pricing
        <ArrowRight size={15} style={{ transition: 'transform 0.3s ease' }} />
      </div>
    </div>
  );
}
