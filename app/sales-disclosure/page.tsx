"use client"

import { ArrowLeft, Printer, Mail, Send } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { BackToResourcesLink } from "@/components/back-to-resources-link"
import { ContactLink } from "@/components/contact-link"

export default function SalesDisclosurePage() {
  const [agreed, setAgreed] = useState(false)
  const [optOut, setOptOut] = useState(false)

  function handleEmailSubmit() {
    window.location.href = "mailto:paul@barbourfinancial.com?subject=Signed Insurance Advisory Disclosure Form"
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark print:bg-white">
      <div className="container px-6 py-12 max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8 print:hidden">
          <BackToResourcesLink />
          <Link
            href="/sales-disclosure/print"
            target="_blank"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground border border-border rounded hover:bg-secondary transition-colors print:hidden"
          >
            <Printer className="w-3 h-3" />
            Print
          </Link>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-6 print:shadow-none print:p-0">
          <div className="text-center border-b pb-4">
            {/* Barbour Financial Logo */}
            <div className="flex justify-center mb-4">
              <img
                src="/images/barbour-financial-logo.png"
                alt="Barbour Financial"
                className="w-full max-w-md h-auto object-contain"
              />
            </div>
            <h1 className="text-2xl md:text-3xl font-bold text-primary mt-0">Insurance Advisory Disclosure</h1>
            <p className="text-muted-foreground">
              Prepared by: Paul Barbour, Insurance Adviser
            </p>
            <p className="text-sm text-muted-foreground">
              Website: barbourfinancial.com
            </p>
          </div>

          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p>
              In accordance with insurance industry regulations in Ontario, this disclosure provides 
              information regarding broker compensation, business relationships, and potential conflicts of 
              interest. Paul Barbour has maintained a professional practice for over 53 years, with a 
              consistently strong record and no client complaints filed with insurance companies or the 
              Financial Services Regulatory Authority of Ontario (FSRA). Throughout this time, there have 
              been no claims against errors and omissions insurance. The primary objective is to provide 
              personalized insurance advice and service that meets your needs and supports your long-term 
              financial security.
            </p>

            <p className="mt-4">
              Paul Barbour is a licensed life insurance agent in the Province of Ontario and is regulated by the Financial Services Regulatory Authority of Ontario (FSRA).
            </p>

            <h2 className="text-xl font-bold text-primary mt-8">1. Insurance Company Relationships</h2>
            <p>
              As an independent insurance adviser, Paul Barbour can offer clients a comprehensive range of 
              insurance products from multiple providers, including:
            </p>
            <p><strong>Product Types:</strong> Life insurance, critical illness insurance, disability insurance, long-term care 
              insurance, segregated funds, annuities, guaranteed investment accounts (GIAs), and group benefits</p>
            <p><strong>Insurance Providers:</strong></p>
            <ul className="grid md:grid-cols-2 gap-x-4 gap-y-1">
              <li>BMO Insurance</li>
              <li>Blue Cross (Ontario/Quebec)</li>
              <li>Canada Life Insurance Co.</li>
              <li>Canada Protection Plan</li>
              <li>Desjardins Financial Security</li>
              <li>Equitable Life Insurance Co.</li>
              <li>Foresters Life</li>
              <li>Industrial Alliance Insurance</li>
              <li>IA Excellence</li>
              <li>Ivari (formerly Transamerica)</li>
              <li>Manulife</li>
              <li>RBC Insurance</li>
              <li>Sun Life Insurance Co.</li>
            </ul>

            <h2 className="text-xl font-bold text-primary mt-8">2. Business Model and Distributor Relationship</h2>
            <p>
              Paul Barbour operates as an independent licensed insurance representative. All insurance 
              business is processed through Gryphin Insurance, which serves as the Managing General 
              Agent (MGA). Gryphin provides administrative support and back-office services for the practice. 
              Insurance companies may pay performance-based bonuses on commission volume, which 
              forms part of the overall compensation in addition to standard commissions.
            </p>

            <h2 className="text-xl font-bold text-primary mt-8">3. Professional Licensing and Continuing Education</h2>
            <p>
              To maintain insurance licensing, Paul Barbour is required to complete mandatory continuing 
              education requirements. These educational requirements are fulfilled through attendance at 
              industry seminars, professional development programs, and relevant conferences that enhance 
              the ability to serve clients effectively.
            </p>

            <h2 className="text-xl font-bold text-primary mt-8">4. Compensation Structure</h2>
            <p>
              <strong>Monetary Compensation:</strong> Upon completion of an insurance transaction, Paul Barbour receives 
              commission-based compensation from the insurance company. Commission rates are generally 
              calculated as a percentage of the premium paid and vary by product type and insurance provider.
            </p>
            <p>
              <strong>Non-Monetary Compensation:</strong> Paul Barbour may be eligible to attend industry conferences 
              sponsored by insurance companies based on sales volume. Promotional incentives that could 
              influence product recommendations are not accepted. Conference attendance is limited to 
              business-related educational seminars that provide value to clients, with accommodations 
              provided within Ontario.
            </p>

            <h2 className="text-xl font-bold text-primary mt-8">5. Conflicts of Interest</h2>
            <p>
              Paul Barbour is required to declare any circumstances that may prevent the provision of 
              impartial advice. Should any conflict of interest arise in relation to services provided, clients will 
              be notified immediately. Product recommendations are made based on suitability for individual 
              client needs rather than commission structure.
            </p>

            <h2 className="text-xl font-bold text-primary mt-8">6. Privacy and Information Management</h2>
            <p>
              <strong>Information Collection:</strong> In the course of providing insurance services, Paul Barbour collects 
              financial, medical, and personal information necessary to assess insurance needs and process 
              applications. This information may be obtained from various sources, including: direct client 
              communications, application documents, credit reporting agencies, financial institutions, and 
              references provided by clients.
            </p>
            <p>
              <strong>Use of Information:</strong> By applying for insurance products, clients authorize Paul Barbour and 
              Gryphin Insurance to collect and maintain information for the purposes of administering 
              insurance products, fulfilling legal and regulatory obligations, and sharing information with third-
              party service providers and insurance companies as necessary for applications.
            </p>
            <p>
              <strong>Client Rights:</strong> Clients have the right to access their information on file at any time, review its 
              accuracy, and request amendments as appropriate. To exercise these rights or request that 
              information not be shared for the purposes outlined above, please contact Paul Barbour directly. 
              Even after the professional relationship ends, client information may be retained as required by 
              law or for the purposes described herein.
            </p>

            <h2 className="text-xl font-bold text-primary mt-8">7. Segregated Funds Disclosure</h2>
            <p>
              Segregated fund contracts may be held in the nominee name of Gryphin Insurance. Please be 
              aware that holding contracts in nominee name may impact creditor protection features of the 
              segregated fund contract.
            </p>

            <h2 className="text-xl font-bold text-primary mt-8">8. Medical Information Consent</h2>
            <p>
              In the event of a declined application or additional premium requirements for life or disability 
              coverage, clients grant permission for Paul Barbour to discuss confidential medical, financial, 
              and personal investigation information with insurance providers listed in this disclosure. This 
              authorization includes the transfer of confidential information to insurance companies licensed in 
              Ontario for further evaluation and underwriting purposes.
            </p>

            <h2 className="text-xl font-bold text-primary mt-8">9. Independent Transaction</h2>
            <p>
              Clients are not required to transact additional business with Paul Barbour as a condition of any 
              insurance transaction. Each product recommendation stands independently based on its merit 
              and suitability for client needs.
            </p>

            <h2 className="text-xl font-bold text-primary mt-8">10. Electronic Communications (CASL Compliance)</h2>
            <p>
              {"Canada's Anti-Spam Legislation (CASL) requires explicit consent for electronic communications. By providing contact information, clients consent to receive electronic communications from Paul Barbour's office, which may include:"}
            </p>
            <ul>
              <li>Policy updates and renewal notices</li>
              <li>Industry newsletters and financial information</li>
              <li>Relevant news articles pertaining to insurance needs</li>
              <li>General messages about services</li>
            </ul>
            <p>
              As standard practice, unsolicited communications are not sent. Information is shared only when 
              it is relevant to specific client situations. Consent may be withdrawn at any time by contacting 
              Paul Barbour at 905-639-3501 or paul@barbourfinancial.com.
            </p>
          </div>

          {/* Acknowledgment Section */}
          <div className="border-t pt-8 mt-8">
            <h2 className="text-xl font-bold text-primary mb-4">CLIENT ACKNOWLEDGEMENT</h2>
            <div className="bg-secondary/50 p-6 rounded-lg space-y-4">
              <p className="text-sm text-muted-foreground mb-4">The client hereby acknowledges that:</p>
              
              <label className="flex items-start gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  checked={agreed}
                  onChange={(e) => setAgreed(e.target.checked)}
                  className="w-5 h-5 mt-0.5"
                />
                <span className="text-sm text-muted-foreground">
                  a) The client signature below confirms receipt and full understanding of this disclosure notice, 
                  specifically regarding the insurance companies with which Paul Barbour works and how 
                  compensation is structured; and<br /><br />
                  b) The client authorizes and consents to the collection, use, and disclosure of personal 
                  information as described in this disclosure.
                </span>
              </label>

              <div className="grid md:grid-cols-2 gap-4 mt-6">
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">Client Name (please print)</label>
                  <input 
                    type="text" 
                    className="w-full px-3 py-2 border border-border rounded-lg"
                    placeholder="Full Name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-1">Date</label>
                  <input 
                    type="date" 
                    className="w-full px-3 py-2 border border-border rounded-lg"
                    defaultValue={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-primary mb-1">Client Signature (Type your name)</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-border rounded-lg italic"
                  placeholder="Type your full name as signature"
                />
              </div>

              <label className="flex items-center gap-3 cursor-pointer pt-4 border-t">
                <input 
                  type="checkbox" 
                  checked={optOut}
                  onChange={(e) => setOptOut(e.target.checked)}
                  className="w-5 h-5"
                />
                <span className="text-sm text-muted-foreground">
                  If you do NOT wish to receive electronic communications, check this box.
                </span>
              </label>
            </div>

            <div className="mt-4 p-4 bg-secondary/30 rounded-lg">
              <p className="text-sm text-muted-foreground">
                <strong>Insurance Adviser:</strong> Paul Barbour<br />
                <strong>Contact:</strong> 905-639-3501 | paul@barbourfinancial.com<br />
                <strong>Website:</strong> barbourfinancial.com
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-4 pt-4 print:hidden">
            <Button 
              onClick={handleEmailSubmit}
              className="bg-accent hover:bg-accent/90"
            >
              <Send className="w-4 h-4 mr-2" />
              Submit to Paul
            </Button>
            <ContactLink className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-secondary transition-colors">
              <Mail className="w-4 h-4" />
              Contact Paul
            </ContactLink>
            <Link
              href="/sales-disclosure/print"
              target="_blank"
              className="ml-auto inline-flex items-center gap-1.5 px-3 py-1.5 text-xs text-muted-foreground border border-border rounded hover:bg-secondary transition-colors"
            >
              <Printer className="w-3 h-3" />
              Print
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
