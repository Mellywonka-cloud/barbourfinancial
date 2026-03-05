import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PrintButton } from "@/components/print-button"

export const metadata = {
  title: "Directors May Be Liable For Actions | Barbour Financial",
  description: "Precedents set from WorldCom and Enron cases on director liability.",
}

export default function DirectorsLiablePage() {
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
            <h1 className="text-3xl font-bold text-primary">At Long Last, Directors May Be Liable For Actions</h1>
            <h2 className="text-lg text-muted-foreground">Precedents set from WorldCom and Enron cases</h2>
            <p className="text-sm text-muted-foreground">by Diane Francis &middot; National Post &middot; Tuesday, January 11, 2005</p>
          </header>

          <div className="prose prose-lg max-w-none text-foreground space-y-4">
            <p>Shareholders scored important victories last week after individuals on two boards of directors were held personally responsible for wrongdoing at companies even though directors&apos; insurance existed.</p>

            <p>Directors at WorldCom agreed to pay US$18-million out of their own pockets and a confidential deal struck in October cost Enron Corp.&apos;s directors US$13-million personally.</p>

            <p>This development is long overdue and will help eradicate the practice of allowing directors to hide behind directors&apos; insurance paid for by shareholders.</p>

            <p>Such insurance is unjustifiable -- unless the directors wish to pay for coverage out of their own pockets. Under past practice, shareholders have paid directors to run their companies properly, then had to pay to have them indemnified in case they acted improperly. It&apos;s been a game rigged for directors. Heads they always won and tails, the shareholders lost.</p>

            <p>But the new developments herald change.</p>

            <p>Firstly, the precedents will influence the outcome of countless other litigation settlements around the world, making directors liable for their incompetence.</p>

            <p>The settlements will also result in the rewriting of directors&apos; insurance policies. In the past, directors&apos; errors and omissions insurance has covered all legal fees during investigations and court actions plus the final settlements. The only exemptions were cases involving fraud or other criminality.</p>

            <p>But the WorldCom and Enron payouts involve directors who haven&apos;t been convicted, or charged, with fraud or other criminal acts. Clearly, many are guilty of malfeasance or incompetence, which means that insurers can put pressure on directors facing lawsuits to personally fork out compensation.</p>

            <p>In other words, this marks the de facto shifting of liability. Directors will, at long last, be personally liable for their performance.</p>

            <p>Naturally, the usual suspects are already bleating that this new, extended definition of directorship responsibility will make it impossible to recruit qualified candidates.</p>

            <p>But the former system has perpetuated the appointment of unqualified candidates.</p>

            <p>Hopefully, this news may help jurisdictions such as Canada&apos;s where securities regulators, stock exchanges and brokerage organizations have sometimes slept at the switch.</p>

            <p>In Canada, regulatory regimes are often run by people who are politically appointed and may be socially cozy with those they must police.</p>

            <p>The Royal Canadian Mounted Police&apos;s under-funded commercial crime corps cannot keep up with the volume of cases. Not only are they stretched to the limit, but the RCMP brass requires its white-collar cops to babysit visiting VIPs.</p>

            <p>Even those guilty in Canada of poor corporate governance receive mere wrist slaps -- they are forced to resign from a bank board, removed from the Toronto Club membership roster or from the invitation list at 24 Sussex Road.</p>

            <p>Still lurking on bank boards are a few whose business track records would have earned any middle manager a pink slip years ago.</p>

            <p>Reforms are overdue but, in the meantime, insurers and investors should go after directors personally in settlements.</p>

            <p>And in the absence of good regulation, investors of all companies that have tanked, disappeared or gotten into serious trouble should demand the directors resign and return to shareholders their trading profits, fees and expenses plus interest.</p>
          </div>

          <div className="pt-4 border-t flex justify-end">
            <PrintButton />
          </div>
        </article>
      </div>
    </div>
  )
}
