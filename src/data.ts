import { LegalService, PracticeArea, Testimonial, BlogPost, FAQItem } from './types';

export const BRAND_INFO = {
  name: 'Lex Claws',
  tagline: 'All in one legal solution',
  mission: 'To bridge the gap between people and the legal system by providing clear, accessible, and trustworthy legal solutions.',
  vision: 'To build a future where legal support is accessible, affordable, and understandable for everyone — regardless of their background or location.',
  phone: '+91 70656 67880',
  phoneRaw: '917065667880',
  email: 'contact.lexclaws@gmail.com',
  location: 'Delhi, India',
  hours: 'Monday-Friday: 9AM - 7PM',
  whatsapp: 'https://wa.me/917065667880?text=Hello%20Lex%20Claws%2C%20I%20would%20like%20to%20get%20a%20legal%20consultation.',
  founded: 2025,
};

// Rich structure for our 11 services matching MD details
export interface RichService extends LegalService {
  badge: string;
  tagline: string;
  sections: {
    type: 'text' | 'list' | 'table' | 'steps';
    title: string;
    content?: string | string[];
    tableData?: {
      headers: string[];
      rows: string[][];
    };
  }[];
}

export const SERVICES_DATA: RichService[] = [
  {
    id: 'trademark',
    title: 'Trademark Registration',
    description: 'Safeguarding brands with global trademark registrations, handling registry objections, initiating cease-and-desist mandates, and corporate copyright compliance.',
    detailedPoints: [
      'Legal protection from infringement and misuse',
      'Exclusive brand identification and goodwill',
      'Asset creation for licensing/franchising',
      'Professional TM search and filing'
    ],
    icon: 'Award',
    category: 'cyber-ip',
    badge: 'Registry',
    tagline: 'Safeguard your brand identity and secure your unique marketplace assets.',
    sections: [
      {
        type: 'text',
        title: 'What is a Trademark?',
        content: 'A trademark is a unique symbol, logo, word, phrase, or combination that identifies and distinguishes your goods or services from those of others in the marketplace. It grants the owner legal protection and exclusive rights to use the mark, helping to safeguard brand identity and prevent unauthorized use.'
      },
      {
        type: 'list',
        title: 'Why Register a Trademark?',
        content: [
          'Legal protection from infringement and unauthorized use.',
          'Exclusive rights to use the mark under the Trade Marks Act, 1999.',
          'Builds unique brand identity, customer trust, and goodwill.',
          'Creates an intellectual property asset that can be licensed, sold, or franchised.',
          'Provides stronger legal remedies and compensation in case of commercial misuse.'
        ]
      },
      {
        type: 'list',
        title: 'Who Can Apply?',
        content: [
          'Individuals (sole creators or professionals).',
          'Startups and small businesses seeking brand protection.',
          'Partnership Firms, LLPs, and Private Limited Companies.',
          'Trusts, Societies, and NGOs.'
        ]
      },
      {
        type: 'table',
        title: 'Types of Trademarks You Can Register',
        tableData: {
          headers: ['Type', 'Description / Example'],
          rows: [
            ['Word Mark', 'TATA, AMUL, PEPSI (Plain text brand names)'],
            ['Logo & Device Mark', 'Apple logo, Nike swoosh (Visual graphic elements)'],
            ['Slogan / Tagline', 'Just Do It™, Taste the Thunder™ (Brand mottos)'],
            ['Sound Mark', 'ICICI jingle, Nokia tune (Distinct audio cues)'],
            ['Color Combination', 'Cadbury Purple (Unique brand color profiles)'],
            ['Shape Mark', 'Coca-Cola bottle (Distinctive product packaging shapes)'],
            ['Collective / Certification Mark', 'ISI, AGMARK (Assurance of quality and standards)']
          ]
        }
      },
      {
        type: 'steps',
        title: 'Trademark Registration Process in India',
        content: [
          'Trademark Search (Optional but Recommended) — Run deep searches on the official IP India public portal to ensure the brand mark is unique and available.',
          'Filing the Trademark Application — Form TM-A filed online or physically with the Registry. Government fees: ₹4,500 for individuals/startups and ₹9,000 for standard corporate applicants.',
          'Allotment of Application Number — Generates instantly on filing, allowing live tracking on the IP India portal.',
          'Vienna Codification — Appended to logo and device marks to categorize graphic content based on international standards.',
          'Examination Report (Within 3-6 Months) — Evaluated by the Trademark Examiner, who may issue objections under Section 9 (Descriptive/Non-distinctive) or Section 11 (Similar/Identical to existing marks).',
          'Objections Reply Filing — Submitted within 30 days of report receipt with legal grounds and proof of trademark usage.',
          'Trademark Hearing — Conducted in person or via video conferencing with the registrar to defend the application if objections persist.',
          'Publication in Trademark Journal — Published for 4 months to invite public opposition.',
          'Opposition Defense — Defend third-party oppositions by submitting counterstatements and evidence within specified statutory timelines.',
          'Registration & Certificate — If no opposition is filed or if decided in your favor, the trademark is officially registered. Valid for 10 years, renewable indefinitely.'
        ]
      },
      {
        type: 'table',
        title: 'Common Trademark Objections',
        tableData: {
          headers: ['Section Code', 'Meaning / Grounds of Objection'],
          rows: [
            ['Section 9(1)(a)', 'Lack of distinctiveness; too generic or general'],
            ['Section 9(1)(b)', 'Descriptive terms describing quality, quantity, or geographic origin'],
            ['Section 11', 'Similar or identical to an existing prior trademark application or registration'],
            ['Section 18(1)', 'Incorrect applicant details, faulty classification, or ownership disputes']
          ]
        }
      }
    ]
  },
  {
    id: 'copyright',
    title: 'Copyright Registration',
    description: 'Protect original literary, artistic, dramatic, musical, cinematographic, or software works. Secure copyright certificates with robust post-filing tracking.',
    detailedPoints: [
      'Legal evidence of creative ownership',
      'Basis for royalty and content licensing',
      'Strong legal protection against piracy',
      'International recognition under Berne Convention'
    ],
    icon: 'FileCode',
    category: 'cyber-ip',
    badge: 'IP Protection',
    tagline: 'Legal protection for original creative works of literature, art, software, and performance.',
    sections: [
      {
        type: 'text',
        title: 'What is Copyright?',
        content: 'Copyright is a bundle of legal rights granted to the creator of original works (literary, artistic, musical, dramatic, cinematographic, software, etc.) to control the use of their creations. It protects the original expression of an idea, not the idea, procedure, or method itself.'
      },
      {
        type: 'list',
        title: 'Works Protected Under Copyright',
        content: [
          'Literary works (books, articles, manuals, computer software, and source code).',
          'Musical works (musical compositions, scores, and accompanying lyrics).',
          'Dramatic works (theatrical scripts, plays, choreographic notations).',
          'Artistic works (paintings, drawings, photographs, graphic designs, architectural plans).',
          'Cinematograph films (movies, video clips, animation clips).',
          'Sound recordings (audio files, podcasts, musical tracks).'
        ]
      },
      {
        type: 'steps',
        title: 'Copyright Registration Process in India',
        content: [
          'Create Your Original Work — Prepare the final draft, manuscript, artwork, or software code.',
          'Prepare Documents — Assemble Form XIV, Statement of Particulars, copies of work, NOC from collaborators, and Power of Attorney.',
          'File Online Application — File the statutory request via the official copyright portal.',
          'Diary Number Issuance & 30-Day Wait — Mandatory wait period for objections from the general public.',
          'Handling Objections — File replies and legal justifications if third-party objections are raised.',
          'Examination — Reviewed by the Copyright Examiner to confirm uniqueness and compliance.',
          'Registration & Certificate — Issued upon successful evaluation, conferring absolute creative rights.'
        ]
      },
      {
        type: 'table',
        title: 'Copyright Government Fees Structure (2025)',
        tableData: {
          headers: ['Work Type', 'Government Fee'],
          rows: [
            ['Literary, Artistic, Software', '₹500'],
            ['Cinematographic films', '₹5,000'],
            ['Sound recordings', '₹2,000'],
            ['Work published by a company', '₹2,000'],
            ['Dramatic / Musical work', '₹2,000']
          ]
        }
      },
      {
        type: 'list',
        title: 'Important Structural Rules',
        content: [
          'Copyright does not protect short titles, slogans, or logos (apply for trademark instead).',
          'Registration is optional but serves as prima facie legal evidence in a court of law.',
          'Provides automatic international protection across member nations of the Berne Convention.',
          'Duration: Lifetime of the author + 60 years for literary, musical, and artistic works; 60 years from publication for cinematographic films and sound recordings.'
        ]
      }
    ]
  },
  {
    id: 'patent',
    title: 'Patent Registration',
    description: 'Secure exclusive 20-year monopolies for novel inventions. Manage provisional drafting, complete specifications, and First Examination replies.',
    detailedPoints: [
      'Exclusive commercial monopoly for 20 years',
      'Enhances startup valuation and capital funding',
      'Strategic licensing and annual royalty streams',
      'Robust global protection routes via PCT'
    ],
    icon: 'Cpu',
    category: 'cyber-ip',
    badge: 'Patent Office',
    tagline: 'Secure statutory patent rights for novel, inventive, and industrially applicable inventions.',
    sections: [
      {
        type: 'text',
        title: 'What is a Patent?',
        content: 'A Patent is a statutory right granted by the Government of India to the inventor for an invention that is new, inventive, and industrially applicable. It allows the inventor to exclude others from using, making, selling, or importing the invention for a duration of 20 years from the filing date.'
      },
      {
        type: 'table',
        title: 'Conditions for Patentability',
        tableData: {
          headers: ['Requirement', 'Description'],
          rows: [
            ['Novelty', 'The invention must be entirely new and not disclosed in any prior art globally.'],
            ['Inventive Step', 'Must involve a technical advance that is not obvious to a person skilled in the art.'],
            ['Industrial Use', 'The invention must be capable of being produced or used in any industry.'],
            ['Patentable Subject', 'Should not fall under the non-patentable categories of Section 3 or 4 of the Patents Act.']
          ]
        }
      },
      {
        type: 'table',
        title: 'Non-Patentable Inventions (Section 3 & 4 Highlights)',
        tableData: {
          headers: ['Clause', 'Non-Patentable Subject'],
          rows: [
            ['Section 3(a)', 'Frivolous inventions or anything contrary to public order, morality, or health.'],
            ['Section 3(c)', 'Discoveries of scientific principles, abstract theories, or laws of nature.'],
            ['Section 3(d)', 'New forms or uses of known substances without enhancement of therapeutic efficacy.'],
            ['Section 3(i)', 'Methods of surgery, treatment, or diagnosis of humans or animals.'],
            ['Section 3(k)', 'Mathematical methods, business models, algorithms, and computer programs per se.'],
            ['Section 3(p)', 'Traditional knowledge or aggregation of known properties.'],
            ['Section 4', 'Inventions relating to atomic energy (strictly barred from patent rights).']
          ]
        }
      },
      {
        type: 'steps',
        title: 'Patent Registration Process in India',
        content: [
          'Patent Search — Conduct a worldwide novelty search (using IP India, WIPO, Google Patents) to check prior art.',
          'Draft Specification — Draft provisional specification (to secure priority date) or complete specification with precise claims.',
          'File Application — Submit Form 1, Form 2, Form 3, and Form 5 online via the official patent portal.',
          'Publication — Automatic publication after 18 months, or early publication within 1 month using Form 9.',
          'Request for Examination (RFE) — File Form 18 within 48 months of priority. Startups/women can file Form 18A for expedited reviews.',
          'First Examination Report (FER) — Issued by the Controller outlining statutory objections and omissions.',
          'Response to FER — Respond in writing within 6 months, explaining claims and amending specifications if needed.',
          'Hearing — Attend virtual or in-person hearings with the Patent Controller if objections remain.',
          'Grant of Patent — Issued if all criteria are satisfied. Published in the official Patent Journal.'
        ]
      },
      {
        type: 'table',
        title: 'Patent Government Fees Structure',
        tableData: {
          headers: ['Entity Type', 'Filing Fee', 'Examination Fee', 'Annual Renewal'],
          rows: [
            ['Individual / Startup', '₹1,600', '₹4,000', '₹800 - ₹2,400/year'],
            ['Small Entity', '₹4,000', '₹10,000', '₹2,000 - ₹6,000/year'],
            ['Large Corporate Entity', '₹8,000', '₹20,000', '₹4,000 - ₹12,000/year']
          ]
        }
      }
    ]
  },
  {
    id: 'secretarial-services',
    title: 'Secretarial Services',
    description: 'Ensure full compliance with the Companies Act, 2013. Manage company incorporation, statutory registers, and event-based ROC filings.',
    detailedPoints: [
      'Hassle-free Private Limited & LLP incorporation',
      'Timely drafting of Board minutes and Agendas',
      'Seamless annual filing of AOC-4 and MGT-7',
      'Change in Directors, Office Address, or Share Capital'
    ],
    icon: 'FileText',
    category: 'corporate',
    badge: 'ROC Compliance',
    tagline: 'Expert corporate secretarial assistance and regulatory filings under the Companies Act, 2013.',
    sections: [
      {
        type: 'text',
        title: 'What Are Secretarial Services?',
        content: 'Secretarial services refer to professional support services provided to companies for handling legal, statutory, and regulatory compliances — especially under the Companies Act, 2013. These are delivered by Practicing Company Secretaries (PCS) and expert compliance professionals to ensure the business operates without regulatory friction.'
      },
      {
        type: 'table',
        title: 'Scope of Secretarial Services',
        tableData: {
          headers: ['Area of Service', 'Activities Included'],
          rows: [
            ['Company Law Compliance', 'ROC filings, organizing AGM/EGM, drafting Board resolutions & minutes'],
            ['Regulatory Approvals', 'Name changes, registered office shifting, director appointments & removals'],
            ['Statutory Registers', 'Maintenance of Register of Members, Directors, Share Transfers, and Charges'],
            ['Annual Filings', 'Filing of AOC-4, MGT-7, MGT-8, and other mandatory financial forms'],
            ['Event-Based Filings', 'Allotment of shares, share transfers, corporate restructuring, and buybacks'],
            ['Advisory Services', 'Professional guidance on Companies Act, FEMA, SEBI, and LLP laws'],
            ['XBRL Filings', 'Formatting and filing financial statements in standardized XBRL layouts']
          ]
        }
      },
      {
        type: 'table',
        title: 'Mandatory Annual Compliance Calendar (Pvt Ltd)',
        tableData: {
          headers: ['Due Date', 'Compliance Activity', 'Required Form'],
          rows: [
            ['30 April', 'Commencement of Business declaration', 'INC-20A'],
            ['30 June', 'MSME Half-yearly return', 'MSME-1'],
            ['30 September', 'Director KYC Verification', 'DIR-3 KYC'],
            ['30 October', 'Filing of Audited Financials', 'AOC-4'],
            ['30 November', 'Filing of Corporate Annual Return', 'MGT-7'],
            ['31 December', 'MSME Half-yearly return', 'MSME-1']
          ]
        }
      }
    ]
  },
  {
    id: 'direct-taxes',
    title: 'Direct Tax Services',
    description: 'Expert planning and filing of Income Tax, Corporate Tax, and capital gains. Resolve scrutiny notices and execute TDS compliances.',
    detailedPoints: [
      'Accurate filing of ITR 1 to ITR 7',
      'Corporate Tax filing, MAT, and DTAA advice',
      'Timely quarterly TDS calculation and returns',
      'Handling Income Tax appeals and scrutiny notices'
    ],
    icon: 'Coins',
    category: 'corporate',
    badge: 'Taxation',
    tagline: 'Minimize tax burden legally and manage all Direct Tax compliances with expert advice.',
    sections: [
      {
        type: 'text',
        title: 'What are Direct Taxes?',
        content: 'Direct taxes are those that are directly paid to the government by individuals, firms, or organizations on whom it is imposed. It cannot be shifted to others. The most common types are Income Tax, Corporate Tax, and Capital Gains Tax.'
      },
      {
        type: 'table',
        title: 'Types of Direct Taxes in India',
        tableData: {
          headers: ['Tax Category', 'Application & Rates'],
          rows: [
            ['Income Tax', 'Paid by individuals, HUFs, and partnership firms based on slab-based structures.'],
            ['Corporate Tax', 'Paid by domestic/foreign companies on net profits (22% or 25% for domestic plus surcharge).'],
            ['Minimum Alternate Tax (MAT)', 'Ensures companies with zero taxable income still pay a minimum tax (15% on book profits).'],
            ['Capital Gains Tax', 'Imposed on profits from sale of assets like property, shares, or gold (Short & Long-term rates).'],
            ['Securities Transaction Tax (STT)', 'Imposed on commercial trades of shares and derivatives on registered exchanges.']
          ]
        }
      },
      {
        type: 'table',
        title: 'Penalties for Direct Tax Non-Compliance',
        tableData: {
          headers: ['Default / Delay', 'Statutory Penalty / Consequence'],
          rows: [
            ['Late ITR Filing', '₹1,000 to ₹5,000 under Section 234F depending on income limits'],
            ['TDS Return Delay', '₹200 per day of delay under Section 234E'],
            ['Underreporting of Income', '50% to 200% of the tax due as assessed by the officer'],
            ['Non-payment of Advance Tax', 'Interest @ 1% per month under Sections 234B and 234C']
          ]
        }
      }
    ]
  },
  {
    id: 'gst',
    title: 'Indirect Tax Services / GST',
    description: 'End-to-end GST solutions including registration, monthly returns (GSTR-1, GSTR-3B), annual reconciliation, and dispute resolution.',
    detailedPoints: [
      'Fast GST registration and GSTIN issuance',
      'Accurate filing of GSTR-1 & GSTR-3B monthly',
      'Input Tax Credit (ITC) optimization and advice',
      'Responding to GST notices and cancellations'
    ],
    icon: 'Layers',
    category: 'corporate',
    badge: 'GST Office',
    tagline: 'Comprehensive, end-to-end GST compliance, return filings, and legal tax planning.',
    sections: [
      {
        type: 'text',
        title: 'What is GST Registration?',
        content: 'Goods and Services Tax (GST) is a comprehensive indirect tax levied on the supply of goods and services in India. GST Registration is mandatory for certain businesses exceeding statutory turnover limits and optional (voluntary) for others seeking input tax advantages.'
      },
      {
        type: 'table',
        title: 'Who Needs GST Registration?',
        tableData: {
          headers: ['Business Category', 'Threshold Limit / Requirement'],
          rows: [
            ['Turnover for Goods (Normal Category States)', 'Above ₹40 Lakhs in a financial year'],
            ['Turnover for Services (Normal Category States)', 'Above ₹20 Lakhs in a financial year'],
            ['Turnover for Special Category States', 'Above ₹10 Lakhs in a financial year'],
            ['Interstate Supply of Goods/Services', 'Mandatory regardless of annual turnover'],
            ['E-commerce Sellers (Amazon, Flipkart, etc.)', 'Mandatory from the start of operations'],
            ['Casual / Non-resident Taxable Persons', 'Mandatory for short-term sales or exhibitions'],
            ['Reverse Charge Mechanism (RCM) applicability', 'Mandatory for buyers of specified goods/services']
          ]
        }
      },
      {
        type: 'table',
        title: 'GST Return Filing Forms & Frequency',
        tableData: {
          headers: ['Form Name', 'Purpose of Form', 'Filing Frequency'],
          rows: [
            ['GSTR-1', 'Details of Outward Supplies (sales invoice data)', 'Monthly or Quarterly (QRMP)'],
            ['GSTR-3B', 'Summary return of sales, purchases, and taxes paid', 'Monthly'],
            ['GSTR-4', 'Simplified annual return for Composition Dealers', 'Annually'],
            ['GSTR-9', 'Comprehensive Annual Return for regular taxpayers', 'Annually'],
            ['GSTR-9C', 'Self-certified reconciliation statement (turnover > ₹5 Cr)', 'Annually']
          ]
        }
      }
    ]
  },
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    description: 'Accurate and daily financial ledger recording, bank reconciliation, cash flow tracking, and custom monthly financial reporting.',
    detailedPoints: [
      'Double-entry computerized ledger tracking',
      'Expert bank and credit card reconciliations',
      'Accurate profit & loss and balance sheet reports',
      'Seamless payroll processing and payroll tax calculation'
    ],
    icon: 'BookOpen',
    category: 'corporate',
    badge: 'Accounting',
    tagline: 'Establish robust financial foundations with daily transaction recording and bookkeeping.',
    sections: [
      {
        type: 'text',
        title: 'What is Bookkeeping?',
        content: 'Bookkeeping is the systematic recording, organizing, and tracking of a business’s financial transactions on a daily basis. It forms the solid foundation of all subsequent accounting, audits, tax preparation, and corporate financial reporting.'
      },
      {
        type: 'list',
        title: 'Key Components of Bookkeeping',
        content: [
          'Chart of Accounts (COA) — Custom lists of all assets, liabilities, equity, revenues, and expenses.',
          'Daybooks / Journals — Chronological logging of transactions with complete debit-credit records.',
          'General Ledgers — Categorized and summarized database of all accounts.',
          'Trial Balance — Periodical verification ensuring total debits equal total credits.',
          'Financial Statements — Profit & Loss, Balance Sheets, and Cash Flow Statements.'
        ]
      },
      {
        type: 'table',
        title: 'Manual vs. Online Cloud Bookkeeping',
        tableData: {
          headers: ['Feature', 'Manual / Paper Bookkeeping', 'Online / Cloud Bookkeeping'],
          rows: [
            ['Storage', 'Physical files and paper ledgers', 'Secured cloud databases (Tally, Zoho Books, QB)'],
            ['Speed', 'Slow, tedious, and manual data entries', 'Real-time sync and automated bank feeds'],
            ['Errors', 'Highly prone to mathematical mistakes', 'Automated balancing and double-entry safeguards'],
            ['Backups', 'High risk of physical loss or damage', 'Encrypted backups and secure instant exports']
          ]
        }
      }
    ]
  },
  {
    id: 'registration',
    title: 'Registration Services',
    description: 'Hassle-free corporate registrations including MSME/Udyam, Import-Export Code (IEC), FSSAI food licenses, PF/ESI registration, and ISO certification.',
    detailedPoints: [
      'Provident Fund (PF) & ESI registrations',
      'MSME/Udyam registration and Startup benefits',
      'Import-Export Code (IEC) application',
      'FSSAI food license registration or modification'
    ],
    icon: 'FileCheck',
    category: 'cyber-ip',
    badge: 'Government',
    tagline: 'Quickly secure government licenses and compliance registrations for your business.',
    sections: [
      {
        type: 'list',
        title: 'Comprehensive Registration Services Covered',
        content: [
          'PF & ESI Registration — Registration and monthly returns filing. Representing clients before Labour Commissioners, managing PF withdrawals, and handling compliances of Labour Laws like Bonus, Gratuity, etc.',
          'Shop & Establishment Registration — New registrations and official name/address changes on the license.',
          'MSME / Udyam Registration — Secured online registrations to get subsidies, priority loans, and late payment safeguards.',
          'Import Export Code (IEC) — Secured from DGFT, mandatory for cross-border shipping.',
          'Start-up India Registration — Formal recognition to unlock income tax exemptions and patent application concessions.',
          'FSSAI Food License — State/Central licenses or modifications for restaurants, manufacturers, and traders.',
          'ISO & NSIC Registration — Secure international standards credentials (ISO 9001, etc.) and government tender privileges.',
          'Digital Signature Certificate (DSC) — Issuing Class-3 encrypted tokens for ROC, Income Tax, and GST portals.'
        ]
      }
    ]
  },
  {
    id: 'traffic-challan',
    title: 'Traffic Challan',
    description: 'Expert resolution of wrongly issued traffic challans. Appeal automated e-challans, handle court summons, and manage vehicle compliances.',
    detailedPoints: [
      'Evaluation and contestation of false e-challans',
      'Representation in Traffic Court for summons',
      'Bail and release of impounded vehicles',
      'RTO and transport authority liaison services'
    ],
    icon: 'Car',
    category: 'litigation',
    badge: 'RTO Advisory',
    tagline: 'Professional legal advisory to handle e-challans, traffic court summons, and vehicle blacklistings.',
    sections: [
      {
        type: 'text',
        title: 'What is a Traffic Challan?',
        content: 'A Traffic Challan is a formal legal notice issued by transport authorities or traffic police for violating road safety rules under the Motor Vehicles Act, 1988. It can either be a physical Paper Challan or an automated, camera-generated E-Challan.'
      },
      {
        type: 'table',
        title: 'Common Traffic Violations & Statutory Fines',
        tableData: {
          headers: ['Violation', 'Standard Fine (M.V. Act Amendment 2019)'],
          rows: [
            ['Driving without a valid License', '₹5,000'],
            ['Drunk Driving', '₹10,000 + potential Jail term up to 6 months'],
            ['Overspeeding', '₹1,000 to ₹2,000 (LMV), ₹2,000 to ₹4,000 (HMV)'],
            ['Red Light Jumping', '₹1,000'],
            ['Driving without active insurance', '₹2,000'],
            ['Not wearing helmet / seatbelt', '₹1,000'],
            ['Dangerous Driving / Recklessness', '₹5,000 to ₹10,000 + License seizure'],
            ['Not giving way to emergency vehicles', '₹10,000']
          ]
        }
      },
      {
        type: 'list',
        title: 'Legal Consequences of Unpaid Challans',
        content: [
          'Court summons sent to your registered address.',
          'Temporary or permanent suspension of your Driving License.',
          'Vehicle impounding and blacklisting on the Parivahan RTO network.',
          'Inability to renew insurance, transfer ownership, or obtain fitness certificates.'
        ]
      },
      {
        type: 'steps',
        title: 'How to Contest a Wrong Challan',
        content: [
          'Identify the Issue — Search your challan on the official echallan.parivahan.gov.in portal.',
          'Gather Evidences — Collect proof (such as dashcam footage, GPS logs, or timestamped photos) showing you were not in violation.',
          'File a Dispute Online — Submit a dispute grievance explaining the error on the traffic police portal.',
          'Visit Traffic RTO / Court — If the dispute is unresolved online, attend the nearest traffic branch or court accompanied by an advocate to request quashing of the fine.'
        ]
      }
    ]
  },
  {
    id: 'bareacts',
    title: 'Bare Acts',
    description: 'Comprehensive digital portal of statutory Indian law codes, penal codes, and judicial interpretations. Complete bare acts references coming soon.',
    detailedPoints: [
      'Interactive lookup of statutory Indian law acts',
      'Latest amendments and constitutional schedules',
      'Case law comments and judicial precedents',
      'Complete reference of Indian Penal Code (IPC 1860) live'
    ],
    icon: 'Scale',
    category: 'consultation',
    badge: 'Legal Portal',
    tagline: 'Statutory Indian Law reference and digital repository of legal acts.',
    sections: [
      {
        type: 'text',
        title: 'Bare Acts Library — Coming Soon',
        content: 'We are building a highly organized, completely cross-referenced database of all major Indian legislations, bare acts, and amendments. From Code of Civil Procedure (CPC) to the latest Bharatiya Nyaya Sanhita (BNS) codes, find clean, searchable databases under one portal.'
      },
      {
        type: 'list',
        title: 'Available Bare Acts',
        content: [
          'The Indian Penal Code, 1860 (HMA / IPC Act 45 of 1860) — Live! Explore the comprehensive penal statutes, offenses, and sections on our interactive sub-page.'
        ]
      }
    ]
  },
  {
    id: 'Indianpenalcode',
    title: 'Indian Penal Code (Bare Act)',
    description: 'Fully searchable Indian Penal Code, 1860. Instant access to all 23 chapters, 511 sections, offenses classification, and statutory amendments.',
    detailedPoints: [
      'Search all 511 sections instantly',
      'Clean tabular view of offenses and punishments',
      'Bail and compoundability classification data',
      'Full IPC 1860 document references'
    ],
    icon: 'Scale',
    category: 'consultation',
    badge: 'Statutes',
    tagline: 'Comprehensive legal lookup for the Indian Penal Code, 1860 (Act No. 45 of 1860).',
    sections: [
      {
        type: 'text',
        title: 'The Indian Penal Code, 1860',
        content: 'The Indian Penal Code is the official criminal code of India. It is a comprehensive code intended to cover all substantive aspects of criminal law. Drafted in 1860 on the recommendations of the first Law Commission of India chaired by Thomas Babington Macaulay, it came into force in January 1862. It consists of 23 Chapters and 511 Sections.'
      },
      {
        type: 'table',
        title: 'Key Statutory Sections Lookup (IPC 1860)',
        tableData: {
          headers: ['Section', 'Offense / Description', 'Punishment', 'Bail Type'],
          rows: [
            ['Section 302', 'Murder (intentionally causing death)', 'Death sentence, or Life imprisonment, and Fine', 'Non-Bailable'],
            ['Section 307', 'Attempt to Murder', 'Imprisonment up to 10 years and Fine (or Life if hurt is caused)', 'Non-Bailable'],
            ['Section 378 / 379', 'Theft (dishonest taking of movable property)', 'Imprisonment up to 3 years, or Fine, or Both', 'Bailable / Warrant'],
            ['Section 406', 'Criminal Breach of Trust', 'Imprisonment up to 3 years, or Fine, or Both', 'Non-Bailable'],
            ['Section 420', 'Cheating and dishonestly inducing delivery of property', 'Imprisonment up to 7 years, and Fine', 'Non-Bailable'],
            ['Section 498A', 'Husband or relative of husband of a woman subjecting her to cruelty', 'Imprisonment up to 3 years and Fine', 'Non-Bailable']
          ]
        }
      }
    ]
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
    name: 'Sumit Pal',
    role: 'Startup Founder',
    content: 'Lexclaws helped us incorporate our startup quickly and efficiently. Highly recommended for secretarial and legal services.',
    rating: 5,
    date: 'April 2026'
  },
  {
    id: 't-2',
    name: 'Sumit Kumar',
    role: 'Owner of Universe Unveiled',
    content: 'Professional team with great expertise in GST and taxation matters. Smooth and timely filings.',
    rating: 5,
    date: 'March 2026'
  },
  {
    id: 't-3',
    name: 'Amit Kumar',
    role: 'Owner of Decorfy',
    content: 'Excellent service in company formation and ROC filings. Very responsive and reliable firm.',
    rating: 5,
    date: 'February 2026'
  },
  {
    id: 't-4',
    name: 'Himanshu Gupta',
    role: 'Owner of Khairiyat',
    content: 'Lexclaws handled our income tax appeals with precision. Very satisfied with their legal support.',
    rating: 5,
    date: 'May 2026'
  },
  {
    id: 't-5',
    name: 'Shubham Goswami',
    role: 'Owner of Bulk Prints & Vidya Patra',
    content: 'Bookkeeping and financial reports are accurate and delivered on time. Trusted accounting partner.',
    rating: 5,
    date: 'June 2026'
  }
];

