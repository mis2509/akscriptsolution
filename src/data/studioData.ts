export type ServiceCategory = 'all' | 'operations' | 'dashboards' | 'web-automation';

export interface ServiceItem {
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  deliverables: string;
}

export interface ProjectRule {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PashupatiModule {
  id: string;
  name: string;
  area: string;
  purpose: string;
  highlights: string[];
  imageSrc: string;
  imageAlt: string;
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'Website Development',
    category: 'web-automation',
    categoryLabel: 'Web & Automation',
    summary:
      'Fast, responsive corporate and service websites engineered for clear customer inquiries and long-term maintainability.',
    deliverables: 'Responsive Layout · Inquiry Forms · SEO Ready',
  },
  {
    number: '02',
    title: 'Inventory Management',
    category: 'operations',
    categoryLabel: 'Operations & ERP',
    summary:
      'Real-time stock ledger tracking raw materials, store issues, daily inward/outward movement, and reorder thresholds.',
    deliverables: 'Stock Ledger · Daily In & Out · Low-Stock Alerts',
  },
  {
    number: '03',
    title: 'Form & Data Entry',
    category: 'web-automation',
    categoryLabel: 'Web & Automation',
    summary:
      'Validated multi-step digital forms that eliminate manual spreadsheet errors and route structured records directly to your database.',
    deliverables: 'Field Validation · Role Access · Clean Export',
  },
  {
    number: '04',
    title: 'Invoice & Billing',
    category: 'operations',
    categoryLabel: 'Operations & ERP',
    summary:
      'Automated invoice generation, tax calculation, payment status tracking, and printable GST-ready customer statements.',
    deliverables: 'PDF Invoices · Tax Breakdown · Payment Logs',
  },
  {
    number: '05',
    title: 'Task & Checklist Management',
    category: 'operations',
    categoryLabel: 'Operations & ERP',
    summary:
      'Daily recurring checklists, team task assignments, escalation timestamps, and completion accountability across departments.',
    deliverables: 'Daily Checklists · Ownership · Due Tracking',
  },
  {
    number: '06',
    title: 'Database Management',
    category: 'operations',
    categoryLabel: 'Operations & ERP',
    summary:
      'Structured relational storage, clean schema migrations, backup routines, and fast search across years of operational records.',
    deliverables: 'Structured Schema · Backups · Fast Search',
  },
  {
    number: '07',
    title: 'Business Dashboard Development',
    category: 'dashboards',
    categoryLabel: 'Dashboards & CRM',
    summary:
      'Executive decision panels consolidating daily revenue, dispatch volume, pending collections, and department KPIs in one screen.',
    deliverables: 'Executive KPIs · Monthly Trends · Role Views',
  },
  {
    number: '08',
    title: 'HR & Payroll',
    category: 'operations',
    categoryLabel: 'Operations & ERP',
    summary:
      'Attendance registers, shift logs, leave approvals, salary slip calculations, and monthly payroll summaries for growing teams.',
    deliverables: 'Attendance Logs · Salary Slips · Leave Ledger',
  },
  {
    number: '09',
    title: 'Apps Script Automation',
    category: 'web-automation',
    categoryLabel: 'Web & Automation',
    summary:
      'Custom Google Workspace scripts connecting Sheets, Forms, Gmail, and Drive to automate reports, approvals, and PDF dispatch.',
    deliverables: 'Sheets Sync · Auto Emails · Scheduled Triggers',
  },
  {
    number: '10',
    title: 'FMS',
    category: 'dashboards',
    categoryLabel: 'Dashboards & CRM',
    summary:
      'Flow Management Systems tracking every operational stage from initial order receipt through production, dispatch, and closure.',
    deliverables: 'Stage Tracking · Bottleneck Alerts · TAT Logs',
  },
  {
    number: '11',
    title: 'CRM & Sales',
    category: 'dashboards',
    categoryLabel: 'Dashboards & CRM',
    summary:
      'Lead capture, follow-up reminders, quotation history, and monthly or yearly sales performance tracking for sales teams.',
    deliverables: 'Lead Pipeline · Follow-Ups · Sales Targets',
  },
  {
    number: '12',
    title: 'Project Management Dashboard',
    category: 'dashboards',
    categoryLabel: 'Dashboards & CRM',
    summary:
      'Milestone schedules, deliverable status, team workload visibility, and deadline tracking across active client or internal builds.',
    deliverables: 'Milestone View · Team Load · Delivery Status',
  },
];

