"use client"

import { useEffect } from "react"

function BlankLine({ label, required = false, wide = false }: { label: string; required?: boolean; wide?: boolean }) {
  return (
    <div className={`flex flex-col ${wide ? "col-span-full" : ""}`}>
      <span className="print-label">
        {label}{required && " *"}
      </span>
      <div className="print-line" />
    </div>
  )
}

function YesNoLine({ label }: { label: string }) {
  return (
    <div className="flex items-end gap-2">
      <span className="print-label flex-1">{label}</span>
      <div className="flex items-center gap-2 shrink-0">
        <span className="flex items-center gap-0.5 print-label">
          <span className="print-circle" /> Yes
        </span>
        <span className="flex items-center gap-0.5 print-label">
          <span className="print-circle" /> No
        </span>
      </div>
    </div>
  )
}

function MultiLineBlanks({ label, lines = 3, required = false }: { label: string; lines?: number; required?: boolean }) {
  return (
    <div className="col-span-full">
      <span className="print-label block">
        {label}{required && " *"}
      </span>
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} className="print-line mt-1" />
      ))}
    </div>
  )
}

export default function MedicalFormPrintPage() {
  useEffect(() => {
    window.print()
  }, [])

  return (
    <>
      <style jsx global>{`
        @page {
          margin: 8mm;
          size: letter;
        }
        html, body {
          margin: 0 !important;
          padding: 0 !important;
        }
        .print-page {
          font-family: Arial, Helvetica, sans-serif;
          font-size: 7.5pt;
          line-height: 1.2;
          color: #000;
          background: #fff;
          max-width: 7.5in;
          margin: 0 auto;
          padding: 4mm;
        }
        .print-label {
          font-size: 7pt;
          font-weight: 500;
          margin-bottom: 1px;
          display: inline-block;
        }
        .print-line {
          border-bottom: 1px solid #000;
          min-height: 14px;
        }
        .print-circle {
          display: inline-block;
          width: 8px;
          height: 8px;
          border: 1px solid #000;
          border-radius: 50%;
          vertical-align: middle;
        }
        .print-section-title {
          font-size: 8.5pt;
          font-weight: 700;
          border-bottom: 1.5px solid #000;
          padding-bottom: 1px;
          margin-bottom: 4px;
        }
        .print-heading {
          font-size: 13pt;
          font-weight: 700;
          margin: 0;
        }
        .print-subtext {
          font-size: 7pt;
          color: #555;
        }
        @media print {
          .no-print { display: none !important; }
          * { box-shadow: none !important; }
          .print-page [class*="max-w-"] { max-width: 100% !important; }
          h1, h2, h3, h4, p, span, div, td, th, li, label {
            font-size: inherit !important;
            line-height: inherit !important;
          }
        }
      `}</style>

      <p className="no-print text-center text-sm text-gray-500 py-2 bg-yellow-50 border-b">
        Tip: In your browser print dialog, set Margins to "Minimum" and disable "Headers and footers" for the cleanest result.
      </p>

      <div className="print-page">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "4mm", borderBottom: "1px solid #ccc", paddingBottom: "2mm" }}>
          <img
            src="/images/barbour-financial-logo.png"
            alt="Barbour Financial"
            style={{ height: "80px", margin: "0 auto 3mm", display: "block", objectFit: "contain" }}
          />
          <p className="print-heading">Medical Questionnaire</p>
          <p style={{ fontSize: "6.5pt", color: "#888", margin: "1px 0 0" }}>Fields marked with * are required</p>
        </div>

        {/* Section 1: Personal Information */}
        <div style={{ marginBottom: "3mm" }}>
          <p className="print-section-title">Section 1: Personal Information</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "2mm 3mm" }}>
            <BlankLine label="Title" />
            <BlankLine label="First Name" required />
            <BlankLine label="Middle Name" />
            <BlankLine label="Last Name" required />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="SIN" />
            <BlankLine label="Date of Birth" required />
            <BlankLine label="Gender" required />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="City of Birth" />
            <BlankLine label="Country of Birth" />
          </div>
          <div style={{ marginTop: "2mm" }}>
            <BlankLine label="Residence Address" required wide />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="City" required />
            <BlankLine label="Province" required />
            <BlankLine label="Postal Code" required />
            <BlankLine label="Yrs at Address" />
          </div>
          <div style={{ marginTop: "2mm" }}>
            <BlankLine label="Previous Address (if less than 2 years at current)" wide />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="Home Phone" />
            <BlankLine label="Business Phone" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="Email Address" required />
            <BlankLine label="Marital Status" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <YesNoLine label="Canadian Citizen?" />
            <BlankLine label="If not, citizenship:" />
          </div>
          <div style={{ marginTop: "2mm" }}>
            <div className="flex items-end gap-2">
              <span className="print-label">Language:</span>
              <span className="flex items-center gap-0.5 print-label"><span className="print-circle" /> English</span>
              <span className="flex items-center gap-0.5 print-label"><span className="print-circle" /> French</span>
            </div>
          </div>
        </div>

        {/* Section 2: Owner/Beneficiary */}
        <div style={{ marginBottom: "3mm" }}>
          <p className="print-section-title">Section 2: Owner/Beneficiary Information</p>
          <BlankLine label="Policy Owner (if different from insured)" wide />
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="Relationship to Insured" />
            <BlankLine label="Owner Date of Birth" />
          </div>
          <div style={{ marginTop: "2mm" }}><BlankLine label="Primary Beneficiary" required wide /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="Relationship to Insured" required />
            <BlankLine label="Beneficiary DOB" />
          </div>
          <div style={{ marginTop: "2mm" }}><BlankLine label="Contingent Beneficiary" wide /></div>
        </div>

        {/* Section 3: Employment */}
        <div style={{ marginBottom: "3mm" }}>
          <p className="print-section-title">Section 3: Employment Information</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm" }}>
            <BlankLine label="Employer Name" />
            <BlankLine label="Years with Employer" />
          </div>
          <div style={{ marginTop: "2mm" }}><BlankLine label="Employer Address" wide /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="Occupation/Job Title" required />
            <BlankLine label="Specific Duties" />
          </div>
          <div style={{ marginTop: "2mm" }}><YesNoLine label="Self-Employed?" /></div>
          <div style={{ marginTop: "2mm" }}><MultiLineBlanks label="If self-employed, describe your business:" lines={2} /></div>
        </div>

        {/* Section 4: Financial */}
        <div style={{ marginBottom: "3mm" }}>
          <p className="print-section-title">Section 4: Financial Information</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm" }}>
            <BlankLine label="Annual Earned Income" required />
            <BlankLine label="Annual Unearned Income" />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="Approximate Net Worth" />
            <YesNoLine label="Declared bankruptcy?" />
          </div>
          <div style={{ marginTop: "2mm" }}><MultiLineBlanks label="If yes, details:" lines={1} /></div>
        </div>

        {/* Section 5: Existing Insurance & Lifestyle */}
        <div style={{ marginBottom: "3mm" }}>
          <p className="print-section-title">Section 5: Existing Insurance & Lifestyle</p>
          <MultiLineBlanks label="Existing Life Insurance (Company, Face Amount, Year)" lines={2} />
          <div style={{ marginTop: "2mm" }}><YesNoLine label="Will any existing insurance be replaced?" /></div>
          <div style={{ marginTop: "2mm" }}><YesNoLine label="Ever declined, postponed, or rated for insurance?" /></div>
          <div style={{ marginTop: "2mm" }}><MultiLineBlanks label="If yes, details:" lines={1} /></div>
          <div style={{ marginTop: "2mm" }}><YesNoLine label="Participate in hazardous sports/activities?" /></div>
          <div style={{ marginTop: "2mm" }}><BlankLine label="If yes, describe:" wide /></div>
          <div style={{ marginTop: "2mm" }}><YesNoLine label="Valid driver's license?" /></div>
          <div style={{ marginTop: "2mm" }}><BlankLine label="Driving violations in last 5 years?" wide /></div>
          <div style={{ marginTop: "2mm" }}>
            <div className="flex items-end gap-2 flex-wrap">
              <span className="print-label">Tobacco/nicotine use:</span>
              <span className="flex items-center gap-0.5 print-label"><span className="print-circle" /> Never</span>
              <span className="flex items-center gap-0.5 print-label"><span className="print-circle" /> Current</span>
              <span className="flex items-center gap-0.5 print-label"><span className="print-circle" /> {'Quit < 12 mo.'}</span>
              <span className="flex items-center gap-0.5 print-label"><span className="print-circle" /> {'Quit > 12 mo.'}</span>
            </div>
          </div>
          <div style={{ marginTop: "2mm" }}><BlankLine label="If user, type & frequency:" wide /></div>
          <div style={{ marginTop: "2mm" }}><YesNoLine label="Existing disability income insurance?" /></div>
          <div style={{ marginTop: "2mm" }}><BlankLine label="If yes, monthly benefit: $" wide /></div>
        </div>

        {/* Section 6: Health */}
        <div style={{ marginBottom: "3mm" }}>
          <p className="print-section-title">Section 6: Health Information</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "2mm 3mm" }}>
            <BlankLine label="Height (ft)" required />
            <BlankLine label="Height (in)" />
            <BlankLine label="Weight (lbs)" required />
          </div>
          <div style={{ marginTop: "2mm" }}><BlankLine label="Name of Personal Physician" wide /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="Physician Address" />
            <BlankLine label="Physician Phone" />
          </div>
          <div style={{ marginTop: "2mm" }}><BlankLine label="Date of Last Medical Exam" /></div>
          <div style={{ marginTop: "2mm" }}><MultiLineBlanks label="Current/past conditions, surgeries, hospitalizations:" lines={3} /></div>
          <div style={{ marginTop: "2mm" }}><MultiLineBlanks label="Current medications:" lines={2} /></div>
          <div style={{ marginTop: "2mm" }}>
            <span className="print-label" style={{ fontWeight: 600 }}>Family History (parents & siblings):</span>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "1mm" }}>
              <BlankLine label="Father's Health / Age at Death & Cause" />
              <BlankLine label="Mother's Health / Age at Death & Cause" />
            </div>
            <div style={{ marginTop: "2mm" }}><MultiLineBlanks label="Siblings' Health History" lines={1} /></div>
          </div>
          <div style={{ marginTop: "2mm" }}><YesNoLine label="Family history of heart disease, cancer, diabetes, or hereditary conditions?" /></div>
          <div style={{ marginTop: "2mm" }}><MultiLineBlanks label="If yes, details:" lines={1} /></div>
        </div>

        {/* Section 7: Coverage */}
        <div style={{ marginBottom: "3mm" }}>
          <p className="print-section-title">Section 7: Coverage Requested</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm" }}>
            <BlankLine label="Face Amount Requested" required />
            <BlankLine label="Type of Coverage" />
          </div>
          <div style={{ marginTop: "2mm" }}><MultiLineBlanks label="Additional Information or Special Requests" lines={2} /></div>
        </div>

        {/* Privacy Notice */}
        <div style={{ borderLeft: "2px solid #000", paddingLeft: "3mm", marginBottom: "3mm" }}>
          <p style={{ fontSize: "6.5pt" }}>
            <strong>Privacy Notice:</strong> Your information will be sent securely to Paul Barbour and kept confidential. It will only be used for processing your insurance application.
          </p>
        </div>

        {/* Signature */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5mm", marginTop: "4mm", borderTop: "1px solid #ccc", paddingTop: "3mm" }}>
          <div>
            <div className="print-line" style={{ minHeight: "20px", marginTop: "12px" }} />
            <span className="print-label">Signature</span>
          </div>
          <div>
            <div className="print-line" style={{ minHeight: "20px", marginTop: "12px" }} />
            <span className="print-label">Date</span>
          </div>
        </div>

        {/* Footer */}
        <div style={{ marginTop: "5mm", paddingTop: "2mm", borderTop: "1px solid #ddd", textAlign: "center" }}>
          <p style={{ fontSize: "6.5pt", color: "#666", margin: 0 }}>Paul Barbour & Associates Financial Services Inc. | 905-639-3501 | paul@barbourfinancial.com</p>
        </div>
      </div>
    </>
  )
}
