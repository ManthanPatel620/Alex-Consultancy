import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import { submitContact } from '../lib/api';

const serviceOptions = [
  'GST Filing & Compliance',
  'Accounting & Bookkeeping',
  'Income Tax Return',
  'New Passport Registration',
  'Passport Renewal',
  'PAN Card Services',
  'New GST Registration',
  'Online Government Forms',
  'Other',
];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
};

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverMessage, setServerMessage] = useState('');

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      newErrors.name = 'Name must be at least 2 characters';
    }
    if (!/^\S+@\S+\.\S+$/.test(form.email)) {
      newErrors.email = 'Please enter a valid email address';
    }
    if (!/^[6-9]\d{9}$/.test(form.phone)) {
      newErrors.phone = 'Please enter a valid 10-digit mobile number';
    }
    if (!form.service) {
      newErrors.service = 'Please select a service';
    }
    if (form.message.length > 500) {
      newErrors.message = 'Message cannot exceed 500 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus('loading');
    try {
      const response = await submitContact(form);
      setStatus('success');
      setServerMessage(response.message || 'Thank you! We will contact you shortly.');
      setForm(initialForm);
      // Reset after 5 seconds
      setTimeout(() => {
        setStatus('idle');
        setServerMessage('');
      }, 5000);
    } catch (err) {
      setStatus('error');
      setServerMessage(err.message || 'Something went wrong. Please try again.');
      setTimeout(() => {
        setStatus('idle');
        setServerMessage('');
      }, 5000);
    }
  };

  return (
    <section id="contact" className="section" style={{
      background: 'linear-gradient(180deg, var(--color-primary) 0%, rgba(15, 52, 96, 0.2) 100%)',
    }}>
      <div className="container" style={{ maxWidth: '700px' }}>
        <h2 className="section-title">
          Get a <span className="accent-text">Free Consultation</span>
        </h2>
        <p className="section-subtitle">
          Fill in your details and we'll get back to you within 24 hours. All consultations are free and confidential.
        </p>

        {/* Success/Error Toast */}
        {(status === 'success' || status === 'error') && (
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '1rem 1.25rem',
              borderRadius: '12px',
              marginBottom: '1.5rem',
              background: status === 'success'
                ? 'rgba(34, 197, 94, 0.1)'
                : 'rgba(239, 68, 68, 0.1)',
              border: `1px solid ${status === 'success'
                ? 'rgba(34, 197, 94, 0.3)'
                : 'rgba(239, 68, 68, 0.3)'}`,
              animation: 'fadeInUp 0.4s ease-out',
            }}
          >
            {status === 'success' ? (
              <CheckCircle size={20} color="#22c55e" />
            ) : (
              <AlertCircle size={20} color="#ef4444" />
            )}
            <span style={{
              color: status === 'success' ? '#22c55e' : '#ef4444',
              fontSize: '0.92rem',
              fontWeight: 500,
            }}>
              {serverMessage}
            </span>
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          id="contact-form"
          className="glass"
          style={{
            padding: '2rem',
            borderRadius: '20px',
          }}
        >
          <div className="form-row" style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '1rem',
          }}>
            {/* Name */}
            <div className="form-group">
              <label className="form-label" htmlFor="contact-name">Full Name *</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                className={`form-input ${errors.name ? 'error' : ''}`}
                placeholder="e.g. Rajesh Patel"
                value={form.name}
                onChange={handleChange}
                disabled={status === 'loading'}
              />
              {errors.name && <p className="form-error">{errors.name}</p>}
            </div>

            {/* Email */}
            <div className="form-group">
              <label className="form-label" htmlFor="contact-email">Email Address *</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                className={`form-input ${errors.email ? 'error' : ''}`}
                placeholder="e.g. rajesh@example.com"
                value={form.email}
                onChange={handleChange}
                disabled={status === 'loading'}
              />
              {errors.email && <p className="form-error">{errors.email}</p>}
            </div>
          </div>

          <div className="form-row" style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: '1rem',
          }}>
            {/* Phone */}
            <div className="form-group">
              <label className="form-label" htmlFor="contact-phone">Mobile Number *</label>
              <input
                id="contact-phone"
                name="phone"
                type="tel"
                className={`form-input ${errors.phone ? 'error' : ''}`}
                placeholder="e.g. 9876543210"
                value={form.phone}
                onChange={handleChange}
                disabled={status === 'loading'}
                maxLength={10}
              />
              {errors.phone && <p className="form-error">{errors.phone}</p>}
            </div>

            {/* Service */}
            <div className="form-group">
              <label className="form-label" htmlFor="contact-service">Service Required *</label>
              <select
                id="contact-service"
                name="service"
                className={`form-select ${errors.service ? 'error' : ''}`}
                value={form.service}
                onChange={handleChange}
                disabled={status === 'loading'}
              >
                <option value="">Select a service...</option>
                {serviceOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              {errors.service && <p className="form-error">{errors.service}</p>}
            </div>
          </div>

          {/* Message */}
          <div className="form-group">
            <label className="form-label" htmlFor="contact-message">
              Message <span style={{ color: '#666' }}>(Optional)</span>
            </label>
            <textarea
              id="contact-message"
              name="message"
              className={`form-textarea ${errors.message ? 'error' : ''}`}
              placeholder="Tell us about your requirements..."
              value={form.message}
              onChange={handleChange}
              disabled={status === 'loading'}
              rows={4}
            />
            {errors.message && <p className="form-error">{errors.message}</p>}
            <div style={{
              textAlign: 'right',
              fontSize: '0.75rem',
              color: form.message.length > 450 ? '#ef4444' : '#666',
              marginTop: '0.25rem',
            }}>
              {form.message.length}/500
            </div>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn btn-primary"
            id="contact-submit"
            disabled={status === 'loading'}
            style={{
              width: '100%',
              padding: '1rem',
              fontSize: '1rem',
              marginTop: '0.5rem',
              opacity: status === 'loading' ? 0.7 : 1,
            }}
          >
            {status === 'loading' ? (
              <>
                <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} />
                Sending...
              </>
            ) : (
              <>
                <Send size={18} />
                Send Enquiry
              </>
            )}
          </button>

          <p style={{
            textAlign: 'center',
            fontSize: '0.78rem',
            color: '#666',
            marginTop: '1rem',
          }}>
            🔒 Your information is secure and will not be shared.
          </p>
        </form>
      </div>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @media (min-width: 640px) {
          .form-row { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