export const BLOGS_DATA: BlogPost[] = [
  {
    id: 'account-freezing',
    title: '🔒 What Is Account Freezing in India?',
    excerpt: 'A frozen bank account means restricted access to your funds and transactions. Read this detailed guide on reasons and legal unfreezing routes.',
    category: 'Common Problems',
    date: 'Jan 30, 2026',
    readTime: '5 min read',
    content: `### What Is Account Freezing in India?

A **frozen bank account** means the bank or a government authority has **restricted access to your funds and transactions**. When an account is frozen, it means your bank puts restrictions on your account so that you **cannot freely use your money**. This is usually done to protect the banking system, comply with the law, or prevent misuse of funds.

*   ❌ You cannot withdraw cash
*   ❌ You cannot transfer money (UPI, NEFT, RTGS, IMPS)
*   ❌ Cheques and debit cards stop working
*   ✅ You *may sometimes still receive credits* (money coming in), but you cannot use the funds until the freeze is lifted.

---

### Common Reasons Why Bank Accounts Are Frozen in India

#### ⚖️ 1. Legal or Government Orders
Banks must freeze accounts when directed by:
*   Courts of competent jurisdiction
*   Income Tax Department
*   GST authorities
*   Police, Cyber Cell, or Enforcement agencies (e.g., ED)
This usually happens during active investigations, debt recovery proceedings, or formal attachment of property.

#### 🚨 2. Suspicious or Fraud-Related Transactions
If the bank notices:
*   Sudden high-value transactions inconsistent with your profile
*   Repeated unknown credits and subsequent rapid debits
*   Direct or indirect links to online fraud or cybercrime investigations (e.g., reports filed via national cybercrime helpline 1930)
The account may be frozen as a **precautionary safety step** even before a final verdict on guilt.

#### 🧾 3. KYC Not Completed or Outdated
Banks are legally mandated to keep customer records up-to-date. Your account may be frozen if:
*   PAN or Aadhaar is not linked
*   Address proof or identity proofs are outdated
*   KYC was never fully completed
This is one of the **most common and easiest** issues to resolve.

#### 💰 4. Loan Default or Bank Dues
If you have outstanding unpaid loans, credit card EMIs, or overdrafts **with the same bank**, the bank may execute their right to set-off and restrict your account until dues are cleared.

#### 💤 5. Long Period of Inactivity (Dormant Account)
If there is **no transaction for 2 years or more**, the bank may mark the account dormant and place a debit freeze to prevent fraudulent misuse.

---

### How to De-Freeze (Unfreeze) Your Bank Account in India

The exact process varies depending on *why* the account was frozen, but generally includes the following **main ways**:

#### 📞 1. Contact Your Bank Immediately
*   Visit your home branch immediately or contact customer care.
*   **Ask the bank: "Why is my account frozen?"** and ask for the freezing agency details (such as the Cyber Cell case/notice reference number).
*   Request a written, email, or SMS explanation with details.

#### 📄 2. Complete KYC or Resolve Compliance Issues
If the freeze is due to missing documents:
*   Submit the required documents (PAN, Aadhaar, address proof) to the branch.
*   Complete biometric or video KYC verification.
*   Once successfully verified, the bank typically lifts the debit freeze within 24-48 hours.

#### 💰 3. Clear Outstanding Debts or Dues
If the freeze is because of unpaid bank dues, simply clear the outstanding amount or negotiate a structured settlement with the bank.

#### ⚖️ 4. Legal or Police Freeze — Follow Legal Route
If the account is frozen due to a court case, tax attachment, or cybercrime investigation:
*   Contact the concerned investigating officer (IO) or department.
*   Submit written explanations, transactions logs, and supporting documents.
*   Obtain a formal **written order or No Objection Certificate (NOC)** for the removal of the freeze.
*   The bank will unfreeze *only* after receiving official clearance directly from the authorities or an order from the Court.
*   *Legal assistance is strongly advised in cybercrime and tax attachments.*

#### 👩‍⚖️ 5. Legal Remedies / Banking Ombudsman
If the bank delays or refuses to unfreeze your account without a valid, legally substantiated reason, you can file an official complaint with the **Banking Ombudsman** under the RBI Integrated Ombudsman Scheme, or approach the Consumer Court/High Court.

---

### Quick Summary of Practical Steps
1.  **Identify Reason**: Contact the bank to get the exact reason and authority details.
2.  **Submit KYC / Clear Dues**: If it is a minor compliance issue, furnish documents immediately.
3.  **Get NOC**: If it is a legal/police block, coordinate with authorities to submit proof and get a formal NOC.
4.  **Follow Up**: Keep written logs and applications of all interactions until access is restored.`
  },
  {
    id: 'wrongful-termination',
    title: 'Wrongful Termination in Indian Companies?',
    excerpt: 'Fired unfairly or without proper process? Learn your rights under the Industrial Disputes Act and Shops & Establishments Act.',
    category: 'Employee',
    date: 'Jan 22, 2026',
    readTime: '4 min read',
    content: `### What Is Wrongful Termination?

**Wrongful termination** means **removing an employee from a job unfairly or illegally**. It happens when a company fires an employee **without following Indian labour laws, without following the job contract, or without giving a fair chance to the employee**.

In simple words, if a company ends your job **without a proper reason or proper process**, it constitutes wrongful termination.

---

### Common Situations Where Termination Is Wrongful

An employee's termination may be classified as wrongful in the following cases:

1.  **Fired Without Notice or Salary**: The company does not provide the contractually mandated **notice period** (usually 1 to 3 months) or **salary instead of notice** as mentioned in the appointment letter.
2.  **Fired Without Proper Reason**: Firing without any proof of misconduct, poor performance evaluations, or genuine business redundancies.
3.  **Breach of Job Contract**: Terminating the employee in direct violation of the appointment letter, company policies, or service conditions.
4.  **No Fair Enquiry for Misconduct**: Accusing the employee of fraud, theft, or misconduct but conducting no domestic enquiry, denying them a chance to present defenses.
5.  **Retaliatory Firing**: Firing because the employee complained about sexual harassment (PoSH), reported illegal activities (whistleblowing), took authorized maternity leave, or joined a registered trade union.
6.  **Discriminatory Termination**: Firing an employee based on gender, pregnancy, religion, caste, or disability.

---

### Laws That Protect Employees in India

Different laws protect employees depending on their job role:

#### 🔹 Industrial Disputes Act, 1947
Applies mainly to **workers, factory laborers, clerical, and technical staff** (defined as "workmen").
*   Termination is illegal if the employer fails to provide mandatory notice or retrenchment compensation.
*   Workmen are entitled to seek **reinstatement with full back wages**, or significant compensation, by filing before the Labour Court.

#### 🔹 Shops and Establishments Act (State-Specific)
Covers the majority of **private office employees, IT professionals, and retail workers**.
*   The Act dictates that employers must give 30 days of notice (or pay in lieu of notice) and must record valid, logical reasons for terminating service.

#### 🔹 Maternity Benefit Act, 1961
Filing a discharge notice or firing a female employee during her pregnancy or statutory maternity leave is **strictly illegal** and carries criminal penalties for employers.

#### 🔹 Indian Contract Act, 1872
If the employer breaks the agreed-upon job contract or terms, the employee can sue for damages, unpaid salary dues, and breach of agreement in Civil Courts.

---

### Legal Remedies: What Can an Employee Do?
*   **Send a Legal Notice**: Send a formal legal warning through an advocate demanding reinstatement, salary dues, or retrenchment compensation.
*   **Approach the Labour Commissioner**: File a conciliation petition under the Industrial Disputes Act.
*   **File a Suit in Labour Court**: Seek relief like reinstatement, damages, or payout of outstanding dues.
*   **Approach Civil Courts**: For employees in managerial or supervisory roles (who are not classified as "workmen" under the I.D. Act), filing a civil suit for damages is the primary legal remedy.`
  },
  {
    id: 'divorce-filing',
    title: 'How to File Divorce in India',
    excerpt: 'A step-by-step look at Mutual Consent vs Contested Divorce under Indian family laws, timelines, and required documents.',
    category: 'Family Issues',
    date: 'Jan 06, 2026',
    readTime: '6 min read',
    content: `### How to File Divorce in India

Filing for divorce in India depends mainly on **how you want to divorce** (mutual consent or contested) and **under which law your marriage falls**. Here’s a clear, step-by-step explanation.

---

### 1. Identify the Applicable Marriage Law
Indian family law is heavily categorized by religion:
*   **Hindus, Sikhs, Jains, Buddhists**: Governed by the *Hindu Marriage Act, 1955*.
*   **Muslims**: Governed by *Muslim Personal Law / Dissolution of Muslim Marriages Act, 1939*.
*   **Christians**: Governed by the *Indian Divorce Act, 1869*.
*   **Inter-Religion / Court Marriages**: Governed by the *Special Marriage Act, 1954*.

---

### 2. Types of Divorce in India

#### A. Mutual Consent Divorce (Fast & Collaborative)
*   **Requirements**: Both partners must live separately for at least 1 year, and establish mutual agreement on three elements: alimony/maintenance, child custody arrangements, and division of shared property.
*   **Timeline**: 6 months to 1 year. The mandatory 6-month cooling-off period can sometimes be waived by the court based on specific supreme court guidelines.

#### B. Contested Divorce (Adversarial)
Filed by one spouse when the other disagrees, based on statutory grounds:
*   **Cruelty**: Mental or physical harm.
*   **Adultery**: Partner having voluntary sexual intercourse outside marriage.
*   **Desertion**: Abandonment without reasonable cause for at least 2 consecutive years.
*   **Conversion**: Changing religion.
*   **Unsoundness of Mind**: Incurable mental illness.
*   **Domestic Violence** or criminal records.
*   **Timeline**: 2 to 5 years or more.

---

### 3. Step-by-Step Legal Process
1.  **Hire a Family Advocate**: Retain competent legal counsel to draft the petition.
2.  **File Petition in Family Court**: Submitted to the family court in the jurisdiction where marriage was solemnized or where the couple last lived together.
3.  **Court Summons / Notice**: Spouses receive official notices to appear.
4.  **Mediation / Counselling**: Court-mandated attempts to explore reconciliation.
5.  **Hearings & Recording Evidence**: If contested, trials involve examination of witnesses, records, and allegations.
6.  **Final Judgment & Decree**: Court grants the dissolution order.

---

### 4. Important Documents Required
*   Marriage Certificate or Wedding Invitation card.
*   Address proofs and identity proofs of both spouses.
*   Wedding photographs.
*   Evidence of separate living (such as lease agreements).
*   Income Tax Returns (ITR) or salary slips (crucial for alimony/maintenance calculations).
*   Proof supporting contested grounds (medical logs, FIRs, messages).

---

### 5. Essential Rights Protected during Divorce
*   **Maintenance / Alimony**: Section 24 (temporary support during trial) and Section 25 (permanent alimony) of HMA ensure the financially dependent spouse is supported.
*   **Child Custody**: Governed by the child’s best interests, establishing joint custody, sole custody, or visitation rights.
*   **Right to Residence**: Wives are legally entitled to reside in the matrimonial shared household during the pendency of proceedings.
*   **Stridhan Recovery**: Complete recovery of all wedding gifts, jewelry, and cash given to the wife at the time of marriage.`
  },
  {
    id: 'posh-workplace',
    title: 'Sexual Harassment of Women at Workplace in India (PoSH)',
    excerpt: 'Comprehensive compliance guidelines under the PoSH Act 2013 for employers, Internal Complaints Committees, and employee safety.',
    category: 'Women',
    date: 'Jul 18, 2025',
    readTime: '8 min read',
    content: `### Understanding the PoSH Act, 2013

In 2013, the Indian Government enacted the **Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013** (commonly known as the **PoSH Act**) to create safe, secure, and enabling workspaces for women.

---

### Is PoSH Applicable to Small & Medium Enterprises (SMEs)?

Absolutely. The PoSH Act is **mandatory for every workplace, establishment, firm, company, or NGO comprising 10 or more employees**, including both public and private sectors, schools, hospitals, and shops. It is relevant even if:
*   The office has zero female employees (stating readiness for compliance).
*   Employees work remotely, on contract, or as freelancers.

Non-compliance with the PoSH Act attracts **heavy penalties, including a fine of up to ₹50,000**, and habitual offenses can lead to **cancellation of business licenses** or incorporation charters.

---

### Key Responsibilities of an Employer under PoSH

Employers are legally bound to focus on both the *prevention* and *redressal* of sexual harassment at the workplace:

1.  **Formulate a Strict PoSH Policy**: Draft a comprehensive, easily understandable internal policy declaring zero tolerance for harassment.
2.  **Constitute an Internal Complaints Committee (ICC)**: Mandatory for offices with 10+ employees.
3.  **Display Penal Consequences**: Post clearly visible signs at prominent office locations stating details about PoSH offenses, penalties, and ICC contact names.
4.  **Conduct Awareness Workshops**: Periodically train employees on what constitutes harassment and the legal remedies available.
5.  **Support Legal Actions**: Assist the victim if she chooses to file a criminal complaint (FIR) under the Indian Penal Code (IPC) alongside internal proceedings.
6.  **Submit Annual Reports**: Ensure the ICC files annual summary statements outlining cases received, resolved, and awareness programs held to the District Officer.

---

### Structure of the Internal Complaints Committee (ICC)

The ICC is a 4-member internal tribunal holding office for a maximum of 3 years:
*   **Presiding Officer**: Must be a woman employed at a senior position within the organization.
*   **2 Internal Members**: Selected from among employees committed to the cause of women or possessing legal/social work experience.
*   **1 External Member**: Chosen from amongst NGOs, women's associations, or a lawyer specializing in PoSH laws to ensure unbiased evaluations.
*   *Note: At least half (50%) of the total members of the ICC must be women.*

---

### Why Should Employers Prioritize PoSH?
Creating a safe, secure, and professional workplace increases employee retention, improves productivity, and builds strong corporate repute, keeping the company completely safe from severe legal liabilities and statutory fines.`
  },
  {
    id: 'adoption-laws',
    title: 'Adoption Under Different Laws in India',
    excerpt: 'An overview of HAMA 1956, Guardians and Wards Act 1890, and CARA guidelines for domestic and inter-country adoptions.',
    category: 'Adoption',
    date: 'Jul 18, 2025',
    readTime: '6 min read',
    content: `### Legal Adoption in India

Adoption is a legal process of establishing a parent-child relationship between persons who are not related by birth. It allows parentless and orphan children to have a home, family, and legal name, while enabling childless couples to have a child of their own.

Adoption via legal course ensures irrevocable rights to both adoptive parents and the adopted child. In India, three main frameworks govern adoption:

---

### 1. The Hindu Adoptions and Maintenance Act, 1956 (HAMA)
HAMA governs adoptions among **Hindus, Buddhists, Jains, and Sikhs**. It changed years of restrictions by removing gender-based limitations.

#### 🔹 Who Can Adopt under HAMA?
*   **Any Hindu Male**: Must be an adult of sound mind. If married, he must obtain the written consent of his living wife (unless she has renounced the world, converted, or is declared of unsound mind by a court).
*   **Any Hindu Female**: Must be an adult of sound mind, and either unmarried, widowed, divorced, or having a husband who is legally incapacitated or has renounced the world.

#### 🔹 Who Can Be Adopted?
*   Must be a Hindu who has not been adopted before.
*   Must be unmarried and **below the age of 15 years** (unless community customs explicitly permit adopting married or older children).

---

### 2. The Guardians and Wards Act, 1890 (GWA)
Muslims, Christians, Parsis, and Jews do not have specific religious personal laws for adoption. Therefore, they must approach the court under the **Guardians and Wards Act, 1890**.
*   **Guardian-Ward Relationship**: GWA does *not* confer the status of a biological child or legal heir to the adopted child. It only establishes a legal "Guardian-Ward" relationship.
*   **Duration**: The guardianship status automatically expires when the child turns 21.
*   **Property Rights**: The ward does not have any automatic right of inheritance. Guardians can bequeath property to the ward only via a Will, which can be legally challenged by blood relatives.

---

### 3. CARA Guidelines & Inter-Country Adoptions
Adoptions by foreign nationals or Non-Resident Indians (NRIs) are regulated by the **Central Adoption Resource Authority (CARA)** under the Ministry of Women and Child Development.

#### 🔹 Key Steps for CARA Adoption:
1.  **Register Online**: Prospective adoptive parents register on the CARA portal.
2.  **Home Study Report**: Completed by certified agencies to verify the financial, social, and psychological fitness of parents.
3.  **Child Matching**: CARA refers child profiles based on parental preferences.
4.  **Court Order**: Dedicated district courts pass final, binding adoption decrees within a statutory target of 2 months.
5.  **Post-Adoption Follow-up**: Mandatory progress monitoring by authorities for 2 years after adoption.`
  },
  {
    id: 'adoption-hindus',
    title: 'Adoption Among Hindus',
    excerpt: 'Specific statutory rules, capacity declarations, age differences, and legal outcomes under the Hindu Adoptions Act 1956.',
    category: 'Adoption',
    date: 'Jul 18, 2025',
    readTime: '5 min read',
    content: `### Adoption among Hindus under HAMA, 1956

The **Hindu Adoptions and Maintenance Act, 1956 (HAMA)** completely codified and reformed the law of adoption for Hindus, Buddhists, Jains, and Sikhs. It came into force on **December 21, 1956**.

Prior to this Act, only male children could be adopted, and women were barred from adopting in their own capacity. HAMA removed these prejudices, allowing the adoption of both boys and girls.

---

### Statutory Conditions for a Valid HAMA Adoption

For an adoption to be legally valid under HAMA, the following conditions must be strictly satisfied:

#### 1. Capacity of the Adoptive Father (Male)
*   Must be of sound mind and not a minor.
*   If he has a living wife, he **must obtain her consent** (unless she has renounced the world, ceased to be a Hindu, or is declared of unsound mind by a court).

#### 2. Capacity of the Adoptive Mother (Female)
*   Must be of sound mind and not a minor.
*   Must be unmarried, widowed, divorced, or if married, her husband must be legally incapacitated (unsound mind, renounced the world, or ceased to be Hindu).
*   *Note: If a woman is married and her husband is healthy/Hindu, the right of adoption rests with the husband with her consent.*

#### 3. Age Difference Rules
*   If a **male adopts a female child**, the adoptive father must be **at least 21 years older** than the child.
*   If a **female adopts a male child**, the adoptive mother must be **at least 21 years older** than the child.

#### 4. Existing Children Restraints
*   If adopting a **son**, the parents must *not* have a living Hindu son, grandson, or great-grandson.
*   If adopting a **daughter**, the parents must *not* have a living Hindu daughter or granddaughter.

#### 5. Additional Rules
*   The same child cannot be adopted simultaneously by two or more parents.
*   The biological parents/guardian must voluntarily give the child, and the adoptive parents must accept the child, with an intent to transfer them from their family of birth.

---

### Legal Effect of a Valid Adoption
*   **Irrevocable Status**: A valid adoption cannot be cancelled, annulled, or returned by either the parents or the child.
*   **Full Legal Heirship**: The adopted child becomes a full legal child of the adoptive parents for all purposes with effect from the date of adoption, retaining equal inheritance rights as biological children.
*   **Property Retention**: Any property vested in the child prior to adoption continues to vest in them, along with associated biological maintenance obligations if any.`
  }
];

