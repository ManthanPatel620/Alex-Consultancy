/**
 * Enriched service data with pricing information.
 * Used as fallback when API is unavailable and as the pricing source for modals.
 */

const servicesData = [
  {
    _id: '1',
    title: 'New GST Registration',
    description:
      'End-to-end GST registration service. We handle the process from document preparation to certificate issuance.',
    fullDescription:
      'Get your business GST-registered with zero hassle. Our team handles the entire process — from document preparation and application filing to follow-ups with the GST portal and certificate issuance. Whether you are a micro enterprise, small business, or medium-scale operation, we offer tailored packages with transparent pricing and guaranteed timelines.',
    icon: 'ShieldCheck',
    category: 'GST Services',
    features: [
      'New Registration',
      'Document Preparation',
      'Application Tracking',
      'Amendment & Cancellation',
    ],
    pricing: [
      { item: 'New GST — Micro Enterprise', price: '₹3,500' },
      { item: 'New GST — Small Business', price: '₹7,500' },
      { item: 'New GST — Medium Enterprise', price: '₹12,500' },
    ],
  },
  {
    _id: '2',
    title: 'GST Filing & Compliance',
    description:
      'Complete GST return filing services including GSTR-1, GSTR-3B, and annual returns. Stay compliant with timely filings.',
    fullDescription:
      'Stay fully compliant with India\'s GST regulations. We file GSTR-1, GSTR-3B, and annual returns on your behalf — ensuring accuracy, timely submission, and maximum Input Tax Credit (ITC) optimization. Choose from quarterly, monthly, or yearly filing packages based on your business size and turnover.',
    icon: 'FileText',
    category: 'GST Services',
    features: [
      'Monthly & Quarterly GST Returns',
      'GST Reconciliation',
      'Input Tax Credit Optimization',
      '20% Discount on First Filing',
    ],
    pricing: [
      { item: 'Quarterly Filing (Micro/Small)', price: '₹8,000' },
      { item: 'Quarterly Filing (Medium)', price: '₹15,000' },
      { item: 'Monthly Filing (Micro/Small)', price: '₹3,000' },
      { item: 'Monthly Filing (Medium)', price: '₹5,000' },
      { item: 'Yearly Filing (Micro)', price: '₹15,000' },
      { item: 'Yearly Filing (Small)', price: '₹20,000' },
      { item: 'Yearly Filing (Medium)', price: '₹25,000' },
    ],
  },
  {
    _id: '3',
    title: 'Accounting & Bookkeeping',
    description:
      'Professional accounting services to keep your financial records accurate, organized, and audit-ready.',
    fullDescription:
      'Our accounting and bookkeeping services ensure your financial records are always accurate, organized, and ready for audits or tax filings. From daily transaction recording and bank reconciliation to preparing profit & loss statements and balance sheets — we take the burden off your shoulders so you can focus on growing your business.',
    icon: 'Calculator',
    category: 'Accounting',
    features: [
      'Daily Transaction Recording',
      'Bank Reconciliation',
      'Financial Statements',
      'Profit & Loss Reports',
    ],
    pricing: [
      { item: 'Monthly Bookkeeping', price: 'Custom Quote', note: 'Based on transaction volume' },
      { item: 'Quarterly Financial Statements', price: 'Custom Quote' },
      { item: 'Annual Audit Preparation', price: 'Custom Quote' },
    ],
  },
  {
    _id: '4',
    title: 'Income Tax Return',
    description:
      'Expert income tax filing for individuals and businesses. Maximize deductions and ensure full compliance.',
    fullDescription:
      'File your Income Tax Return with confidence. Our CA-certified experts help individuals and businesses maximize deductions under Section 80C, 80D, and other provisions. We also handle TDS return filing with CA certification, respond to income tax notices, and provide year-round tax planning advisory to minimize your liability legally.',
    icon: 'IndianRupee',
    category: 'Taxation',
    features: [
      'Individual & Business ITR',
      'Tax Planning & Advisory',
      'TDS Return Filing',
      'Notice Handling & Response',
    ],
    pricing: [
      { item: 'Individual ITR Filing', price: '₹1,500' },
      { item: 'Tax Planning & Advisory', price: '₹2,500' },
      { item: 'TDS Return with CA Certificate', price: '₹7,000' },
      { item: 'Notice Handling / Response', price: '₹10,000' },
    ],
  },
  {
    _id: '5',
    title: 'PAN Card Services',
    description:
      'Quick and hassle-free PAN card application, correction, and reprint services for individuals and organizations.',
    fullDescription:
      'Get your PAN card issued, corrected, or reprinted with our quick and reliable service. We offer instant e-PAN generation via Aadhaar at just ₹200, along with new PAN applications, corrections, and PAN-Aadhaar linking assistance. All processes are completed digitally with minimal documentation.',
    icon: 'CreditCard',
    category: 'Identity / Legal',
    features: [
      'New PAN Application',
      'PAN Correction & Update',
      'PAN-Aadhaar Linking',
      'Instant PAN via Aadhaar',
    ],
    pricing: [
      { item: 'Instant E-PAN (via Aadhaar)', price: '₹200' },
      { item: 'New PAN Card Application', price: 'Custom Quote', note: 'Depends on applicant type' },
      { item: 'PAN Correction / Reprint', price: 'Custom Quote' },
    ],
  },
  {
    _id: '6',
    title: 'Online Government Forms',
    description:
      'Assistance with all types of online government forms and applications. Save time with our expert service.',
    fullDescription:
      'Navigating government portals can be confusing and time-consuming. We provide end-to-end assistance with all types of online government forms — from license and permit applications to subsidy forms and digital signature services. Our experts ensure your applications are error-free and submitted on time.',
    icon: 'Globe',
    category: 'Government Services',
    features: [
      'Government Portal Applications',
      'License & Permit Forms',
      'Subsidy Applications',
      'Digital Signature Services',
    ],
    pricing: [
      { item: 'Government Form Filing', price: 'Custom Quote', note: 'Varies by form type' },
      { item: 'Digital Signature Certificate', price: 'Custom Quote' },
      { item: 'License & Permit Applications', price: 'Custom Quote' },
    ],
  },
  {
    _id: '7',
    title: 'New Passport Registration',
    description:
      'Complete assistance with fresh passport applications. We guide you through documentation, form filling, and appointment booking.',
    fullDescription:
      'Apply for a fresh passport with complete peace of mind. Our team guides you through every step — from filling out the application form and preparing documents to booking your appointment at the Passport Seva Kendra. We offer both normal and Tatkal (instant) processing options to fit your timeline.',
    icon: 'BookOpen',
    category: 'Identity / Legal',
    features: [
      'Fresh Passport Application',
      'Document Verification',
      'Appointment Scheduling',
      'Tatkal & Normal Processing',
    ],
    pricing: [
      { item: 'New Passport (Normal)', price: '₹2,500' },
      { item: 'Instant / Tatkal Passport', price: '₹5,000' },
    ],
  },
  {
    _id: '8',
    title: 'Passport Renewal',
    description:
      'Hassle-free passport renewal services. We handle expired and damaged passport re-issuance with quick turnaround.',
    fullDescription:
      'Renew your expired or damaged passport with our hassle-free service. We handle everything from application filling and document verification to appointment scheduling and follow-up. Name changes, address updates, and ECR/ECNR stamp modifications are all covered under our renewal service.',
    icon: 'RefreshCw',
    category: 'Identity / Legal',
    features: [
      'Expired Passport Renewal',
      'Damaged Passport Reissue',
      'Name & Address Changes',
      'ECR/ECNR Stamp Updates',
    ],
    pricing: [
      { item: 'Passport Renewal', price: '₹2,000' },
    ],
  },
];

export default servicesData;