export const SERVICE_FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'All Services' },
  { id: 'operations', label: 'Operations & ERP' },
  { id: 'dashboards', label: 'Dashboards & CRM' },
  { id: 'web-automation', label: 'Web & Automation' },
];

export const FIVE_RULES: ProjectRule[] = [
  {
    number: '01',
    title: 'Built In-House',
    description:
      'Every script, dashboard, database, and website is engineered directly by our studio—never subcontracted to unknown freelancers.',
  },
  {
    number: '02',
    title: 'Scope Before Code',
    description:
      'We document every screen, workflow, and output format clearly with you before writing a single line of code.',
  },
  {
    number: '03',
    title: 'You Own the Code',
    description:
      'Full source code, spreadsheets, scripts, and deployment assets remain 100% yours upon final delivery with zero lock-in.',
  },
  {
    number: '04',
    title: 'Clear Communication',
    description:
      'Direct discussions, honest timelines, and plain-language updates without hidden technical jargon or surprise scope shifts.',
  },
  {
    number: '05',
    title: 'Support after Launch',
    description:
      'Every build includes 6 months of post-launch support with bug fixes resolved within 24–48 hours.',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Tell Us What You Need',
    description:
      'Share your current manual workflow, bottleneck, or software goal via call, WhatsApp, or email.',
  },
  {
    number: '02',
    title: 'We Discuss Requirements',
    description:
      'We walk through your data fields, user roles, reports, and daily team habits to map the exact system.',
  },
  {
    number: '03',
    title: 'We Send a Quote & Timeline',
    description:
      'You receive a clear written scope, fixed cost breakdown, and realistic milestone delivery schedule.',
  },
  {
    number: '04',
    title: 'Development Begins',
    description:
      'We build your software in-house using clean schemas, tested automation rules, and structured dashboards.',
  },
  {
    number: '05',
    title: 'You Review, We Refine',
    description:
      'You test the live build with real business scenarios while we polish layouts, formulas, and edge cases.',
  },
  {
    number: '06',
    title: 'We Deliver + 6 Months Free Support',
    description:
      'We hand over the complete working system to your team and stay available for 6 months of dedicated support.',
  },
];

export const PAYMENT_TERMS = [
  { step: '01', label: 'Quote agreed', detail: 'Written scope and fixed pricing confirmed together.' },
  { step: '02', label: '30–50% advance', detail: 'Initiates active design and software development.' },
  { step: '03', label: 'Build & review', detail: 'You inspect working builds and verify every module.' },
  { step: '04', label: 'Balance on completion', detail: 'Final settlement upon full delivery and handover.' },
];

export const ACCEPTED_PAYMENTS = [
  {
    method: 'QR Scan',
    detail: 'Scan the verified UPI QR code below using GPay, PhonePe, Paytm, or any UPI app.',
  },
  {
    method: 'Online UPI',
    detail: 'Pay directly via UPI ID as623540@okicici with instant payment confirmation.',
  },
];

export const UPI_PAYMENT_INFO = {
  upiId: 'as623540@okicici',
  payeeName: 'Arun Kumar',
  qrImageSrc: '/assets/aistudio/image_f2ef8870.png',
  upiLink: 'upi://pay?pa=as623540@okicici&pn=Arun%20Kumar&cu=INR',
};

export const SUPPORT_WORKFLOW = [
  {
    step: '01',
    title: 'Replies within 24 hours',
    detail: 'Every support message receives a direct response within 24 hours, with bug fixes completed in 24–48 hours.',
  },
  {
    step: '02',
    title: 'One private thread',
    detail: 'All questions, updates, and change history stay organized in one dedicated private thread for your team.',
  },
  {
    step: '03',
    title: 'Send screenshots',
    detail: 'Simply drop a screenshot of any screen or entry issue—no complex ticket portals required.',
  },
];

