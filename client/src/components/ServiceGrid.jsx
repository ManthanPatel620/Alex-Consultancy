import { useState, useEffect, useRef } from 'react';
import ServiceCard from './ServiceCard';
import { getServices } from '../lib/api';

// Fallback services if API is unavailable
const fallbackServices = [
  {
    _id: '1',
    title: 'GST Filing & Compliance',
    description: 'Complete GST return filing services including GSTR-1, GSTR-3B, and annual returns. Stay compliant with timely filings.',
    icon: 'FileText',
    features: ['Monthly & Quarterly GST Returns', 'GST Reconciliation', 'Input Tax Credit Optimization', '20% Discount on Return Filing'],
  },
  {
    _id: '2',
    title: 'Accounting & Bookkeeping',
    description: 'Professional accounting services to keep your financial records accurate, organized, and audit-ready.',
    icon: 'Calculator',
    features: ['Daily Transaction Recording', 'Bank Reconciliation', 'Financial Statements', 'Profit & Loss Reports'],
  },
  {
    _id: '3',
    title: 'Income Tax Return',
    description: 'Expert income tax filing for individuals and businesses. Maximize deductions and ensure full compliance.',
    icon: 'IndianRupee',
    features: ['Individual & Business ITR', 'Tax Planning & Advisory', 'TDS Return Filing', 'Notice Handling & Response'],
  },
  {
    _id: '4',
    title: 'PAN Card Services',
    description: 'Quick and hassle-free PAN card application, correction, and reprint services for individuals and organizations.',
    icon: 'CreditCard',
    features: ['New PAN Application', 'PAN Correction & Update', 'PAN-Aadhaar Linking', 'Instant PAN via Aadhaar'],
  },
  {
    _id: '5',
    title: 'New GST Registration',
    description: 'End-to-end GST registration service. We handle the process from document preparation to certificate issuance.',
    icon: 'ShieldCheck',
    features: ['New Registration', 'Document Preparation', 'Application Tracking', 'Amendment & Cancellation'],
  },
  {
    _id: '6',
    title: 'Online Government Forms',
    description: 'Assistance with all types of online government forms and applications. Save time with our expert service.',
    icon: 'Globe',
    features: ['Government Portal Applications', 'License & Permit Forms', 'Subsidy Applications', 'Digital Signature Services'],
  },
  {
    _id: '7',
    title: 'New Passport Registration',
    description: 'Complete assistance with fresh passport applications. We guide you through documentation, form filling, and appointment booking.',
    icon: 'BookOpen',
    features: ['Fresh Passport Application', 'Document Verification', 'Appointment Scheduling', 'Tatkal & Normal Processing'],
  },
  {
    _id: '8',
    title: 'Passport Renewal',
    description: 'Hassle-free passport renewal services. We handle expired and damaged passport re-issuance with quick turnaround.',
    icon: 'RefreshCw',
    features: ['Expired Passport Renewal', 'Damaged Passport Reissue', 'Name & Address Changes', 'ECR/ECNR Stamp Updates'],
  },
];

export default function ServiceGrid() {
  const [services, setServices] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await getServices();
        if (res.success && res.data.length > 0) {
          setServices(res.data);
        } else {
          setServices(fallbackServices);
        }
      } catch {
        setServices(fallbackServices);
      }
    };
    fetchServices();
  }, []);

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
    <section id="services" className="section" ref={ref}>
      <div className="container">
        <h2 className="section-title">
          Our <span className="accent-text">Services</span>
        </h2>
        <p className="section-subtitle">
          Comprehensive financial solutions tailored for individuals and businesses.
          We make compliance simple, accurate, and affordable.
        </p>

        <div
          className="service-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(1, 1fr)',
            gap: '1.5rem',
          }}
        >
          {services.map((service, index) => (
            <div
              key={service._id || index}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? 'translateY(0)' : 'translateY(30px)',
                transition: `all 0.6s ease ${index * 0.1}s`,
              }}
            >
              <ServiceCard service={service} index={index} />
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (min-width: 640px) {
          .service-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (min-width: 1024px) {
          .service-grid { grid-template-columns: repeat(4, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
