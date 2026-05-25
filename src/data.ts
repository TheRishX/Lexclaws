import { LegalService, PracticeArea, Testimonial, BlogPost, FAQItem } from './types';

export const BRAND_INFO = {
  name: 'Lex Claws',
  tagline: 'All in one legal solution',
  mission: 'To bridge the gap between people and the legal system by providing clear, accessible, and trustworthy legal solutions.',
  vision: 'To make legal support accessible, understandable, affordable, and trustworthy for individuals and businesses.',
  phone: '+919999714349', // Professional fallback number, or customizable
  email: 'info@lexclaws.com',
  whatsapp: 'https://wa.me/919999714349?text=Hello%20Lex%20Claws%2C%20I%20would%20like%20to%20get%20a%20legal%20consultation.',
  location: 'New Delhi, Delhi, India',
  founded: 2022,
  size: '51–200 employees'
};

export const SERVICES_DATA: LegalService[] = [
  {
    id: 'criminal-law',
    title: 'Criminal Law',
    description: 'Expert legal assistance for criminal cases, FIR filing, bail applications, police investigations, and robust boardroom or courtroom representation.',
    detailedPoints: [
      'Anticipatory & Regular Bail representation',
      'Filing or quashment of FIRs / Criminal Complaints',
      'Trial representation in Magistrate & Sessions Courts',
      'Appeals, Revisions, and Writs in High Courts',
      'Advisory on white-collar crimes and regulatory offenses'
    ],
    icon: 'ShieldAlert',
    category: 'litigation'
  },
  {
    id: 'family-law',
    title: 'Family Law',
    description: 'Compassionate and professional resolution for domestic arrangements, divorce proceedings, child custody, maintenance, and family settlements.',
    detailedPoints: [
      'Mutual Consent & Contested Divorce petitions',
      'Child Custody, Visitation rights, and guardianship disputes',
      'Maintenance, Alimony, and Domestic Violence complaints',
      'Drafting of Family Settlements and Partition Deeds',
      'Pre and post-marital legal consultations'
    ],
    icon: 'Users',
    category: 'litigation'
  },
  {
    id: 'cyber-law',
    title: 'Cyber Law & Tech Compliance',
    description: 'Pioneering defense and response for data privacy, cyberextortion, online financial frauds, social media abuse, and tech compliance.',
    detailedPoints: [
      'Reporting and quashing of cybercrime & online bank frauds',
      'Drafting tech policies, Terms of Use, and Privacy guidelines',
      'Representation before Adjudicating Officers and Cyber Tribunals',
      'Remediation for digital identity theft, harassment, and data leaks',
      'GDPR, PDPB, and digital intermediary liability auditing'
    ],
    icon: 'GlobeLock',
    category: 'cyber-ip'
  },
  {
    id: 'civil-law',
    title: 'Civil Law & Property Disputes',
    description: 'Protecting civil interests, recovering financial dues, drafting formal warnings, managing landlord struggles, and executing partition agreements.',
    detailedPoints: [
      'Property title search, validation and inheritance advice',
      'Recovery of money suits under Order XXXVII of CPC',
      'Representing landlord-tenant eviction disputes',
      'Challenging and seeking Temporary and Permanent Injunctions',
      'Drafting of Sale Deeds, Lease Agreements, and Gift Deeds'
    ],
    icon: 'Briefcase',
    category: 'litigation'
  },
  {
    id: 'contract-law',
    title: 'Contract Law & Advisory',
    description: 'Meticulous drafting, validation, and reviewing of non-disclosure letters, vendor terms, partnership treaties, and corporate compliance forms.',
    detailedPoints: [
      'Drafting of commercial vendor, employment, and NDAs',
      'Legal review of foreign and domestic commercial agreements',
      'Handling contract breach and damages dispute management',
      'Drafting and review of joint venture and distribution deeds',
      'Providing regulatory guidance for general corporate law'
    ],
    icon: 'FileText',
    category: 'corporate'
  },
  {
    id: 'trademark-services',
    title: 'Trademark & Intellectual Property',
    description: 'Safeguarding brands with global trademark registrations, handling registry objections, initiating cease-and-desist mandates, and corporate copyright compliance.',
    detailedPoints: [
      'Trademark search, application, and registry filings',
      'Representing Trademark Show Cause hearings',
      'Drafting replies to Trademark objection reports',
      'Filing and contestation of Trademark Oppositions',
      'Copyright registration for software, literature, and art'
    ],
    icon: 'Award',
    category: 'cyber-ip'
  },
  {
    id: 'cheque-bounce',
    title: 'Cheque Bounce Matters',
    description: 'Urgent and strategic execution under Section 138 of the Negotiable Instruments Act to recuperate long-standing commercial dues.',
    detailedPoints: [
      'Drafting and dispatch of formal Section 138 Statutory Notices',
      'Filing of Criminal Complaints before Magistrate courts',
      'Strategic settlement mediation and payment structures',
      'Defense in false cross-complaints of debt dishonor',
      'Execution of recovery awards and warrants'
    ],
    icon: 'ReceiptIndianRupee',
    category: 'litigation'
  },
  {
    id: 'legal-consultation',
    title: 'Legal Consultation & Strategy',
    description: 'On-demand online and offline consultations tailored for startups, retail entities, families, and individuals requiring instant legal diagnosis.',
    detailedPoints: [
      'Strategy formulation for pre-litigation conditions',
      'Reviewing existing case logs for second-opinion verdicts',
      'Structured legal opinion reporting on business setups',
      'Quick single-session consultations via high-speed video channels',
      'Pan-India advocate consultation arrangement'
    ],
    icon: 'Scale',
    category: 'consultation'
  }
];

