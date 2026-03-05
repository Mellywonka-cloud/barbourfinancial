import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PrintButton } from "@/components/print-button"

export const metadata = {
  title: "Litigation Rated Top Legal Trend | Barbour Financial",
  description: "Key driver is the continuing campaign to improve corporate governance.",
}

export default function LitigationTopTrendPage() {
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
            <h1 className="text-3xl font-bold text-primary">Litigation Rated Top Legal Trend in 2005</h1>
            <h2 className="text-lg text-muted-foreground">Key driver is the continuing campaign to improve corporate governance</h2>
            <p className="text-sm text-muted-foreground">by Beppi Crosariol &middot; Globe & Mail &middot; Monday, January 3, 2005</p>
          </header>

          <div className="prose prose-lg max-w-none text-foreground space-y-4">
            <p>Ask a random sampling of corporate lawyers in Canada to predict the top legal trends for 2005 and you&apos;re likely to get an array of answers. But one thing&apos;s almost certain: They&apos;ll agree on the top three.</p>

            <p>To echo that hackneyed real estate maxim about location, the top three legal trends for 2005 are likely to be litigation, litigation, litigation.</p>

            <p>The key driver is the continuing campaign to improve corporate governance, as businesses scramble to confront a brave new landscape of legislative and regulatory scrutiny.</p>

            <p>Ontario in particular is widely expected early this year to enact long-awaited amendments to its Securities Act that will make it easier for shareholders to launch civil lawsuits against public companies for errors and omissions that have an impact on stock prices.</p>

            <p>{'"My perception is that our securities regulators here have enforcement very high on their agenda," says Peter Jewett, chairman of the corporate department at Torys LLP, adding the federal government recently created several new RCMP units to combat white-collar crime.'}</p>

            <p>At Torys, several senior lawyers are now working &quot;virtually full-time&quot; advising directors and officers of client companies on best practices for corporate governance.</p>

            <p>Related to that trend will be a new movement likely to spawn headlines -- business cases reaching the Supreme Court of Canada. Deborah Glendinning, head of the class-action specialty group at Osler Hoskin &amp; Harcourt LLP, says the country&apos;s highest court is showing greater willingness to take on complex corporate and commercial cases.</p>

            <p>{'"The ability to get these cases up to the Supreme Court is going to be greater," she says, noting that lawyers have been eagerly anticipating clearer direction on issues concerning the duties of directors and officers.'}</p>

            <p>Arguably just as forceful a driver of litigation will be the trend in Canada toward U.S.-style class-action lawsuits aimed not only at financial mismanagement but also at defective or dangerous products.</p>

            <p>{'"Plaintiffs\' lawyers here are kind of learning how to use class action as a weapon," says Mr. Jewett of Torys.'}</p>

            <p>As is happening south of the border, increased regulatory scrutiny and the publicity it generates is likely to add fuel to the class-action fire, as opportunistic litigators comb through newspapers to seize upon cases and then go in search of shareholders willing to stand as the main plaintiffs in class-action suits.</p>

            <p>Another burgeoning area likely to see considerable growth is legal advice for directors and officers seeking more comprehensive liability insurance. {'"In the old days, people just took the policy they got," says Simon Romano, a partner at Stikeman Elliott LLP. "Now, they want to negotiate it."'}</p>

            <p>And with good reason. Prices for policies have been rising &quot;astronomically,&quot; he says. He cites one client whose annual premiums recently rose to $250,000 from $75,000 for $20-million worth of coverage.</p>

            <p>In many cases, directors&apos; and officers&apos; insurance is purchased as an umbrella policy that covers an entire corporate team. But if one rogue executive or director were to use up the entire liability limit as a result of litigation, there would be no coverage left in the pot for the rest of the group. Individual &quot;D and O&quot; coverage is &quot;a very emerging area.&quot;</p>
          </div>

          <div className="pt-4 border-t flex justify-end">
            <PrintButton />
          </div>
        </article>
      </div>
    </div>
  )
}
