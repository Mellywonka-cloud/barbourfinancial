import Link from "next/link"
import { BackToResourcesLink } from "@/components/back-to-resources-link"
import { ContactLink } from "@/components/contact-link"
import { PrintButton } from "@/components/print-button"

export const metadata = {
  title: "Legal & Privacy Policy | Paul Barbour & Associates",
  description: "Legal disclosures, privacy policy, and complaints process for Paul Barbour & Associates Financial Services Inc.",
}

export default function LegalAndPrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark print:bg-white print:min-h-0">
      <div className="container px-6 py-12 max-w-4xl mx-auto print:px-0 print:py-0">
        <BackToResourcesLink className="mb-8 print:hidden" />

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 print:shadow-none print:rounded-none print:p-0">

          <h1 className="text-2xl md:text-3xl font-bold text-primary mb-8">Legal & Privacy Policy</h1>

          {/* Section 1: Privacy Policy */}
          <section className="mb-10">
            <h2 className="text-base font-semibold text-primary border-b border-border pb-2 mb-4">1. Privacy Policy</h2>
            <div className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <div>
                <h3 className="text-sm font-medium text-foreground">Introduction</h3>
                <p>We are committed to safeguarding your personal information. This policy outlines how we collect, use, disclose, and protect your data in compliance with applicable laws.</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground">Information Collected</h3>
                <p>We collect personal information you provide, such as your name, contact details, and information necessary for insurance quotes or applications.</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground">Purpose of Collection</h3>
                <p>We use your personal information to provide insurance quotes, process applications, fulfill legal obligations, and communicate with you.</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground">Disclosure of Information</h3>
                <p>We may share your information with insurance carriers or third parties as needed to provide quotes or underwrite policies. We do not sell your data.</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground">Retention</h3>
                <p>We retain personal information only as long as necessary to fulfill the purposes outlined or as required by law.</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground">Security</h3>
                <p>We implement safeguards to protect your personal information from unauthorized access or disclosure.</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground">Access and Corrections</h3>
                <p>You have the right to access and request corrections to your personal information. Contact us if you wish to do so.</p>
              </div>
              <div>
                <h3 className="text-sm font-medium text-foreground">Contact</h3>
                <p>
                  For privacy inquiries or requests, contact Paul Barbour at{" "}
                  <a href="mailto:paul@barbourfinancial.com" className="text-accent hover:underline">paul@barbourfinancial.com</a>{" "}
                  or{" "}
                  <a href="tel:9056393501" className="text-accent hover:underline">905-639-3501</a>.
                </p>
              </div>
            </div>
          </section>

          {/* Section 2: Terms & Disclaimer */}
          <section className="mb-10">
            <h2 className="text-base font-semibold text-primary border-b border-border pb-2 mb-4">2. Terms & Disclaimer</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              The information on this website is for general informational purposes only. It does not constitute an offer of insurance. All coverage is subject to underwriting and approval by the insurer. We make no guarantees as to the accuracy or completeness of the content. Use of this site does not create an agent-client relationship.
            </p>
          </section>

          {/* Section 3: Complaints Process */}
          <section className="mb-8">
            <h2 className="text-base font-semibold text-primary border-b border-border pb-2 mb-4">3. Complaints Process</h2>
            <p className="text-sm text-muted-foreground leading-relaxed">
              If you have a complaint or concern, please contact us directly at{" "}
              <a href="tel:9056393501" className="text-accent hover:underline">905-639-3501</a>{" "}
              or{" "}
              <a href="mailto:paul@barbourfinancial.com" className="text-accent hover:underline">paul@barbourfinancial.com</a>.
              We will acknowledge your complaint promptly and work toward a resolution. If the issue remains unresolved, we will provide guidance on further escalation steps.
            </p>
          </section>

          <div className="pt-6 border-t flex items-center justify-between print:hidden">
            <ContactLink className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-semibold">
              Contact Us
            </ContactLink>
            <PrintButton />
          </div>
        </div>
      </div>
    </div>
  )
}
