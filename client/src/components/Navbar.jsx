import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    setIsMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      id="navbar"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 1000,
        padding: isScrolled ? '0.75rem 1.5rem' : '1.25rem 1.5rem',
        background: isScrolled ? 'rgba(26, 26, 46, 0.95)' : 'transparent',
        backdropFilter: isScrolled ? 'blur(20px)' : 'none',
        borderBottom: isScrolled ? '1px solid rgba(212, 168, 67, 0.1)' : '1px solid transparent',
        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
      }}
    >
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            textDecoration: 'none',
          }}
        >
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '10px',
            background: 'linear-gradient(135deg, #d4a843, #e8c56d)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            fontSize: '1.1rem',
            color: '#1a1a2e',
          }}>
            AC
          </div>
          <div>
            <div style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 700,
              fontSize: '1.2rem',
              color: '#ffffff',
              letterSpacing: '0.02em',
              lineHeight: 1.1,
            }}>
              ALEX
            </div>
            <div style={{
              fontSize: '0.65rem',
              fontWeight: 500,
              color: '#d4a843',
              letterSpacing: '0.15em',
              textTransform: 'uppercase',
            }}>
              Consultancy
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '2rem',
        }}
          className="desktop-nav"
        >
          <div style={{
            display: 'none',
            alignItems: 'center',
            gap: '0.25rem',
          }}
            className="nav-links"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                style={{
                  color: '#e8e8e8',
                  fontSize: '0.9rem',
                  fontWeight: 500,
                  padding: '0.5rem 1rem',
                  borderRadius: '8px',
                  transition: 'all 0.3s ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = '#d4a843';
                  e.target.style.background = 'rgba(212, 168, 67, 0.08)';
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = '#e8e8e8';
                  e.target.style.background = 'transparent';
                }}
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href="tel:9313255794"
            className="btn btn-primary nav-cta"
            style={{ display: 'none', fontSize: '0.85rem', padding: '0.65rem 1.5rem' }}
          >
            <Phone size={16} />
            Call Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
          className="mobile-toggle"
          style={{
            background: 'none',
            border: 'none',
            color: '#e8e8e8',
            cursor: 'pointer',
            padding: '0.5rem',
            display: 'block',
          }}
        >
          {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        style={{
          maxHeight: isMobileOpen ? '400px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
        className="mobile-menu"
      >
        <div style={{
          padding: '1rem 0',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.25rem',
        }}>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              style={{
                color: '#e8e8e8',
                padding: '0.75rem 1rem',
                borderRadius: '8px',
                fontSize: '0.95rem',
                fontWeight: 500,
                textDecoration: 'none',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.target.style.background = 'rgba(212, 168, 67, 0.08)';
                e.target.style.color = '#d4a843';
              }}
              onMouseLeave={(e) => {
                e.target.style.background = 'transparent';
                e.target.style.color = '#e8e8e8';
              }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:9313255794"
            className="btn btn-primary"
            style={{ marginTop: '0.75rem', fontSize: '0.9rem' }}
          >
            <Phone size={16} />
            Call Now
          </a>
        </div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (min-width: 768px) {
          .mobile-toggle { display: none !important; }
          .mobile-menu { display: none !important; }
          .nav-links { display: flex !important; }
          .nav-cta { display: inline-flex !important; }
        }
      `}</style>
    </nav>
  );
}
