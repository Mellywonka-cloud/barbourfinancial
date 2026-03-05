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

function CheckboxLine({ label }: { label: string }) {
  return (
    <span className="flex items-center gap-1 print-label">
      <span className="print-checkbox" /> {label}
    </span>
  )
}

export default function GroupBenefitPrintPage() {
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
        .print-checkbox {
          display: inline-block;
          width: 8px;
          height: 8px;
          border: 1px solid #000;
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
          <p className="print-heading">Group Benefit Quote Form</p>
          <p style={{ fontSize: "6.5pt", color: "#888", margin: "1px 0 0" }}>Please complete the information below for each employee to receive a customized group benefit quote.</p>
        </div>

        {/* Company Information */}
        <div style={{ marginBottom: "3mm" }}>
          <p className="print-section-title">Company Information</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm" }}>
            <BlankLine label="Company Name" required />
            <BlankLine label="Contact Name" required />
          </div>
          <div style={{ marginTop: "2mm" }}><BlankLine label="Company Address" wide /></div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="Phone" required />
            <BlankLine label="Email" required />
          </div>
        </div>

        {/* Employee Information Table */}
        <div style={{ marginBottom: "3mm" }}>
          <p className="print-section-title">Employee Information</p>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "7pt" }}>
            <thead>
              <tr>
                <th style={{ border: "1px solid #000", padding: "2px 4px", textAlign: "left", fontWeight: 700, background: "#f0f0f0", width: "20px" }}>#</th>
                <th style={{ border: "1px solid #000", padding: "2px 4px", textAlign: "left", fontWeight: 700, background: "#f0f0f0" }}>Name</th>
                <th style={{ border: "1px solid #000", padding: "2px 4px", textAlign: "left", fontWeight: 700, background: "#f0f0f0" }}>DOB</th>
                <th style={{ border: "1px solid #000", padding: "2px 4px", textAlign: "left", fontWeight: 700, background: "#f0f0f0", width: "28px" }}>M/F</th>
                <th style={{ border: "1px solid #000", padding: "2px 4px", textAlign: "left", fontWeight: 700, background: "#f0f0f0" }}>Income/yr.</th>
                <th style={{ border: "1px solid #000", padding: "2px 4px", textAlign: "left", fontWeight: 700, background: "#f0f0f0" }}>Job Duty</th>
                <th style={{ border: "1px solid #000", padding: "2px 4px", textAlign: "left", fontWeight: 700, background: "#f0f0f0", width: "34px" }}>Status</th>
              </tr>
            </thead>
            <tbody>
              {Array.from({ length: 15 }, (_, i) => i + 1).map((num) => (
                <tr key={num}>
                  <td style={{ border: "1px solid #000", padding: "3px 4px", textAlign: "center", fontSize: "7pt" }}>{num}</td>
                  <td style={{ border: "1px solid #000", padding: "3px 4px", minHeight: "14px" }} />
                  <td style={{ border: "1px solid #000", padding: "3px 4px" }} />
                  <td style={{ border: "1px solid #000", padding: "3px 4px" }} />
                  <td style={{ border: "1px solid #000", padding: "3px 4px" }} />
                  <td style={{ border: "1px solid #000", padding: "3px 4px" }} />
                  <td style={{ border: "1px solid #000", padding: "3px 4px" }} />
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Coverage Requirements */}
        <div style={{ marginBottom: "3mm" }}>
          <p className="print-section-title">Coverage Requirements</p>
          <div style={{ marginBottom: "2mm" }}>
            <span className="print-label" style={{ fontWeight: 600 }}>Coverage Types Interested In:</span>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1mm 3mm", marginTop: "1mm" }}>
              <CheckboxLine label="Extended Health Care" />
              <CheckboxLine label="Dental Care" />
              <CheckboxLine label="Life Insurance & AD&D" />
              <CheckboxLine label="Short & Long Term Disability" />
              <CheckboxLine label="Critical Illness" />
              <CheckboxLine label="Employee Assistance Program" />
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "2mm 3mm", marginTop: "2mm" }}>
            <BlankLine label="Current Benefits Provider (if any)" />
            <BlankLine label="Current Plan Renewal Date" />
          </div>
          <div style={{ marginTop: "2mm" }}>
            <MultiLineBlanks label="Additional Notes or Requirements" lines={3} />
          </div>
        </div>

        {/* Signature */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5mm", marginTop: "4mm", borderTop: "1px solid #ccc", paddingTop: "3mm" }}>
          <div>
            <div className="print-line" style={{ minHeight: "20px", marginTop: "12px" }} />
            <span className="print-label">Contact Signature</span>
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
