const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const Service = require('./models/Service');

const services = [
  {
    title: 'GST Filing & Compliance',
    description: 'Complete GST return filing services including GSTR-1, GSTR-3B, and annual returns. Stay compliant with timely filings and expert guidance.',
    icon: 'FileText',
    features: [
      'Monthly & Quarterly GST Returns',
      'GST Reconciliation',
      'Input Tax Credit Optimization',
      '20% Discount on Return Filing'
    ],
    order: 1
  },
  {
    title: 'Accounting & Bookkeeping',
    description: 'Professional accounting services to keep your financial records accurate, organized, and ready for audit at all times.',
    icon: 'Calculator',
    features: [
      'Daily Transaction Recording',
      'Bank Reconciliation',
      'Financial Statements',
      'Profit & Loss Reports'
    ],
    order: 2
  },
  {
    title: 'Income Tax Return',
    description: 'Expert income tax filing for individuals and businesses. Maximize your deductions and ensure full compliance with IT regulations.',
    icon: 'IndianRupee',
    features: [
      'Individual & Business ITR',
      'Tax Planning & Advisory',
      'TDS Return Filing',
      'Notice Handling & Response'
    ],
    order: 3
  },
  {
    title: 'PAN Card Services',
    description: 'Quick and hassle-free PAN card application, correction, and reprint services for individuals and organizations.',
    icon: 'CreditCard',
    features: [
      'New PAN Application',
      'PAN Correction & Update',
      'PAN-Aadhaar Linking',
      'Instant PAN via Aadhaar'
    ],
    order: 4
  },
  {
    title: 'New GST Registration',
    description: 'End-to-end GST registration service. We handle the entire process from document preparation to certificate issuance.',
    icon: 'ShieldCheck',
    features: [
      'New Registration',
      'Document Preparation',
      'Application Tracking',
      'Amendment & Cancellation'
    ],
    order: 5
  },
  {
    title: 'Online Government Forms',
    description: 'Assistance with all types of online government forms and applications. Save time with our expert form-filling service.',
    icon: 'Globe',
    features: [
      'Government Portal Applications',
      'License & Permit Forms',
      'Subsidy Applications',
      'Digital Signature Services'
    ],
    order: 6
  },
  {
    title: 'New Passport Registration',
    description: 'Complete assistance with fresh passport applications. We guide you through documentation, form filling, and appointment booking.',
    icon: 'BookOpen',
    features: [
      'Fresh Passport Application',
      'Document Verification',
      'Appointment Scheduling',
      'Tatkal & Normal Processing'
    ],
    order: 7
  },
  {
    title: 'Passport Renewal',
    description: 'Hassle-free passport renewal services. We handle expired and damaged passport re-issuance with quick turnaround.',
    icon: 'RefreshCw',
    features: [
      'Expired Passport Renewal',
      'Damaged Passport Reissue',
      'Name & Address Changes',
      'ECR/ECNR Stamp Updates'
    ],
    order: 8
  }
];

async function seedDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing services
    await Service.deleteMany({});
    console.log('🗑️  Cleared existing services');

    // Insert new services
    const result = await Service.insertMany(services);
    console.log(`✅ Seeded ${result.length} services successfully`);

    result.forEach(s => {
      console.log(`   → ${s.title} (order: ${s.order})`);
    });

  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
  } finally {
    await mongoose.disconnect();
    console.log('🔌 Disconnected from MongoDB');
  }
}

seedDatabase();
