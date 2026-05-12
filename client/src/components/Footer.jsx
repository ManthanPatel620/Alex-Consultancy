import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';

const services = [
  'GST Filing',
  'Accounting',
  'Income Tax',
  'New Passport Registration',
  'Passport Renewal',
  'PAN Card',
  'GST Registration',
  'Online Forms',
];

const contacts = [
  { name: 'Patel Ronak', phone: '9313255794' },
  { name: 'Patel Meet', phone: '7016793821' },
];

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="footer"
      style={{
        background: 'linear-gradient(180deg, var(--color-primary) 0%, #0d0d1a 100%)',
        borderTop: '1px solid rgba(212, 168, 67, 0.1)',
        padding: '4rem 1.5rem 0',
      }}
    >
      <div className="container">
        <div className="footer-grid" style={{
          display: 'grid',
          gridTemplateColumns: '1fr',
          gap: '2.5rem',
          marginBottom: '3rem',
        }}>
          {/* Brand */}
          <div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              marginBottom: '1rem',
            }}>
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
                  fontSize: '1.15rem',
                  color: '#ffffff',
                  lineHeight: 1.1,
                }}>
                  ALEX
                </div>
                <div style={{
                  fontSize: '0.6rem',
                  fontWeight: 500,
                  color: '#d4a843',
                  letterSpacing: '0.15em',
                  textTransform: 'uppercase',
                }}>
                  Consultancy
                </div>
              </div>
            </div>
            <p style={{
              fontSize: '0.88rem',
              color: '#a0a0b0',
              lineHeight: 1.7,
              maxWidth: '300px',
            }}>
              Your trusted partner for GST, accounting, and tax compliance in Talod.
              Expert services at the best rates.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 600,
              fontSize: '1rem',
              color: '#ffffff',
              marginBottom: '1rem',
            }}>
              Our Services
            </h4>
            <ul style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              display: 'flex',
              flexDirection: 'column',
              gap: '0.6rem',
            }}>
              {services.map((service) => (
                <li key={service}>
                  <a
                    href="#services"
                    onClick={(e) => {
                      e.preventDefault();
                      document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      color: '#a0a0b0',
                      fontSize: '0.88rem',
                      textDecoration: 'none',
                      transition: 'color 0.3s',
                    }}
                    onMouseEnter={(e) => e.target.style.color = '#d4a843'}
                    onMouseLeave={(e) => e.target.style.color = '#a0a0b0'}
                  >
                    <ArrowUpRight size={13} />
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 600,
              fontSize: '1rem',
              color: '#ffffff',
              marginBottom: '1rem',
            }}>
              Contact Us
            </h4>
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '0.85rem',
            }}>
              {contacts.map((contact) => (
                <a
                  key={contact.phone}
                  href={`tel:${contact.phone}`}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.6rem',
                    color: '#a0a0b0',
                    fontSize: '0.88rem',
                    textDecoration: 'none',
                    transition: 'color 0.3s',
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.color = '#d4a843'}
                  onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0b0'}
                >
                  <Phone size={15} color="#d4a843" />
                  <span>{contact.name} — {contact.phone}</span>
                </a>
              ))}

              <a
                href="mailto:alexconsultancy1401@gmail.com"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  color: '#a0a0b0',
                  fontSize: '0.88rem',
                  textDecoration: 'none',
                  transition: 'color 0.3s',
                }}
                onMouseEnter={(e) => e.currentTarget.style.color = '#d4a843'}
                onMouseLeave={(e) => e.currentTarget.style.color = '#a0a0b0'}
              >
                <Mail size={15} color="#d4a843" />
                <span>alexconsultancy1401@gmail.com</span>
              </a>

              <div style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.6rem',
                color: '#a0a0b0',
                fontSize: '0.88rem',
              }}>
                <MapPin size={15} color="#d4a843" style={{ marginTop: '2px', flexShrink: 0 }} />
                <span>First Floor, MarketYard Complex, Talod</span>
              </div>

              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                color: '#a0a0b0',
                fontSize: '0.88rem',
              }}>
                <Clock size={15} color="#d4a843" />
                <span>Mon — Sat: 10:00 AM — 7:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(212, 168, 67, 0.08)',
          padding: '1.5rem 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '1rem',
        }}>
          <p style={{
            fontSize: '0.8rem',
            color: '#666',
          }}>
            © {new Date().getFullYear()} Alex Consultancy. All rights reserved.
          </p>
          <p style={{
            fontSize: '0.78rem',
            color: '#555',
            letterSpacing: '0.02em',
          }}>
            Design by <span style={{ color: '#d4a843' }}>Vraj Patel</span> and <span style={{ color: '#d4a843' }}>Manthan Patel</span>
          </p>
          <button
            onClick={scrollToTop}
            style={{
              background: 'rgba(212, 168, 67, 0.1)',
              border: '1px solid rgba(212, 168, 67, 0.2)',
              color: '#d4a843',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              fontSize: '0.8rem',
              cursor: 'pointer',
              transition: 'all 0.3s',
            }}
            onMouseEnter={(e) => {
              e.target.style.background = 'rgba(212, 168, 67, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.target.style.background = 'rgba(212, 168, 67, 0.1)';
            }}
          >
            ↑ Back to Top
          </button>
        </div>
      </div>

      <style>{`
        @media (min-width: 768px) {
          .footer-grid { grid-template-columns: 2fr 1fr 1.5fr !important; }
        }
      `}</style>
    </footer>
  );
}
