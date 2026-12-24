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
    features: [
      'Patient Registry with UHID, demographics, relations & longitudinal Patient History',
      'Indian geographic hierarchy (District, Taluk, Village) on Patient & Address records',
      'Practitioner Schedules, Availability, Appointment Booking & Fee Validity rules',
      'Standardized OPD, IPD & Cross Consultation appointment types and Dosage Time masters',
      'Patient Encounters, Vital Signs (including SPO2 %), automated DOB/age calculation, Clinical Notes, Symptoms & Diagnoses',
      'Allergies, Medication Interactions, Class Interactions & Alert Logging',
      'Treatment Plan Templates & Patient Treatment Counselling workflows',
      'Patient Feedback Forms, Patient SMS Settings & MedASR voice dictation setup',
    ],
  },
  {
    id: 'ipd-nursing',
    category: 'clinical',
    icon: BedDouble,
    title: 'Inpatient Care (IPD), Nursing & Ward ADT',
    subtitle: 'Real-time bed management, inpatient medication administration, and nursing workflows.',
    features: [
      'Inpatient Records managing Admission, Bed Transfers & Discharge scheduling',
      'Real-Time Bed Occupancy Status board (Occupied, Vacant, Cleaning & Occupancy %)',
      'Healthcare Service Units, Ward Hierarchies & Service Unit Types',
      'Inpatient Medication Orders, Medication Entries & Administration tracking',
      'Nursing Care Plans, Nursing Tasks, Checklists, Intake/Output & Shift Handovers',
      'Custom IP Services billing (ICU monitoring, ventilator support, RMO rounds, nursing)',
      'Structured Discharge Summaries & reusable Discharge Summary Templates with Discharge Medications',
      'Automatic Patient deceased-status synchronization on death discharge submission',
    ],
  },
  {
    id: 'inpatient-billing',
    category: 'revenue',
    icon: ReceiptIndianRupee,
    title: 'Inpatient Billing Console & Revenue Cycle',
    subtitle: 'Zero-leakage hospital billing with live accrual visibility and cashier controls.',
    features: [
      'Dual-persona Inpatient Billing Console (Management KPIs + Billing Manager Drill-Down)',
      '10-stream live unbilled accrual engine with unallocated advances & net exposure alerts',
      'Chronological Daily Billing Audit Matrix & Item-Group Wise Charges accordion',
      'Tentative Inpatient Bill, Consolidated Sales Invoice & User Payment Collection (with denomination breakdown)',
      'Hospital Health Cards with automated item-level discounts & scheduled expiry tracking',
      'Referral & Referral Category tracking plus Practitioner Consultation Charge slabs',
      'Automated healthcare service invoicing, Practitioner billing & service-unit rent generation',
      'Real-time posting to General Ledger, Cost Centers & Accounts Receivable',
    ],
  },
  {
    id: 'ot-management',
    category: 'ot-lab',
    icon: Stethoscope,
    title: 'Operating Theatre (OT) & Surgical Suite',
    subtitle: 'Precision surgical milestone tracking, OT ADT sync, specimens, and consumables.',
    features: [
      'Operation Theater Management 24-hour suite schedule & OT occupancy tracking',
      'Clinical Procedure Templates, Procedure Prescriptions & Pre-operative Safety Checklists',
      '5-stage surgical milestones (Wheel-in, Anesthesia, Incision, Closure, Wheel-out) with auto duration metrics',
      'Automatic OT room ADT transfer & separate hourly/daily OT facility billing',
      'On-Table Additional Surgeries & Extended Surgical Team recording on submitted procedures',
      'Intra-Operative Specimen barcoding routed directly to Pathology Observation orders',
      'Dual consumables strategy: Internal Stock Issue or Attender Replacement reconciliation',
      'Integrated procedure billing directly into Patient Invoices & Clinical History',
    ],
  },
  {
    id: 'diagnostics-lab',
    category: 'ot-lab',
    icon: FlaskConical,
    title: 'Diagnostics, Laboratory & Outsourced TAT',
    subtitle: 'In-house pathology, radiology, multi-supplier outsourcing, and automated payables.',
    features: [
      'Observations, Observation Templates, Reference Ranges & Grouped Lab Panels',
      'Normal, Descriptive, Organism & Antibiotic Sensitivity lab test templates',
      'Interactive Sample Collection dispatch modal with grouped panel collection guards & Specimen tracking',
      'Diagnostic Reports, Approval workflows, Diagnostic Macros, Descriptive Result Templates & Merged Lab Test print format',
      'Multi-Supplier Outsourced Observations matrix (supplier rates, TAT & preferred lab)',
      'Automated Supplier Purchase Invoice creation upon Diagnostic Report approval',
      'Observation Turnaround Time (TAT), Outsourced Analytics, Observation Analytics & Investigation Chart reports',
      'Service Requests & clinical codification (SNOMED, LOINC, ICD Code Systems)',
    ],
  },
  {
    id: 'emergency-rehab',
    category: 'clinical',
    icon: Ambulance,
    title: 'Emergency Care, Triage & Rehabilitation',
    subtitle: 'Rapid casualty intake, acuity triage, assessments, and structured therapy programs.',
    features: [
      'Emergency Records & Emergency Occupancy management for casualty bays',
      'Casualty & Emergency bays unified inside the live Bed Occupancy Status board',
      'Configurable Triage Levels for acuity-based prioritization',
      'Direct seamless transition from Emergency intake to Inpatient admission & billing',
      'Patient Assessment Templates, Assessment Parameters & Patient Assessment Sheets',
      'Therapy Types, Therapy Plan Templates, Therapy Plans & Therapy Sessions',
      'Exercise Libraries, Difficulty Levels & guided patient rehabilitation tracking',
    ],
  },
  {
    id: 'insurance-abdm',
    category: 'revenue',
    icon: ShieldPlus,
    title: 'Health Insurance, TPA & ABDM Readiness',
    subtitle: 'Payer eligibility, claim lifecycles, TPA coordination, and India digital health.',
    features: [
      'Insurance Payors, Payor Contracts & Payor Eligibility Plans',
      'Dedicated Health Insurance & Insurance TPA masters linked to patient admissions',
      'Patient Insurance Policies, Coverage verification & Item Insurance Eligibility',
      'TPA/payer-aware price lists and inpatient billing reconciliation in the Billing Console',
      'Insurance Claims & Insurance Claim Coverage tracking against billed services',
      'ABDM Settings & ABDM Requests for Ayushman Bharat Digital Mission integration',
    ],
  },
  {
    id: 'statutory-mlc',
    category: 'ops',
    icon: FileCheck2,
    title: 'Statutory & Medico-Legal Documentation',
    subtitle: 'Hospital compliance forms built natively into the patient record lifecycle.',
    features: [
      'Birth Certificate workflow with standardized printable hospital format',
      'Death Certificate workflow linked to Discharge Summary & patient deceased status',
      'MLC Form (Medico-Legal Case) recording for emergency & police-intimation cases',
      'DAMA Form (Discharge Against Medical Advice) documentation & sign-off tracking',
      'Complete audit trail, version history & role-based document permissions',
    ],
  },
  {
    id: 'pharmacy-supply',
    category: 'ops',
    icon: Pill,
    title: 'Pharmacy, Inventory & Hospital Supply Chain',
    subtitle: 'End-to-end drug dispensing, batch/expiry control, purchasing, and ward indents.',
    features: [
      'Medications, Medication Classes, Ingredients, Dosage Forms & Linked Inventory Items',
      'Medication GST HSN, Tax Rate, UOM, Batch & Expiry synchronization with Items',
      'Multi-store medical inventory, Batch & Expiry tracking, Reorder levels & Purchasing',
      'Dedicated Pharmacy POS counter integration with live stock ledger deduction',
      'Automated Free-Quantity Stock Entry generation on Purchase Invoices & Receipts',
      'Auto Set Batch Price & Batch Validation server controls to prevent billing errors',
      'Hospital Indents for structured ward, OT, and laboratory consumable requisitions',
    ],
  },
  {
    id: 'hr-erp',
    category: 'ops',
    icon: Users,
    title: '24/7 Hospital HR, Shift Attendance & Core ERP',
    subtitle: 'Clinical shift automation combined with complete hospital finance and operations.',
    features: [
      'Dynamic Hospital Shift Resolver automatically matching 24/7 rotating clinical check-ins',
      'Shift Type Department mapping for nursing, lab, pharmacy & doctor rosters',
      'Monthly Attendance Sheet tailored for multi-shift hospital payroll accuracy',
      'Employee Lifecycle, Payroll, Leave Management, Expense Claims & Recruitment',
      'Multi-Company Accounting (GL, P&L, Balance Sheet, Cost Centers) & India GST Compliance (e-Invoicing, e-Way Bills)',
      'Biomedical Asset Management & Preventive Maintenance schedules',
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
      '4CS Healthcare is a complete Hospital, Clinic, Diagnostics & Pharmacy Management product built on top of ERPNext, covering OPD, IPD, OT, Laboratory, Inpatient Billing, Insurance, Statutory Compliance, Pharmacy, HR, and Accounting.',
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
        title="4CS Healthcare — Hospital & Clinic ERP Built on Top of ERPNext"
        description="4CS Healthcare is a comprehensive Hospital Management & Clinical ERP product built on top of ERPNext: OPD/IPD EHR, Inpatient Billing Console, Live Bed Occupancy, OT Management, Outsourced Lab TAT, Pharmacy, Insurance & ABDM, Statutory Forms, and 24/7 Clinical Shifts."
        keywords="4CS Healthcare, ERPNext Healthcare, hospital management system built on ERPNext, hospital management system India, inpatient billing console, OT management, open source HMS"
        canonicalUrl="https://4csolutions.in/solutions/healthcare"
        schema={healthcareSchema}
      />

      {/* 1. HERO SECTION */}
      <section
        className="section"
        style={{
          padding: '120px 0 80px 0',
          background: 'linear-gradient(180deg, var(--bg-card) 0%, var(--bg-app) 100%)',
          borderBottom: '1px solid var(--border)',
        }}
      >
        <div className="container">
          <div className="hc-hero-centered">
            <div className="flex align-center justify-center gap-2 wrap">
              <span className="hc-pill">
                <HeartPulse size={14} /> Built on Top of ERPNext
              </span>
              <span className="hc-pill-subtle">Complete Hospital &amp; Clinic ERP</span>
            </div>

            <h1 className="hc-h1">
              4CS Healthcare
              <span className="hc-h1-sub">
                Complete Hospital, Clinical &amp; ERP Operations Built on Top of ERPNext.
              </span>
            </h1>

            <p className="hc-lead">
              <strong>4CS Healthcare</strong> is a purpose-built hospital and clinic management
              product built on top of <strong>ERPNext</strong> — uniting OPD reception, inpatient
              wards, operating theatres, laboratories, pharmacy, insurance, statutory compliance,
              24/7 clinical HR, and audited financials on a single platform with zero per-user
              license lock-in.
            </p>

            <div className="flex align-center justify-center gap-3 wrap mt-1">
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
        </div>
      </section>

      {/* 2. COMPLETE MODULES & FEATURES DIRECTORY */}
      <section id="modules" className="section" style={{ padding: '88px 0' }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '760px', margin: '0 auto 36px auto' }}>
            <span className="hc-pill" style={{ marginBottom: '14px' }}>
              Complete Module Directory
            </span>
            <h2 className="hc-h2">Comprehensive Module-Wise Features</h2>
            <p className="hc-section-sub">
              Explore every clinical, billing, operational, and administrative workflow included in
              4CS Healthcare — built on top of ERPNext for end-to-end hospital operations.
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

                  <ul className="hc-feature-grid">
                    {mod.features.map((feat, idx) => (
                      <li key={idx} className="hc-feature-item">
                        <CheckCircle2
                          size={16}
                          style={{ color: 'var(--primary)', flexShrink: 0, marginTop: '3px' }}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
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
                <div key={l._id} style={{ padding: '12px' }}>
                  {l.logoData ? (
                    <img
                      src={`data:${l.logoMimeType || 'image/png'};base64,${l.logoData}`}
                      alt={l.clientName}
                      style={{
                        maxHeight: '36px',
                        maxWidth: '140px',
                        objectFit: 'contain',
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
              See how 4CS Healthcare — built on top of ERPNext — streamlines operations across your
              OPD, IPD, OT, Laboratory, Pharmacy, HR, and Accounting teams in one unified system.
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
        .hc-hero-centered {
          max-width: 820px;
          margin: 0 auto;
          text-align: center;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 18px;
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
          margin: 0;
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
          max-width: 680px;
          margin: 0;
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
          justify-content: center;
          gap: 24px;
          padding-top: 18px;
          margin-top: 6px;
          border-top: 1px solid var(--border);
          width: 100%;
        }
        .hc-trust-item {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 14px;
          font-weight: 500;
          color: var(--text-main);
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
        .hc-feature-grid {
          list-style: none;
          padding: 0;
          margin: 0;
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 14px 28px;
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
          .hc-feature-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
}