export const PASHUPATI_MODULES: PashupatiModule[] = [
  {
    id: 'sales-dashboard',
    name: 'Sales Dashboard',
    area: 'Commercial & Dispatch',
    purpose: 'Live order booking, dispatch tracking, and customer-wise sales visibility across daily operations.',
    highlights: ['Daily order vs dispatch tracking', 'Customer-wise revenue breakdown', 'Pending order aging overview'],
    imageSrc: '/src/assets/images/pashupati_sales_dashboard_1796103144380.jpg',
    imageAlt: 'Sales Dashboard interface displaying order booking and revenue metrics for Pashupati Metallics',
  },
  {
    id: 'store-inventory',
    name: 'Store Inventory Management System',
    area: 'Warehouse & Store',
    purpose: 'Structured stock control for consumables, spares, and raw material balances across store locations.',
    highlights: ['Opening, receipt, issue & closing balance', 'Department-wise material issue logs', 'Minimum stock threshold visibility'],
    imageSrc: '/src/assets/images/client_pashupati_metallics_1796101788986.jpg',
    imageAlt: 'Industrial steel coil and bar warehouse managed with Store Inventory Management System',
  },
  {
    id: 'crm-system',
    name: 'CRM System',
    area: 'Sales Pipeline',
    purpose: 'Centralized buyer follow-ups, enquiry tracking, and account communication logs for the sales desk.',
    highlights: ['Enquiry-to-order conversion tracking', 'Scheduled follow-up reminders', 'Account interaction history'],
    imageSrc: '/src/assets/images/pashupati_crm_system_1796103144883.jpg',
    imageAlt: 'Sales manager reviewing CRM System pipeline and client follow-up tracker',
  },
  {
    id: 'daily-in-out',
    name: 'Daily In & Out',
    area: 'Plant Operations',
    purpose: 'Day-to-day material and vehicle inward/outward movement register replacing paper logbooks.',
    highlights: ['Timestamped inward & outward entries', 'Vendor and transporter reference', 'Shift-wise daily summary'],
    imageSrc: '/src/assets/images/pashupati_daily_inout_1796103146389.jpg',
    imageAlt: 'Logistics supervisor logging Daily In and Out material dispatches at plant loading bay',
  },
  {
    id: 'md-gm-dashboard',
    name: 'MD & GM Dashboard',
    area: 'Executive Leadership',
    purpose: 'Consolidated management view giving Managing Director and General Manager immediate plant and sales clarity.',
    highlights: ['Cross-department operational pulse', 'Sales, inventory & dispatch summaries', 'Exception and pending approval alerts'],
    imageSrc: '/src/assets/images/pashupati_md_gm_dashboard_1796103146363.jpg',
    imageAlt: 'Executive MD and GM Dashboard displaying consolidated operational KPIs on ultrawide monitor',
  },
  {
    id: 'gate-pass-dashboard',
    name: 'Gate Pass Dashboard',
    area: 'Security & Gate Control',
    purpose: 'Returnable and non-returnable gate pass issuance, security verification, and overdue return tracking.',
    highlights: ['Returnable vs non-returnable pass log', 'Gate exit verification trail', 'Pending material return alerts'],
    imageSrc: '/src/assets/images/pashupati_gate_pass_1796103147145.jpg',
    imageAlt: 'Factory security checkpoint running Gate Pass Dashboard verification for outbound vehicles',
  },
  {
    id: 'invoice-billing',
    name: 'Invoice & Billing',
    area: 'Accounts & Finance',
    purpose: 'Structured billing preparation, tax breakdowns, and payment reconciliation aligned with plant dispatches.',
    highlights: ['Itemized billing calculations', 'Customer ledger & due tracking', 'Clean printable invoice outputs'],
    imageSrc: '/src/assets/images/automation_architecture_1796101790289.jpg',
    imageAlt: 'Invoice and Billing workflow tracking itemized billing and ledger statuses on laptop',
  },
  {
    id: 'sales-monthly-yearly',
    name: 'Sales Monthly & Yearly Dashboard',
    area: 'Financial Reporting',
    purpose: 'Multi-month and fiscal-year trend analysis comparing targets, seasonality, and top-performing accounts.',
    highlights: ['Month-on-month growth comparisons', 'Annual cumulative volume & revenue', 'Product and client mix analytics'],
    imageSrc: '/src/assets/images/pashupati_sales_annual_1796103149062.jpg',
    imageAlt: 'Sales Monthly and Yearly Dashboard showing multi-year financial trend charts',
  },
];

export const CONTACT_INFO = {
  phoneDisplay: '9445060671',
  phoneHref: 'tel:+919445060671',
  whatsappHref: 'https://wa.me/919445060671',
  email: 'Aktechvlog2509@gmail.com',
  emailHref: 'mailto:Aktechvlog2509@gmail.com',
  youtubeHandle: '@AKTechVlogs-w5p',
  youtubeHref: 'https://www.youtube.com/@AKTechVlogs-w5p',
  instagramHandle: '@Aktechvlog2509',
  instagramHref: 'https://www.instagram.com/Aktechvlog2509',
};
