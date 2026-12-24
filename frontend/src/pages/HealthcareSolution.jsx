import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Activity,
  Ambulance,
  ArrowRight,
  BedDouble,
  Building2,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileCheck2,
  FlaskConical,
  HeartPulse,
  Layers,
  Pill,
  Quote,
  ReceiptIndianRupee,
  ShieldCheck,
  ShieldPlus,
  Stethoscope,
  Users,
} from 'lucide-react';
import SEO from '../components/SEO';

const MODULE_CATEGORIES = [
  { id: 'all', label: 'All Modules (10)' },
  { id: 'clinical', label: 'Clinical & Inpatient' },
  { id: 'ot-lab', label: 'OT & Diagnostics' },
  { id: 'revenue', label: 'Billing & Insurance' },
  { id: 'ops', label: 'Pharmacy, Statutory & HR' },
];

const HEALTHCARE_MODULES = [
  {
    id: 'opd-ehr',
    category: 'clinical',
    icon: HeartPulse,
    title: 'OPD, Consultations & Patient EHR',
    subtitle: 'Complete outpatient lifecycle from registration to longitudinal medical records.',
    marleyFeatures: [
      'Patient Registry with UHID, demographics, relations & longitudinal Patient History',
      'Practitioner Schedules, Availability, Appointment Booking & Fee Validity rules',
      'Patient Encounters, Vital Signs, Clinical Notes, Symptoms & Diagnoses',
      'Allergies, Medication Interactions, Class Interactions & Alert Logging',
      'Treatment Plan Templates & Patient Treatment Counselling workflows',
    ],
    fourCsFeatures: [
      'SPO2 (%) vital sign tracking and automated DOB / age calculation',
      'Indian geographic hierarchy (District, Taluk, Village) on Patient & Address records',
      'Standardized Dosage Time, OPD / IPD / Cross Consultation appointment types',
      'Patient Feedback Forms, Patient SMS Settings & MedASR voice dictation setup',
    ],
  },
  {
    id: 'ipd-nursing',
    category: 'clinical',
    icon: BedDouble,
    title: 'Inpatient Care (IPD), Nursing & Ward ADT',
    subtitle: 'Real-time bed management, inpatient medication administration, and nursing workflows.',
    marleyFeatures: [
      'Inpatient Records managing Admission, Bed Transfers & Discharge scheduling',
      'Healthcare Service Units, Ward Hierarchies & Service Unit Types',
      'Inpatient Medication Orders, Medication Entries & Administration tracking',
      'Nursing Care Plans, Nursing Tasks, Checklists, Intake/Output & Shift Handovers',
      'Structured Discharge Summaries linked to encounters, procedures & medications',
    ],
    fourCsFeatures: [
      'Real-Time Bed Occupancy Status board (Occupied, Vacant, Cleaning & Occupancy %)',
      'Custom IP Services billing (ICU monitoring, ventilator support, RMO rounds, nursing)',
      'Reusable Discharge Summary Templates with structured Discharge Medications',
      'Automatic Patient deceased-status synchronization on death discharge submission',
    ],
  },
  {
    id: 'inpatient-billing',
    category: 'revenue',
    icon: ReceiptIndianRupee,
    title: 'Inpatient Billing Console & Revenue Cycle',
    subtitle: 'Zero-leakage hospital billing with live accrual visibility and cashier controls.',
    marleyFeatures: [
      'Automated healthcare service invoicing linked directly to ERPNext Sales Invoices',
      'Healthcare Payment Records, Practitioner billing & service-unit rent generation',
      'Real-time posting to ERPNext General Ledger, Cost Centers & Accounts Receivable',
    ],
    fourCsFeatures: [
      'Dual-persona Inpatient Billing Console (Management KPIs + Billing Manager Drill-Down)',
      '10-stream live unbilled accrual engine with unallocated advances & net exposure alerts',
      'Chronological Daily Billing Audit Matrix & Item-Group Wise Charges accordion',
      'Hospital Health Cards with automated item-level discounts & scheduled expiry tracking',
      'Tentative Inpatient Bill, Consolidated Sales Invoice & User Payment Collection (with denomination breakdown)',
      'Referral & Referral Category tracking plus Practitioner Consultation Charge slabs',
    ],
  },
  {
    id: 'ot-management',
    category: 'ot-lab',
    icon: Stethoscope,
    title: 'Operating Theatre (OT) & Surgical Suite',
    subtitle: 'Precision surgical milestone tracking, OT ADT sync, specimens, and consumables.',
    marleyFeatures: [
      'Clinical Procedure Templates, Procedure Prescriptions & Clinical Procedures',
      'Pre-operative Procedure Safety Questions & standard consumable stock issue',
      'Integrated procedure billing into Patient Invoices & Clinical History',
    ],
    fourCsFeatures: [
      'Operation Theater Management 24-hour suite schedule & OT occupancy tracking',
      '5-stage surgical milestones (Wheel-in, Anesthesia, Incision, Closure, Wheel-out) with auto duration metrics',
      'Automatic OT room ADT transfer & separate hourly/daily OT facility billing',
      'On-Table Additional Surgeries & Extended Surgical Team recording on submitted procedures',
      'Intra-Operative Specimen barcoding routed directly to Pathology Observation orders',
      'Dual consumables strategy: Internal Stock Issue or Attender Replacement reconciliation',
    ],
  },
  {
    id: 'diagnostics-lab',
    category: 'ot-lab',
    icon: FlaskConical,
    title: 'Diagnostics, Laboratory & Outsourced TAT',
    subtitle: 'In-house pathology, radiology, multi-supplier outsourcing, and automated payables.',
    marleyFeatures: [
      'Observations, Observation Templates, Reference Ranges & Grouped Lab Panels',
      'Sample Collection, Specimen tracking, Diagnostic Reports & Approval workflows',
      'Normal, Descriptive, Organism & Antibiotic Sensitivity lab test templates',
      'Service Requests & clinical codification (SNOMED, LOINC, ICD Code Systems)',
    ],
    fourCsFeatures: [
      'Multi-Supplier Outsourced Observations matrix (supplier rates, TAT & preferred lab)',
      'Interactive Sample Collection dispatch modal with grouped panel collection guards',
      'Automated Supplier Purchase Invoice creation upon Diagnostic Report approval',
      'Observation Turnaround Time (TAT), Outsourced Analytics, Observation Analytics & Investigation Chart reports',
      'Diagnostic Macros, Descriptive Result Templates & Merged Lab Test print format',
    ],
  },
  {
    id: 'emergency-rehab',
    category: 'clinical',
    icon: Ambulance,
    title: 'Emergency Care, Triage & Rehabilitation',
    subtitle: 'Rapid casualty intake, acuity triage, assessments, and structured therapy programs.',
    marleyFeatures: [
      'Emergency Records & Emergency Occupancy management for casualty bays',
      'Configurable Triage Levels for acuity-based prioritization',
      'Patient Assessment Templates, Assessment Parameters & Patient Assessment Sheets',
      'Therapy Types, Therapy Plan Templates, Therapy Plans & Therapy Sessions',
      'Exercise Libraries, Difficulty Levels & guided patient rehabilitation tracking',
    ],
    fourCsFeatures: [
      'Casualty & Emergency bays unified inside the live Bed Occupancy Status board',
      'Direct seamless transition from Emergency intake to Inpatient admission & billing',
    ],
  },
  {
    id: 'insurance-abdm',
    category: 'revenue',
    icon: ShieldPlus,
    title: 'Health Insurance, TPA & ABDM Readiness',
    subtitle: 'Payer eligibility, claim lifecycles, TPA coordination, and India digital health.',
    marleyFeatures: [
      'Insurance Payors, Payor Contracts & Payor Eligibility Plans',
      'Patient Insurance Policies, Coverage verification & Item Insurance Eligibility',
      'Insurance Claims & Insurance Claim Coverage tracking against billed services',
      'ABDM Settings & ABDM Requests for Ayushman Bharat Digital Mission integration',
    ],
    fourCsFeatures: [
      'Dedicated Health Insurance & Insurance TPA masters linked to patient admissions',
      'TPA/payer-aware price lists and inpatient billing reconciliation in the Billing Console',
    ],
  },
  {
    id: 'statutory-mlc',
    category: 'ops',
    icon: FileCheck2,
    title: 'Statutory & Medico-Legal Documentation',
    subtitle: 'Hospital compliance forms built natively into the patient record lifecycle.',
    marleyFeatures: [
      'Complete audit trail, version history & role-based document permissions via Frappe',
    ],
    fourCsFeatures: [
      'Birth Certificate workflow with standardized printable hospital format',
      'Death Certificate workflow linked to Discharge Summary & patient deceased status',
      'MLC Form (Medico-Legal Case) recording for emergency & police-intimation cases',
      'DAMA Form (Discharge Against Medical Advice) documentation & sign-off tracking',
    ],
  },
  {
    id: 'pharmacy-supply',
    category: 'ops',
    icon: Pill,
    title: 'Pharmacy, Inventory & Hospital Supply Chain',
    subtitle: 'End-to-end drug dispensing, batch/expiry control, purchasing, and ward indents.',
    marleyFeatures: [
      'Medications, Medication Classes, Ingredients, Dosage Forms & Linked ERPNext Items',
      'Multi-store medical inventory, Batch & Expiry tracking, Reorder levels & Purchasing',
      'Dedicated Pharmacy POS counter integration with live stock ledger deduction',
    ],
    fourCsFeatures: [
      'Automated Free-Quantity Stock Entry generation on Purchase Invoices & Receipts',
      'Medication GST HSN, Tax Rate, UOM, Batch & Expiry synchronization with Items',
      'Auto Set Batch Price & Batch Validation server controls to prevent billing errors',
      'Hospital Indents for structured ward, OT, and laboratory consumable requisitions',
    ],
  },
  {
    id: 'hr-erp',
    category: 'ops',
    icon: Users,
    title: '24/7 Hospital HR, Shift Attendance & Core ERP',
    subtitle: 'Clinical shift automation combined with complete ERPNext finance and operations.',
    marleyFeatures: [
      'Full ERPNext Accounting (Multi-Company GL, P&L, Balance Sheet, Cost Centers)',
      'Frappe India Compliance for GST, e-Invoicing, e-Way Bills & statutory returns',
      'Frappe HRMS for Employee Lifecycle, Payroll, Leave, Expenses & Recruitment',
      'ERPNext Asset Management & Preventive Maintenance for biomedical equipment',
    ],
    fourCsFeatures: [
      'Dynamic Hospital Shift Resolver automatically matching 24/7 rotating clinical check-ins',
      'Shift Type Department mapping for nursing, lab, pharmacy & doctor rosters',
      'Monthly Attendance Sheet 4CS tailored for multi-shift hospital payroll accuracy',
    ],
  },
];

