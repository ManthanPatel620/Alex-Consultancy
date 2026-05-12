import { useEffect, useRef } from 'react';
import * as LucideIcons from 'lucide-react';
import { X, ArrowRight } from 'lucide-react';

export default function ServiceDetailModal({ service, onClose }) {
  const overlayRef = useRef(null);
  const modalRef = useRef(null);
  const IconComponent = LucideIcons[service.icon] || LucideIcons.FileText;

  // Lock body scroll & listen for Escape key
  useEffect(() => {
    document.body.classList.add('modal-open');

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', handleKeyDown);

    // Focus the modal for accessibility
    if (modalRef.current) modalRef.current.focus();

    return () => {
      document.body.classList.remove('modal-open');
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  // Close on backdrop click
  const handleOverlayClick = (e) => {
    if (e.target === overlayRef.current) onClose();
  };

  // Quick Inquiry — scroll to contact and pre-fill service
  const handleQuickInquiry = () => {
    onClose();

    // Small delay to let modal close animation play
    setTimeout(() => {
      const contactSection = document.getElementById('contact');
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: 'smooth' });
      }

      // Pre-fill the service dropdown
      const serviceSelect = document.getElementById('contact-service');
      if (serviceSelect) {
        const nativeInputValueSetter = Object.getOwnPropertyDescriptor(
          window.HTMLSelectElement.prototype,
          'value'
        ).set;
        nativeInputValueSetter.call(serviceSelect, service.title);
        serviceSelect.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }, 300);
  };

  return (
    <div
      className="modal-overlay"
      ref={overlayRef}
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      id="service-detail-modal"
    >
      <div
        className="modal-container glass"
        ref={modalRef}
        tabIndex={-1}
      >
        {/* Close Button */}
        <button
          className="modal-close-btn"
          onClick={onClose}
          aria-label="Close modal"
          id="modal-close-btn"
        >
          <X size={20} />
        </button>

        {/* Header */}
        <div className="modal-header">
          <div className="modal-icon-wrap">
            <IconComponent size={28} color="#d4a843" />
          </div>
          <div>
            <h2 id="modal-title" className="modal-title">{service.title}</h2>
            {service.category && (
              <span className="category-badge">{service.category}</span>
            )}
          </div>
        </div>

        {/* Divider */}
        <div className="modal-divider" />

        {/* Description */}
        <p className="modal-description">
          {service.fullDescription || service.description}
        </p>

        {/* Pricing Table */}
        {service.pricing && service.pricing.length > 0 && (
          <div className="pricing-section">
            <h3 className="pricing-heading">
              <LucideIcons.Tag size={16} color="#d4a843" />
              Pricing
            </h3>
            <table className="pricing-table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Price</th>
                </tr>
              </thead>
              <tbody>
                {service.pricing.map((row, i) => (
                  <tr key={i}>
                    <td>
                      {row.item}
                      {row.note && (
                        <span className="pricing-note">{row.note}</span>
                      )}
                    </td>
                    <td className="pricing-amount">{row.price}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Quick Inquiry Button */}
        <button
          className="btn btn-primary modal-inquiry-btn"
          onClick={handleQuickInquiry}
          id="modal-quick-inquiry"
        >
          Quick Inquiry
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
