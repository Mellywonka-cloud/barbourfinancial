import Link from "next/link"
import { FileText } from "lucide-react"
import { BackToResourcesLink } from "@/components/back-to-resources-link"
import { ContactLink } from "@/components/contact-link"
import { PrintButton } from "@/components/print-button"

export const metadata = {
  title: "Tax Shelter in Universal Life | Barbour Financial",
  description:
    "Learn about tax sheltering strategies with Universal Life insurance for professionals and business owners.",
}

export default function TaxShelterPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark print:bg-white print:min-h-0">
      <div className="container px-6 py-12 max-w-4xl mx-auto print:px-0 print:py-0">
        <BackToResourcesLink className="mb-8 print:hidden" />

        <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-8 print:shadow-none print:rounded-none print:p-0">
          <div className="space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-primary">Tax Sheltering with Universal Life</h1>
            <p className="text-xl text-muted-foreground">
              Explore tax-advantaged strategies tailored for professionals and business owners
            </p>
          </div>

          <div className="space-y-6">
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Tax Shelter Resources by Profession</h2>
              <div className="grid gap-4">
                <Link
                  href="/tax-shelter/cpas"
                  className="flex items-center gap-3 p-4 border-2 border-border rounded-lg hover:border-accent hover:shadow-lg transition-all"
                >
                  <FileText className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-primary">For Chartered Accountants</h3>
                    <p className="text-sm text-muted-foreground">Specialized tax shelter strategies for CPAs</p>
                  </div>
                </Link>

                <Link
                  href="/tax-shelter/dentists"
                  className="flex items-center gap-3 p-4 border-2 border-border rounded-lg hover:border-accent hover:shadow-lg transition-all"
                >
                  <FileText className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-primary">For Dentists</h3>
                    <p className="text-sm text-muted-foreground">Tax planning solutions for dental professionals</p>
                  </div>
                </Link>

                <Link
                  href="/tax-shelter/engineers"
                  className="flex items-center gap-3 p-4 border-2 border-border rounded-lg hover:border-accent hover:shadow-lg transition-all"
                >
                  <FileText className="w-6 h-6 text-accent flex-shrink-0" />
                  <div>
                    <h3 className="font-bold text-primary">For Engineers</h3>
                    <p className="text-sm text-muted-foreground">Insurance and tax strategies for engineers</p>
                  </div>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Credit Protection Articles</h2>
              <p className="text-muted-foreground mb-4">
                Learn how insurance can protect your assets from creditors and legal liabilities
              </p>
              <div className="grid gap-3">
                <Link
                  href="/articles/insurer-retirement-funds"
                  className="block p-3 border border-border rounded-lg hover:border-accent hover:bg-secondary/50 transition-all"
                >
                  <span className="font-semibold text-primary">Insurer Retirement Funds Creditor Proof</span>
                  <span className="text-xs text-muted-foreground ml-2">(article)</span>
                </Link>

                <Link
                  href="/articles/shelter-from-creditors"
                  className="block p-3 border border-border rounded-lg hover:border-accent hover:bg-secondary/50 transition-all"
                >
                  <span className="font-semibold text-primary">Shelter From The Creditors</span>
                  <span className="text-xs text-muted-foreground ml-2">(article)</span>
                </Link>

                <Link
                  href="/articles/directors-liable"
                  className="block p-3 border border-border rounded-lg hover:border-accent hover:bg-secondary/50 transition-all"
                >
                  <span className="font-semibold text-primary">Directors May Be Liable For Actions</span>
                  <span className="text-xs text-muted-foreground ml-2">(article)</span>
                </Link>

                <Link
                  href="/articles/litigation-top-trend"
                  className="block p-3 border border-border rounded-lg hover:border-accent hover:bg-secondary/50 transition-all"
                >
                  <span className="font-semibold text-primary">Litigation Top Legal Trend</span>
                  <span className="text-xs text-muted-foreground ml-2">(article)</span>
                </Link>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Additional Resources</h2>
              <div className="grid gap-3">
                <Link
                  href="/articles/secret-alternative-rrsp"
                  className="block p-3 border border-border rounded-lg hover:border-accent hover:bg-secondary/50 transition-all"
                >
                  <span className="font-semibold text-primary">The Secret Alternative To The RRSP</span>
                  <span className="text-xs text-muted-foreground ml-2">(article)</span>
                </Link>

                <Link
                  href="/articles/split-dollar-insurance"
                  className="block p-3 border border-border rounded-lg hover:border-accent hover:bg-secondary/50 transition-all"
                >
                  <span className="font-semibold text-primary">Split Dollar Insurance</span>
                  <span className="text-xs text-muted-foreground ml-2">(article)</span>
                </Link>
              </div>
            </section>

            <section className="bg-secondary/50 p-6 rounded-lg">
              <h2 className="text-2xl font-bold text-primary mb-4">Comparison Tools</h2>
              <div className="space-y-3">
                <Link
                  href="/tax-shelter/compare-plans"
                  className="block p-3 border border-primary/20 bg-white rounded-lg hover:border-accent transition-all"
                >
                  <span className="font-semibold text-primary">Compare Insurance Plans</span>
                  <p className="text-sm text-muted-foreground">Compare 10 year term, minimum pay universal life, and guaranteed level premium term to age 100</p>
                </Link>

                <div className="p-3 border border-primary/20 bg-white rounded-lg">
                  <span className="font-semibold text-primary block mb-2">Visual Comparison Graph</span>
                  <p className="text-sm text-muted-foreground mb-3">Tax shelter growth (green) vs. traditional investment growth (yellow)</p>
                  <img
                    src="/images/comparison-graph.png"
                    alt="Comparison graph showing tax shelter growth versus traditional investment growth over time"
                    className="w-full h-auto rounded"
                  />
                </div>
              </div>
            </section>

            <div className="pt-6 border-t flex items-center justify-between print:hidden">
              <ContactLink className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors font-semibold">
                Contact Us to Discuss Your Strategy
              </ContactLink>
              <PrintButton />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
