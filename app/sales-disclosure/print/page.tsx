"use client"

import { useEffect } from "react"

export default function SalesDisclosurePrintPage() {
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
          line-height: 1.25;
          color: #000;
          background: #fff;
          max-width: 7.5in;
          margin: 0 auto;
          padding: 4mm;
        }
        .print-page h2 {
          font-size: 8pt;
          font-weight: 700;
          margin: 3mm 0 1mm;
        }
        .print-page p {
          margin: 0 0 1.5mm;
          font-size: 7.5pt;
          line-height: 1.25;
        }
        .print-page ul {
          margin: 1mm 0 1.5mm 4mm;
          padding: 0;
        }
        .print-page li {
          font-size: 7.5pt;
          line-height: 1.25;
          margin-bottom: 0.5mm;
        }
        .print-heading {
          font-size: 12pt;
          font-weight: 700;
          margin: 0;
        }
        .print-subtext {
          font-size: 7pt;
          color: #555;
        }
        .print-line {
          border-bottom: 1px solid #000;
          min-height: 16px;
        }
        .print-checkbox {
          display: inline-block;
          width: 8px;
          height: 8px;
          border: 1px solid #000;
          vertical-align: middle;
          margin-right: 3px;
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
        <div style={{ textAlign: "center", marginBottom: "3mm", borderBottom: "1px solid #ccc", paddingBottom: "2mm" }}>
          <img
            src="/images/barbour-financial-logo.png"
            alt="Barbour Financial"
            style={{ height: "80px", margin: "0 auto 3mm", display: "block", objectFit: "contain" }}
          />
          <p className="print-heading">Insurance Advisory Disclosure</p>
        </div>

        {/* Disclosure Body */}
        <p>
          In accordance with insurance industry regulations in Ontario, this disclosure provides 
          information regarding broker compensation, business relationships, and potential conflicts of 
          interest. Paul Barbour has maintained a professional practice for over 53 years, with a 
          consistently strong record and no client complaints filed with insurance companies or the 
          Financial Services Regulatory Authority of Ontario (FSRA). Throughout this time, there have 
          been no claims against errors and omissions insurance.
        </p>

        <p>
          Paul Barbour is a licensed life insurance agent in the Province of Ontario and is regulated by the Financial Services Regulatory Authority of Ontario (FSRA).
        </p>

        <h2>1. Insurance Company Relationships</h2>
        <p>
          As an independent insurance adviser, Paul Barbour offers a comprehensive range of 
          insurance products from multiple providers including: Life insurance, critical illness insurance, disability insurance, long-term care 
          insurance, segregated funds, annuities, guaranteed investment accounts (GIAs), and group benefits.
        </p>
        <p><strong>Insurance Providers:</strong></p>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0.5mm 3mm", paddingLeft: "3mm", marginBottom: "1.5mm", fontSize: "7pt" }}>
          <span>BMO Insurance</span>
          <span>Blue Cross (Ontario/Quebec)</span>
          <span>Canada Life Insurance Co.</span>
          <span>Canada Protection Plan</span>
          <span>Desjardins Financial Security</span>
          <span>Equitable Life Insurance Co.</span>
          <span>Foresters Life</span>
          <span>Industrial Alliance Insurance</span>
          <span>IA Excellence</span>
          <span>Ivari (formerly Transamerica)</span>
          <span>Manulife</span>
          <span>RBC Insurance</span>
          <span>Sun Life Insurance Co.</span>
        </div>

        <h2>2. Business Model and Distributor Relationship</h2>
        <p>
          Paul Barbour operates as an independent licensed insurance representative. All insurance 
          business is processed through Gryphin Insurance (Managing General Agent). Insurance companies may pay 
          performance-based bonuses on commission volume in addition to standard commissions.
        </p>

        <h2>3. Professional Licensing and Continuing Education</h2>
        <p>
          To maintain insurance licensing, Paul Barbour completes mandatory continuing 
          education through industry seminars, professional development programs, and relevant conferences.
        </p>

        <h2>4. Compensation Structure</h2>
        <p>
          <strong>Monetary:</strong> Commission-based compensation from insurance companies, calculated as a percentage of premium paid, varying by product type and provider.
        </p>
        <p>
          <strong>Non-Monetary:</strong> Eligibility for industry conferences sponsored by insurance companies based on sales volume. Promotional incentives that could 
          influence product recommendations are not accepted.
        </p>

        <h2>5. Conflicts of Interest</h2>
        <p>
          Should any conflict of interest arise, clients will be notified immediately. Product recommendations are based on suitability for individual client needs rather than commission structure.
        </p>

        <h2>6. Privacy and Information Management</h2>
        <p>
          <strong>Collection:</strong> Financial, medical, and personal information is collected as necessary from direct client communications, applications, credit agencies, financial institutions, and client references.
        </p>
        <p>
          <strong>Use:</strong> Clients authorize collection and maintenance of information for administering insurance products, fulfilling legal obligations, and sharing with third-party providers as necessary.
        </p>
        <p>
          <strong>Client Rights:</strong> Clients may access, review, and request amendments to their information at any time by contacting Paul Barbour directly.
        </p>

        <h2>7. Segregated Funds Disclosure</h2>
        <p>
          Segregated fund contracts may be held in the nominee name of Gryphin Insurance. Holding contracts in nominee name may impact creditor protection features.
        </p>

        <h2>8. Medical Information Consent</h2>
        <p>
          In the event of a declined application or additional premium requirements, clients grant permission to discuss confidential medical, financial, and personal information with listed insurance providers for underwriting purposes.
        </p>

        <h2>9. Independent Transaction</h2>
        <p>
          Clients are not required to transact additional business as a condition of any insurance transaction. Each recommendation stands independently based on merit and suitability.
        </p>

        <h2>10. Electronic Communications (CASL Compliance)</h2>
        <p>
          {"By providing contact information, clients consent to receive policy updates, renewal notices, newsletters, and relevant articles. Consent may be withdrawn at any time by contacting Paul Barbour at 905-639-3501 or paul@barbourfinancial.com."}
        </p>

        {/* Client Acknowledgement */}
        <div style={{ marginTop: "3mm", paddingTop: "2mm", borderTop: "1.5px solid #000" }}>
          <p style={{ fontSize: "8pt", fontWeight: 700, marginBottom: "2mm" }}>CLIENT ACKNOWLEDGEMENT</p>
          <p style={{ marginBottom: "2mm" }}>The client hereby acknowledges that:</p>
          
          <div style={{ marginBottom: "3mm" }}>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "3px", marginBottom: "1.5mm" }}>
              <span className="print-checkbox" style={{ marginTop: "1px", flexShrink: 0 }} />
              <span style={{ fontSize: "7pt" }}>
                a) Receipt and full understanding of this disclosure notice regarding insurance companies and compensation structure; and
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "flex-start", gap: "3px" }}>
              <span className="print-checkbox" style={{ marginTop: "1px", flexShrink: 0 }} />
              <span style={{ fontSize: "7pt" }}>
                b) Authorization and consent to the collection, use, and disclosure of personal information as described.
              </span>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5mm" }}>
            <div>
              <span style={{ fontSize: "7pt", fontWeight: 500 }}>Client Name (please print)</span>
              <div className="print-line" />
            </div>
            <div>
              <span style={{ fontSize: "7pt", fontWeight: 500 }}>Date</span>
              <div className="print-line" />
            </div>
          </div>

          <div style={{ marginTop: "3mm" }}>
            <span style={{ fontSize: "7pt", fontWeight: 500 }}>Client Signature</span>
            <div className="print-line" />
          </div>

          <div style={{ marginTop: "3mm", padding: "2mm", background: "#f5f5f5", border: "1px solid #ddd", fontSize: "7pt" }}>
            <strong>Insurance Adviser:</strong> Paul Barbour | <strong>Contact:</strong> 905-639-3501 | paul@barbourfinancial.com | barbourfinancial.com
          </div>
        </div>
      </div>
    </>
  )
}
