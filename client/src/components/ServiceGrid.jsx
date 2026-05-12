import { useState, useEffect, useRef } from 'react';
import ServiceCard from './ServiceCard';
import ServiceDetailModal from './ServiceDetailModal';
import { getServices } from '../lib/api';
import servicesData from '../lib/servicesData';

export default function ServiceGrid() {
  const [services, setServices] = useState([]);
  const [isVisible, setIsVisible] = useState(false);
  const [activeService, setActiveService] = useState(null);
  const ref = useRef(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await getServices();
        if (res.success && res.data.length > 0) {
          // Merge API data with local pricing/fullDescription data
          const merged = res.data.map((apiService) => {
            const localMatch = servicesData.find(
              (s) => s.title === apiService.title
            );
            return localMatch
              ? { ...apiService, ...localMatch, _id: apiService._id }
              : apiService;
          });
          setServices(merged);
        } else {
          setServices(servicesData);
        }
      } catch {
        setServices(servicesData);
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
              <ServiceCard
                service={service}
                index={index}
                onClick={() => setActiveService(service)}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Service Detail Modal */}
      {activeService && (
        <ServiceDetailModal
          service={activeService}
          onClose={() => setActiveService(null)}
        />
      )}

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