const STACK_LAYERS = [
  {
    badge: 'Layer 3 — Custom Hospital Extensions',
    name: '4CS Healthcare (healthcare_4cs)',
    accent: true,
    items: [
      'Inpatient Billing Console & Daily Audit',
      'Live Bed Occupancy & OT Milestones',
      'Outsourced Lab TAT & Auto-Payables',
      'Statutory Forms (Birth, Death, MLC, DAMA)',
      'Health Cards, Free-Qty Pharmacy & 24/7 Shifts',
    ],
  },
  {
    badge: 'Layer 2 — Clinical EHR Foundation',
    name: 'Marley Healthcare (Frappe Health)',
    accent: false,
    items: [
      'OPD, IPD, Emergency & Triage Workflows',
      'Nursing Care Plans, Vitals & Clinical Notes',
      'Lab, Observations, Therapy & Rehabilitation',
      'Insurance Claims, Payors & ABDM Support',
    ],
  },
  {
    badge: 'Layer 1 — Enterprise ERP Core',
    name: 'ERPNext, HRMS & India Compliance (v16)',
    accent: false,
    items: [
      'Multi-Company Accounting & GST Compliance',
      'Pharmacy Inventory, Batches & Purchasing',
      'HR, Payroll, Assets & Role-Based Security',
    ],
  },
];