export const FAQS_DATA: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'How do I schedule a virtual consultation with Lex Claws?',
    answer: 'Simply click the WhatsApp or Direct Call buttons on our website. You can connect instantly to our senior advocates or schedule a video consultation at your preferred timing.'
  },
  {
    id: 'faq-2',
    question: 'What is the required timeline for issuing a cheque bounce legal notice?',
    answer: 'A statutory legal notice under Section 138 of the Negotiable Instruments Act must be served to the drawer within exactly 30 days of receiving the cheque bounce memo from your bank.'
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

// Complete privacy policies
export const PRIVACY_POLICY = `## Privacy Policy

**Effective Date: July 18, 2026**

Lex Claws ("we," "us," or "our") operates the Lex Claws legal portal. This page informs you of our policies regarding the collection, use, and disclosure of personal data when you use our Service and the choices you have associated with that data.

### 1. Information Collection and Use
We collect several different types of information for various purposes to provide and improve our Service to you.

#### Types of Data Collected:
*   **Personal Data**: While using our Service or submitting our Enquiry Forms, we may ask you to provide us with certain personally identifiable information that can be used to contact or identify you ("Personal Data"). Personally identifiable information may include, but is not limited to:
    *   Email address
    *   First name and last name
    *   Phone number
    *   Address, State, Province, ZIP/Postal code, City
    *   Legal case details and documentation briefs
*   **Usage Data**: We may also collect information on how the Service is accessed and used.

### 2. Use of Data
Lex Claws uses the collected data for various purposes:
*   To provide and maintain our Service
*   To notify you about changes to our Service
*   To allow you to participate in interactive features of our Service when you choose to do so
*   To provide customer support and legal intake reviews
*   To gather analysis or valuable information so that we can improve our Service
*   To monitor the usage of our Service
*   To detect, prevent and address technical or compliance issues
*   To contact you with newsletters, marketing or promotional materials and other information that may be of interest to you.

### 3. Disclosure of Data
We protect your case details and legal data with absolute professional confidentiality. We do not sell or lease your personal information. We may disclose your Personal Data only in the good faith belief that such action is necessary to:
*   To comply with a legal obligation or court order
*   To protect and defend the rights or property of Lex Claws
*   To prevent or investigate possible wrongdoing in connection with the Service
*   To protect the personal safety of users of the Service or the public
*   To protect against legal liability

### 4. Security of Data
The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security. Under lawyer-client privilege, your files are stored in access-controlled databases.`;

export const TERMS_OF_SERVICE = `## Terms of Service

**Last Updated: July 18, 2026**

Please read these Terms of Service ("Terms", "Terms of Service") carefully before using the Lex Claws website.

### 1. Conditions of Use
By accessing or using this website, you certify that you have read and reviewed this Agreement and that you agree to comply with its terms. If you do not want to be bound by the terms of this Agreement, you are advised to leave the website accordingly. Lex Claws only grants use and access of this website, its products, and its services to those who have accepted its terms.

### 2. No Lawyer-Client Relationship
The materials on this website are for informational purposes only and do not constitute legal advice. Accessing this website or submitting an enquiry through our forms does not create a lawyer-client relationship between you and Lex Claws. A formal lawyer-client relationship is established only after a written engagement agreement is signed by both parties.

### 3. User Accounts & Forms
As a user of this website, you may be asked to register with us or submit personal legal intakes. You are responsible for ensuring the accuracy of this information. Submitting fraudulent details or misleading documentation is strictly prohibited.

### 4. Intellectual Property
All content on this website (text, graphics, logos, images, code, bare acts summaries) is the property of Lex Claws and is protected by copyright laws. You may not reproduce, redistribute, or reuse our materials without our explicit written permission.

### 5. Limitation of Liability
Lex Claws is not liable for any damages that may occur to you as a result of your misuse of our website or reliance on its informational materials. We do not guarantee the outcome of any legal matter, and case results listed on our portal do not guarantee similar outcomes for other clients.`;

export const REFUND_POLICY = `## Cancellation & Refund Policy

**Last Updated: July 18, 2026**

At Lex Claws, we strive to deliver professional, accurate, and timely legal and regulatory compliance services.

### 1. Consultation Bookings
*   **Cancellations**: You can cancel your virtual consultation booking up to 24 hours before the scheduled slot for a full refund.
*   **Rescheduling**: Rescheduling is permitted up to 4 hours before your consultation slot without any additional charges.
*   **No-Shows**: If you fail to attend your scheduled consultation without prior notice, the consultation fee is non-refundable.

### 2. Professional Services (Filing, Registrations, Drafting)
*   **Filing Fees**: All government fees, stamp duties, and direct filing expenses paid to government portals (IP India, MCA, GST, Income Tax) are strictly non-refundable once paid.
*   **Service Fees**: Once our legal draft, research, or application filing process has initiated, our service fees are non-refundable. If you choose to withdraw your application before filing, we may issue a partial refund of our service fees on a pro-rata basis after deducting expenses incurred for draft preparations.
*   **Rejections**: Government rejections of trademarks, patents, copyrights, or company names are outside our control, and refunds will not be issued on these grounds. However, we offer support in drafting replies to objections as part of our package terms.

### 3. How to Request a Refund
To request a refund, please email us at **contact.lexclaws@gmail.com** with your booking reference, payment invoice, and reason for requesting a refund. Approved refunds will be processed within 5-7 working days to your original payment method.`;
