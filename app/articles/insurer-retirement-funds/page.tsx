import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PrintButton } from "@/components/print-button"

export const metadata = {
  title: "Insurer Retirement Funds Creditor Proof | Barbour Financial",
  description: "Supreme Court ruling on insurance company registered retirement funds being creditor proof.",
}

export default function InsurerRetirementFundsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary to-primary-dark">
      <div className="container px-6 py-12 max-w-3xl mx-auto">
        <Link
          href="/tax-shelter"
          className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Tax Shelter
        </Link>

        <article className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 space-y-6">
          <header className="space-y-2 border-b pb-4">
            <h1 className="text-3xl font-bold text-primary">Insurer Retirement Funds Creditor-Proof</h1>
            <p className="text-sm text-muted-foreground">High Court Declares, Feb 23/96 &middot; by John Geddes, Ottawa Bureau, The Financial Post</p>
          </header>

          <div className="prose prose-lg max-w-none text-foreground space-y-4">
            <p>The Supreme Court ruled yesterday that insurance company registered retirement funds are creditor proof, a decision analysts expected to be good news for insurer marketing campaigns.</p>

            <p>The court upheld and expanded a legal interpretation that shields many insurance company registered retirement savings plans and registered retirement income funds from the claims of creditors.</p>

            <p>Retirement investment vehicles sold by other institutions do not offer the same security in cases where the RRSP or RRIF holder goes bankrupt.</p>

            <p>{'"Where extremely pleased with the Supreme Courts decision, and it certainly confirms the importance of having life insurance retirement products," said Eric Singer, senior counsel at ManuLife Financial.'}</p>

            <p>The ruling came in a complex case involving a doctor in Saskatchewan, Balvir Singh Ramgotra who went bankrupt in 1992. Creditors tried to get access to his life insurance RRIF, into which Ramgotra had transferred his RRSP funds less than three years before going broke.</p>

            <p>The legal dispute brought into question the way the federal bankruptcy laws that protect life insurance products from the claims of creditors.</p>

            <p>While lawyers are still sorting out the implications of the decision, experts say yesterday&apos;s ruling clearly bolsters provincial protections against creditors claims.</p>

            <p>A key point in the case was that Ramgotra had transferred the money into his RRIF less than five years before falling into bankruptcy. Under federal law, transactions made within the five year period can be declared void from the standpoint of a bankruptcy trustee&apos;s distributing assets to creditors.</p>

            <p>But the high court&apos;s ruling, written by Justice Charles Gonthier, found the RRIF remained legally out of the reach of creditors despite the timing of the investment. {'"This is very good news for the insurance industry," said Peter Biro, a bankruptcy lawyer with Goodman & Carr in Toronto.'}</p>

            <p>In cases where an individual shifts money to an insurance company fund in bad faith to avoid creditors, the protections do not hold.</p>

            <p>Generally, only life insurer&apos;s RRSPs and RRIFs are shielded from creditors under provincial laws, and only in cases where an immediate family member is named the beneficiary of the plan. (Prince Edward Island gives all RRSPs and RRIFs the same creditor-proof status.)</p>

            <p>Federal bankruptcy law disallows the protection for transfers made within one year of bankruptcy.</p>
          </div>

          <div className="pt-4 border-t flex justify-end">
            <PrintButton />
          </div>
        </article>
      </div>
    </div>
  )
}
