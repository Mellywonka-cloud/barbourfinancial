import Link from "next/link"
import { ArrowLeft, ExternalLink } from "lucide-react"
import { BackToResourcesLink } from "@/components/back-to-resources-link"
import { ContactLink } from "@/components/contact-link"
import { PrintButton } from "@/components/print-button"

export const metadata = {
  title: "Compare Insurance Plans | Barbour Financial",
  description: "Compare 10 year term, minimum pay universal life, and guaranteed level premium term to age 100.",
}

export default function ComparePlansPage() {
  const ageLinks = [30, 33, 35, 37, 40, 43, 45, 47, 50, 53, 55, 57, 60, 63, 65, 67, 70]

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark">
      <div className="container px-6 py-12 max-w-4xl mx-auto">
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <Link
            href="/tax-shelter"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Tax Shelter
          </Link>
          <span className="text-white/50">|</span>
          <BackToResourcesLink />
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-8">
          <div className="space-y-4">
            <h1 className="text-3xl md:text-4xl font-bold text-primary">
              Compare Insurance Plans
            </h1>
            <p className="text-muted-foreground">
              Compare 10 year term, minimum pay universal life, and guaranteed level premium term to age 100
            </p>
          </div>

          <div className="bg-secondary/50 p-6 rounded-lg">
            <h2 className="text-xl font-bold text-primary mb-4">Select Your Age for Detailed Comparison</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Click on your age below to view a detailed comparison of insurance plans:
            </p>
            <div className="flex flex-wrap gap-2">
              {ageLinks.map((age) => (
                <a
                  key={age}
                  href={`https://barbourfinancial.com/compareins_age${age}.htm`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-4 py-2 bg-primary text-white rounded-lg text-sm font-medium hover:bg-accent transition-colors"
                >
                  Age {age}
                  <ExternalLink className="w-3 h-3" />
                </a>
              ))}
            </div>
          </div>

          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-primary">Understanding Your Options</h2>
            <div className="grid md:grid-cols-3 gap-4 mt-4">
              <div className="p-4 border border-border rounded-lg">
                <h3 className="font-bold text-primary mb-2">10 Year Term</h3>
                <p className="text-sm text-muted-foreground">
                  Affordable coverage with premiums locked for 10 years. Ideal for temporary needs.
                </p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h3 className="font-bold text-primary mb-2">Minimum Pay Universal Life</h3>
                <p className="text-sm text-muted-foreground">
                  Permanent coverage with flexible premiums and cash value accumulation.
                </p>
              </div>
              <div className="p-4 border border-border rounded-lg">
                <h3 className="font-bold text-primary mb-2">Guaranteed Level Premium to 100</h3>
                <p className="text-sm text-muted-foreground">
                  Lifetime coverage with premiums guaranteed never to increase.
                </p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t flex items-center justify-between">
            <ContactLink className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-semibold">
              Contact Us to Discuss Your Options
            </ContactLink>
            <PrintButton />
          </div>
        </div>
      </div>
    </div>
  )
}