export const PRACTICE_AREAS: PracticeArea[] = [
  { id: 'pa-1', name: 'Criminal Cases', description: 'Bails, FIR matters, trials, appeals, and white-collar defense.', iconName: 'Shield' },
  { id: 'pa-2', name: 'Civil Litigation', description: 'Property ownership disputes, recovery suits, injunctions, and civil appeals.', iconName: 'Activity' },
  { id: 'pa-3', name: 'Family Disputes', description: 'Divorces, maintenance files, mutual settlement resolutions, and domestic filings.', iconName: 'HeartHandshake' },
  { id: 'pa-4', name: 'Corporate Legal Support', description: 'Startups advisory, vendor agreements, compliance certifications, and company guidelines.', iconName: 'Building' },
  { id: 'pa-5', name: 'Intellectual Property', description: 'Trademarks, copyrights, trade secrets, show-cause replies, and copyright registry.', iconName: 'Sparkles' },
  { id: 'pa-6', name: 'Cyber Complaints', description: 'Advising on identity misuse, social abuse defenses, and financial network frauds.', iconName: 'Fingerprint' },
  { id: 'pa-7', name: 'Consumer Matters', description: 'Filing complaints in consumer forums, challenging poor service delivery, and securing refunds.', iconName: 'ShoppingBag' },
  { id: 'pa-8', name: 'Documentation Work', description: 'Statutes drafting, affidavits, sale deeds, lease registrations and legal opinion papers.', iconName: 'Scroll' },
  { id: 'pa-9', name: 'Arbitration & Settlement', description: 'Alternative dispute resolution outside litigation routes for corporate/private matters.', iconName: 'Scale' },
  { id: 'pa-10', name: 'Legal Notices', description: 'Drafting of formal legal warnings, demand notices, and responses to statutory warnings.', iconName: 'MailWarning' }
];

export const WHY_CHOOSE_US_DATA = [
  {
    title: 'Professional Expertise',
    description: 'Experienced legal advocates and regulatory consultants handling versatile niches under one banner.',
    icon: 'Gavel'
  },
  {
    title: 'Client-Centric Approach',
    description: 'We prioritize simplifying cumbersome legal processes, allowing you to focus on your recovery and stability.',
    icon: 'UserCheck'
  },
  {
    title: 'Online Accessibility',
    description: 'Digital-first consulting channels. Connect from anywhere, send digital briefs, and stay up-to-date online.',
    icon: 'Video'
  },
  {
    title: 'Fast Response',
    description: 'Expedited replies and priority appointment bookings for critical times like bails and cyber incidents.',
    icon: 'Flame'
  },
  {
    title: 'Transparent Guidance',
    description: 'Honest prognosis of legal possibilities, clear pricing structure, and objective feedback about choices.',
    icon: 'Eye'
  },
  {
    title: 'Multi-Domain Legal Support',
    description: 'Whether it is a startup trademark, a civil land dispute, or a family issue, we cover them collaboratively.',
    icon: 'Layers'
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    id: 't-1',
    name: 'Adv. Sameer Verma',
    role: 'Corporate Consultant & Director',
    content: 'Professional and quick legal guidance. The trademark process and registration hurdles were explained very clearly. Their team handles paperwork with immaculate care.',
    rating: 5,
    date: 'April 2026'
  },
  {
    id: 't-2',
    name: 'Priyanka Sharma',
    role: 'Business Owner',
    content: 'Very supportive team and responsive advocates. They helped us resolve a complicated commercial contract violation efficiently. They always answered our calls promptly.',
    rating: 5,
    date: 'March 2026'
  },
  {
    id: 't-3',
    name: 'Rajesh Singhal',
    role: 'Individual Client (Civil Dispute)',
    content: 'Reliable legal consultation platform with highly knowledgeable experts. The family estate partition guidelines provided saved us months of hostile negotiations.',
    rating: 5,
    date: 'February 2026'
  },
  {
    id: 't-4',
    name: 'Megha Dwivedi',
    role: 'Tech Startup Founder',
    content: 'Lex Claws helped us file trademark applications and responded to a complex registry objection swiftly. Highly recommended for cyber strategy and brand security.',
    rating: 5,
    date: 'May 2026'
  }
];