export default function HealthcareSolution() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cmsData, setCmsData] = useState(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  useEffect(() => {
    fetch('/api/sectors/slug/healthcare')
      .then((res) => (res.ok ? res.json() : null))
      .then((payload) => {
        if (payload && payload.sector) {
          setCmsData(payload);
        }
      })
      .catch(() => {
        // Gracefully render product catalog when CMS API is unavailable
      });
  }, []);

  const visibleModules =
    selectedCategory === 'all'
      ? HEALTHCARE_MODULES
      : HEALTHCARE_MODULES.filter((mod) => mod.category === selectedCategory);

  const formatDate = (dateString) => {
    if (!dateString) return '';
    return new Date(dateString).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const healthcareSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: '4CS Healthcare',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description:
      'Complete Hospital, Clinic, Diagnostics & Pharmacy ERP combining Marley Healthcare, ERPNext v16, and 4CS Healthcare custom hospital modules.',
    url: 'https://4csolutions.in/solutions/healthcare',
    publisher: {
      '@type': 'Organization',
      name: '4C Solutions',
      url: 'https://4csolutions.in',
    },
  };

  const testimonials = cmsData?.testimonials || [];
  const logos = cmsData?.logos || [];
  const blogs = cmsData?.blogs || [];

  return (
    <div className="healthcare-solution-page">
      <SEO
        title="4CS Healthcare — Hospital & Clinic ERP Built on ERPNext & Marley"
        description="Complete open-source Hospital Management & ERP combining Marley Healthcare and 4CS Healthcare extensions: OPD/IPD EHR, Inpatient Billing Console, Live Bed Occupancy, OT Management, Outsourced Lab TAT, Pharmacy, Statutory Forms & 24/7 Clinical Shifts."
        keywords="4CS Healthcare, Marley Healthcare, ERPNext Healthcare, hospital management system India, inpatient billing console, OT management, open source HMS, Frappe healthcare"
        canonicalUrl="https://4csolutions.in/solutions/healthcare"
        schema={healthcareSchema}
      />

      {/* 1. HERO + 3-LAYER ARCHITECTURE STACK */}
      <section
        className="section"
        style={{
          padding: '120px 0 80px 0',
          background: 'linear-gradient(180deg, var(--bg-card) 0%, var(--bg-app) 100%)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container">
          <div className="hc-hero-grid">
            <div className="text-left flex flex-column gap-4">
              <div className="flex align-center gap-2 wrap">
                <span className="hc-pill">
                  <HeartPulse size={14} /> Powered by ERPNext &amp; Marley Healthcare
                </span>
                <span className="hc-pill-subtle">Frappe v16 Ready</span>
              </div>

              <h1 className="hc-h1">
                4CS Healthcare
                <span className="hc-h1-sub">
                  Complete Hospital, Clinical &amp; ERP Operations — Without License Lock-In.
                </span>
              </h1>

              <p className="hc-lead">
                We combine the clinical foundation of open-source <strong>Marley Healthcare</strong>{' '}
                and <strong>ERPNext</strong> with battle-tested <strong>4CS Healthcare</strong>{' '}
                hospital extensions — giving multi-specialty hospitals and diagnostic centers one
                unified platform from OPD reception to OT, labs, pharmacy, and audited financials.
              </p>

              <div className="flex align-center gap-3 wrap mt-1">
                <Link to="/contact" className="btn btn-primary" style={{ padding: '13px 28px' }}>
                  Book a Live Demo <ArrowRight size={16} />
                </Link>
                <a href="#modules" className="btn btn-secondary" style={{ padding: '13px 24px' }}>
                  Explore All 10 Modules
                </a>
              </div>

              <div className="hc-trust-row">
                <div className="hc-trust-item">
                  <ShieldCheck size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <span>Zero per-user license fees</span>
                </div>
                <div className="hc-trust-item">
                  <Clock size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <span>Real-time accruals &amp; TAT</span>
                </div>
                <div className="hc-trust-item">
                  <Building2 size={16} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                  <span>On-premise or private cloud</span>
                </div>
              </div>
            </div>

            {/* 3-Layer Stack Diagram */}
            <div className="hc-stack-panel">
              <div className="hc-stack-header">
                <Layers size={18} style={{ color: 'var(--primary)' }} />
                <span>Unified 3-Layer Architecture</span>
              </div>
              <div className="hc-stack-layers">
                {STACK_LAYERS.map((layer) => (
                  <div
                    key={layer.name}
                    className={`hc-stack-card ${layer.accent ? 'is-accent' : ''}`}
                  >
                    <span className="hc-stack-badge">{layer.badge}</span>
                    <h3 className="hc-stack-title">{layer.name}</h3>
                    <div className="hc-stack-tags">
                      {layer.items.map((item) => (
                        <span key={item} className="hc-stack-tag">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPLETE MODULES & FEATURES MATRIX (MARLEY + 4CS HEALTHCARE) */}
      <section id="modules" className="section" style={{ padding: '88px 0' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '760px', margin: '0 auto 36px auto' }}>
            <span className="hc-pill" style={{ marginBottom: '14px' }}>
              Complete Module Directory
            </span>
            <h2 className="hc-h2">Marley Healthcare Core + 4CS Healthcare Extensions</h2>
            <p className="hc-section-sub">
              Every module below shows what comes out of the box with Marley Healthcare &amp;
              ERPNext alongside the production hospital workflows added by 4CS Healthcare.
            </p>
          </div>

          {/* Category Filter Tabs */}
          <div className="hc-tabs" role="tablist" aria-label="Filter Healthcare Modules">
            {MODULE_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`hc-tab-btn ${isActive ? 'is-active' : ''}`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Module Cards Grid */}
          <div className="hc-modules-grid">
            {visibleModules.map((mod) => {
              const Icon = mod.icon;
              return (
                <article key={mod.id} className="hc-module-card">
                  <div className="hc-module-head">
                    <div className="hc-module-icon">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="hc-module-title">{mod.title}</h3>
                      <p className="hc-module-sub">{mod.subtitle}</p>
                    </div>
                  </div>

                  <div className="hc-feature-columns">
                    <div className="hc-feature-group">
                      <span className="hc-group-label is-marley">Marley &amp; ERPNext Core</span>
                      <ul className="hc-feature-list">
                        {mod.marleyFeatures.map((feat, idx) => (
                          <li key={idx} className="hc-feature-item">
                            <CheckCircle2
                              size={15}
                              style={{ color: 'var(--text-muted)', flexShrink: 0, marginTop: '4px' }}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="hc-feature-group is-fourcs-box">
                      <span className="hc-group-label is-fourcs">4CS Healthcare Additions</span>
                      <ul className="hc-feature-list">
                        {mod.fourCsFeatures.map((feat, idx) => (
                          <li key={idx} className="hc-feature-item">
                            <CheckCircle2
                              size={15}
                              style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '4px' }}
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. ENTERPRISE IMPACT METRICS */}
      <section
        className="section"
        style={{
          padding: '64px 0',
          backgroundColor: 'var(--bg-card)',
          borderTop: '1px solid var(--border)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container">
          <div className="grid grid-4 text-center gap-4">
            <div className="hc-metric-box">
              <div className="hc-metric-val">Zero</div>
              <div className="hc-metric-label">Per-User License Fees</div>
            </div>
            <div className="hc-metric-box">
              <div className="hc-metric-val">10 Modules</div>
              <div className="hc-metric-label">Clinical, OT, Lab, Pharmacy &amp; ERP</div>
            </div>
            <div className="hc-metric-box">
              <div className="hc-metric-val">100%</div>
              <div className="hc-metric-label">Data Ownership &amp; Sovereignty</div>
            </div>
            <div className="hc-metric-box">
              <div className="hc-metric-val">1 Database</div>
              <div className="hc-metric-label">Unified EHR, Billing, HR &amp; Accounts</div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. OPTIONAL CMS TESTIMONIALS */}
      {testimonials.length > 0 && (
        <section className="section" style={{ padding: '80px 0' }}>
          <div className="container text-center">
            <span className="hc-pill" style={{ marginBottom: '14px' }}>
              Client Trust
            </span>
            <h2 className="hc-h2" style={{ marginBottom: '36px' }}>
              What Healthcare Leaders Say
            </h2>

            <div
              className="relative"
              style={{
                maxWidth: '720px',
                margin: '0 auto',
                padding: '44px 32px',
                borderRadius: 'var(--radius-lg)',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border)',
              }}
            >
              <Quote
                size={44}
                style={{
                  color: 'var(--primary)',
                  opacity: 0.2,
                  position: 'absolute',
                  top: '20px',
                  left: '24px',
                }}
              />
              <p
                style={{
                  fontSize: '18px',
                  lineHeight: 1.7,
                  color: 'var(--text-main)',
                  fontStyle: 'italic',
                  marginBottom: '20px',
                  position: 'relative',
                  zIndex: 1,
                }}
              >
                &ldquo;{testimonials[activeTestimonial]?.feedback}&rdquo;
              </p>
              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '16px' }}>
                <h4 style={{ margin: 0, fontSize: '16px', color: 'var(--text-main)' }}>
                  {testimonials[activeTestimonial]?.clientName}
                </h4>
                <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
                  {testimonials[activeTestimonial]?.clientPosition},{' '}
                  {testimonials[activeTestimonial]?.companyName}
                </p>
              </div>
              {testimonials.length > 1 && (
                <div className="flex justify-center gap-2 mt-3">
                  {testimonials.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveTestimonial(i)}
                      aria-label={`View testimonial ${i + 1}`}
                      style={{
                        width: '10px',
                        height: '10px',
                        borderRadius: '50%',
                        border: 'none',
                        backgroundColor:
                          activeTestimonial === i ? 'var(--primary)' : 'var(--border)',
                        cursor: 'pointer',
                        padding: 0,
                      }}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 5. OPTIONAL CMS LOGOS */}
      {logos.length > 0 && (
        <section
          className="section"
          style={{ padding: '40px 0', borderTop: '1px solid var(--border)' }}
        >
          <div className="container text-center">
            <p
              style={{
                fontSize: '13px',
                textTransform: 'uppercase',
                letterSpacing: '0.08em',
                color: 'var(--text-muted)',
                marginBottom: '24px',
              }}
            >
              Trusted by Healthcare Organizations
            </p>
            <div className="flex justify-center align-center wrap gap-6">
              {logos.map((l) => (
                <div key={l._id} style={{ opacity: 0.8, padding: '12px' }}>
                  {l.logoData ? (
                    <img
                      src={`data:${l.logoMimeType || 'image/png'};base64,${l.logoData}`}
                      alt={l.clientName}
                      style={{
                        maxHeight: '36px',
                        maxWidth: '140px',
                        objectFit: 'contain',
                        filter: 'grayscale(100%) brightness(0.9)',
                      }}
                    />
                  ) : (
                    <span style={{ fontWeight: 700, fontSize: '16px', color: 'var(--text-muted)' }}>
                      {l.clientName}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. OPTIONAL CMS CASE STUDIES */}
      {blogs.length > 0 && (
        <section
          className="section"
          style={{
            padding: '80px 0',
            backgroundColor: 'var(--bg-card)',
            borderTop: '1px solid var(--border)',
          }}
        >
          <div className="container">
            <div className="flex justify-between align-center wrap gap-3 mb-4">
              <div className="text-left">
                <span className="hc-pill" style={{ marginBottom: '8px' }}>
                  Case Studies
                </span>
                <h2 className="hc-h2" style={{ margin: 0 }}>
                  Healthcare Implementation Stories
                </h2>
              </div>
              <Link to="/case-studies" className="btn btn-secondary">
                View All <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-3 gap-4">
              {blogs.map((b) => (
                <div
                  key={b._id}
                  className="flex flex-column justify-between text-left"
                  style={{
                    padding: '24px',
                    borderRadius: 'var(--radius-md)',
                    backgroundColor: 'var(--bg-app)',
                    border: '1px solid var(--border)',
                  }}
                >
                  <div>
                    <span
                      style={{
                        fontSize: '12px',
                        color: 'var(--text-muted)',
                        display: 'block',
                        marginBottom: '8px',
                      }}
                    >
                      {formatDate(b.datePublished)}
                    </span>
                    <h3 style={{ fontSize: '18px', color: 'var(--text-main)', marginBottom: '8px' }}>
                      {b.title}
                    </h3>
                    <p style={{ color: 'var(--text-muted)', fontSize: '14px', marginBottom: '16px' }}>
                      {b.summary}
                    </p>
                  </div>
                  <Link
                    to={`/case-studies/${b.slug}`}
                    className="flex align-center gap-1"
                    style={{ color: 'var(--primary)', fontWeight: 600, fontSize: '14px' }}
                  >
                    Read Case Study <ChevronRight size={14} />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. BOTTOM CTA */}
      <section className="section" style={{ padding: '80px 0' }}>
        <div className="container">
          <div className="hc-cta-box">
            <span className="hc-pill" style={{ marginBottom: '14px' }}>
              <Activity size={14} /> Ready to Modernize Your Hospital?
            </span>
            <h2 className="hc-h2" style={{ marginBottom: '12px' }}>
              Schedule a Live 4CS Healthcare Walkthrough
            </h2>
            <p className="hc-section-sub" style={{ maxWidth: '600px', marginBottom: '28px' }}>
              See how Marley Healthcare, ERPNext, and 4CS Healthcare work together for your OPD,
              IPD, OT, Laboratory, Pharmacy, and Accounting teams.
            </p>
            <div className="flex justify-center gap-3 wrap">
              <Link to="/contact" className="btn btn-primary" style={{ padding: '14px 32px' }}>
                Schedule Free Demo <ArrowRight size={16} />
              </Link>
              <Link to="/whyerpnext" className="btn btn-secondary" style={{ padding: '14px 24px' }}>
                Why ERPNext?
              </Link>
            </div>
          </div>
        </div>
      </section>

      <style>{`
        .hc-hero-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 48px;
          align-items: center;
        }
        .hc-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          font-size: 13px;
          font-weight: 600;
          padding: 6px 14px;
          border-radius: 999px;
          background-color: var(--primary-glow);
          color: var(--primary);
        }
        .hc-pill-subtle {
          display: inline-flex;
          align-items: center;
          font-size: 12px;
          font-weight: 600;
          padding: 5px 12px;
          border-radius: 999px;
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          color: var(--text-muted);
        }
        .hc-h1 {
          font-size: 46px;
          line-height: 1.12;
          font-weight: 800;
          color: var(--text-main);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .hc-h1-sub {
          font-size: 24px;
          font-weight: 600;
          color: var(--text-muted);
          line-height: 1.3;
        }
        .hc-h2 {
          font-size: 34px;
          line-height: 1.2;
          font-weight: 800;
          color: var(--text-main);
          margin-bottom: 12px;
        }
        .hc-lead {
          font-size: 16px;
          line-height: 1.7;
          color: var(--text-muted);
          max-width: 560px;
        }
        .hc-section-sub {
          font-size: 16px;
          line-height: 1.65;
          color: var(--text-muted);
          margin: 0 auto;
        }
        .hc-trust-row {
          display: flex;
          flex-wrap: wrap;
          gap: 18px;
          padding-top: 14px;
          border-top: 1px solid var(--border);
        }
        .hc-trust-item {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-main);
        }
        .hc-stack-panel {
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 24px;
          box-shadow: var(--shadow-md);
          display: flex;
          flex-direction: column;
          gap: 16px;
          text-align: left;
        }
        .hc-stack-header {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 700;
          color: var(--text-main);
          padding-bottom: 12px;
          border-bottom: 1px solid var(--border);
        }
        .hc-stack-layers {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .hc-stack-card {
          padding: 16px;
          border-radius: var(--radius-md);
          background-color: var(--bg-app);
          border: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .hc-stack-card.is-accent {
          border-color: var(--primary);
          background: linear-gradient(135deg, var(--primary-glow) 0%, var(--bg-app) 100%);
        }
        .hc-stack-badge {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--primary);
        }
        .hc-stack-title {
          font-size: 16px;
          font-weight: 700;
          color: var(--text-main);
          margin: 0;
        }
        .hc-stack-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
        }
        .hc-stack-tag {
          font-size: 12px;
          padding: 4px 10px;
          border-radius: 6px;
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          color: var(--text-muted);
          font-weight: 500;
        }
        .hc-tabs {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 10px;
          margin-bottom: 36px;
        }
        .hc-tab-btn {
          padding: 10px 18px;
          border-radius: 999px;
          border: 1px solid var(--border);
          background-color: var(--bg-card);
          color: var(--text-muted);
          font-size: 14px;
          font-weight: 600;
          cursor: pointer;
          transition: all var(--transition-fast);
        }
        .hc-tab-btn:hover {
          border-color: var(--primary);
          color: var(--text-main);
        }
        .hc-tab-btn.is-active {
          background-color: var(--primary);
          border-color: var(--primary);
          color: #ffffff;
        }
        .hc-modules-grid {
          display: flex;
          flex-direction: column;
          gap: 24px;
        }
        .hc-module-card {
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: var(--radius-lg);
          padding: 28px;
          text-align: left;
          display: flex;
          flex-direction: column;
          gap: 22px;
          box-shadow: var(--shadow-sm);
        }
        .hc-module-head {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding-bottom: 18px;
          border-bottom: 1px solid var(--border);
        }
        .hc-module-icon {
          width: 46px;
          height: 46px;
          border-radius: 12px;
          background-color: var(--primary-glow);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .hc-module-title {
          font-size: 21px;
          font-weight: 700;
          color: var(--text-main);
          margin: 0 0 4px 0;
        }
        .hc-module-sub {
          font-size: 14px;
          color: var(--text-muted);
          margin: 0;
        }
        .hc-feature-columns {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
        }
        .hc-feature-group {
          padding: 18px 20px;
          border-radius: var(--radius-md);
          background-color: var(--bg-app);
          border: 1px solid var(--border);
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        .hc-feature-group.is-fourcs-box {
          border-color: hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.35);
          background-color: hsla(var(--primary-h), var(--primary-s), var(--primary-l), 0.04);
        }
        .hc-group-label {
          display: inline-block;
          width: fit-content;
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          padding: 4px 10px;
          border-radius: 6px;
        }
        .hc-group-label.is-marley {
          background-color: var(--bg-card);
          border: 1px solid var(--border);
          color: var(--text-muted);
        }
        .hc-group-label.is-fourcs {
          background-color: var(--primary-glow);
          color: var(--primary);
        }
        .hc-feature-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 10px;
        }
        .hc-feature-item {
          display: flex;
          align-items: flex-start;
          gap: 10px;
          font-size: 14px;
          line-height: 1.55;
          color: var(--text-main);
        }
        .hc-metric-box {
          padding: 20px 16px;
        }
        .hc-metric-val {
          font-family: var(--font-family-title);
          font-size: 36px;
          font-weight: 800;
          color: var(--primary);
          line-height: 1.1;
        }
        .hc-metric-label {
          font-size: 14px;
          color: var(--text-muted);
          margin-top: 6px;
        }
        .hc-cta-box {
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 56px 28px;
          border-radius: var(--radius-lg);
          background-color: var(--bg-card);
          border: 1px solid var(--border);
        }
        @media (max-width: 1024px) {
          .hc-hero-grid {
            grid-template-columns: 1fr;
            gap: 32px;
          }
          .hc-feature-columns {
            grid-template-columns: 1fr;
          }
        }
        @media (max-width: 768px) {
          .hc-h1 {
            font-size: 34px;
          }
          .hc-h1-sub {
            font-size: 19px;
          }
          .hc-h2 {
            font-size: 28px;
          }
          .hc-module-card {
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
}