export const BLOGS_DATA: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'Understanding Section 138: Crucial Steps in Cheque Dishonour Matters',
    excerpt: 'A comprehensive legal guide about what to do immediately after a cheque bounce occurs, the statutory timeline, and send-receipt instructions.',
    category: 'Civil Law',
    date: 'May 12, 2026',
    readTime: '5 min read',
    content: 'Under Section 138 of the Negotiable Instruments Act, 1881, cheque bouncing is a criminal offense punishable with imprisonment up to two years or a fine up to double the cheque amount. Key elements to safeguard include issuing the mandated Statutory Legal Notice within 30 days of receiving the bank memo, giving the drawer 15 days from notice receipt to clear the dues, and filing a formal criminal lawsuit in Magistrate Court within 30 days if the amount is withheld. Fast response is absolutely crucial here as delay in notice dispatch can quash the claim eligibility.'
  },
  {
    id: 'blog-2',
    title: 'Preventing Online Financial Fraud: A Legal Shield Against Digital Exploitation',
    excerpt: 'Rising cybercrime requires rapid, structured defense measures. Learn how to legally register complaints and freeze associated recipient accounts.',
    category: 'Cyber Security',
    date: 'April 28, 2026',
    readTime: '6 min read',
    content: 'Online threats ranging from phishing to digital extortion and fake bank locks demand rapid security practices. The Golden Hour of cyber response requires registering the grievance on national cybercrime portals (cybercrime.gov.in) and notifying the bank. In India, cyber cells quickly liaise to place debit freezes on suspect bank accounts. Lex Claws assists victims under cybersecurity laws to trace tracking logs, present digital proof admissible in court, and navigate the recovery process with cyber tribunals.'
  },
  {
    id: 'blog-3',
    title: 'Navigating Mutual Consent Divorce: Essential Steps and Timeframes',
    excerpt: 'A clean overview of the legal framework surrounding Hindu Marriage Act mutual petitions, including cooling-off exceptions.',
    category: 'Family Law',
    date: 'March 15, 2026',
    readTime: '4 min read',
    content: 'Mutual consent divorce is a clean, less adversarial route to marriage dissolution governed by Section 13B of the Hindu Marriage Act. Key criteria dictate that both husband and wife must live separately for at least one year and establish mutual consensus on alimony, asset distribution, and child custody. The process is comprised of First Motion petition filing, followed by a mandatory 6-month cooling-off window (which can sometimes be waived off via strategic advocacy under specific Supreme Court directions), followed by the Second Motion final decree.'
  },
  {
    id: 'blog-4',
    title: 'Five Crucial Terms Every Startup Founders Contract Protocol Must Detail',
    excerpt: 'Avoid disputes later by ensuring IP assignment, termination terms, and non-disclosure terms are structured professionally from the start.',
    category: 'Intellectual Property',
    date: 'May 02, 2026',
    readTime: '7 min read',
    content: 'Many promising startups dissolve due to poorly structured shareholder agreements or missing founders agreements. Important clauses should cover: vesting periods for co-founders equity, distinct intellectual property assignments making sure the creative code or logo belongs fully to the company entity (not the individuals), realistic termination notice terms, structured dispute resolution mechanics (like fast-track arbitration), and strict confidentiality stipulations (NDAs to prevent proprietary asset poaching).'
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I schedule a virtual consultation with Lex Claws?',
    answer: 'Simply click the contact options on our website and select either our instant WhatsApp Consultation or general Mobile line. Our client support team will check attorney availability and schedule a secure video or call slot within 2 hours.'
  },
  {
    id: 'faq-2',
    question: 'What is the required timeline for issuing a cheque bounce legal notice?',
    answer: 'A statutory legal notice under Section 138 of the Negotiable Instruments Act must be served to the drawer within exactly 30 days of the platform receiving the cheque bounce memo from your bank.'
  },
  {
    id: 'faq-3',
    question: 'Are online legal consultations legally binding and confidential?',
    answer: 'Absolutely. All communications, draft file sharing, and virtual consultations are protected under lawyer-client privilege and absolute confidentiality standards, keeping your personal details completely secure.'
  },
  {
    id: 'faq-4',
    question: 'Can you help protect our trademark from imitators across India?',
    answer: 'Yes, Lex Claws facilitates comprehensive trademark search, registry filings, drafting responses to statutory registry objections, and initiating ceasefire/cease-and-desist warnings if an infringer reproduces your trademark assets.'
  }
];
