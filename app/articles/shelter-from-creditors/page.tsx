import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { PrintButton } from "@/components/print-button"

export const metadata = {
  title: "Shelter From The Creditors | Barbour Financial",
  description: "Current bankruptcy laws work against the self-employed. Learn how insurance can protect your retirement savings.",
}

export default function ShelterFromCreditorsPage() {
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
            <h1 className="text-3xl font-bold text-primary">Shelter From The Creditors</h1>
            <h2 className="text-lg text-muted-foreground">Current bankruptcy laws work against the self-employed</h2>
            <p className="text-sm text-muted-foreground">by Scott Adams &middot; Financial Post &middot; Monday, February 23, 2004</p>
          </header>

          <div className="prose prose-lg max-w-none text-foreground space-y-4">
            <p>The creditors are circling, looking to take the house, your possessions -- including the car -- and what is left of your bank account. But surely they can&apos;t raid your retirement savings? After all, your registered retirement savings plan was set up to take care of you in old age as it seems more likely the government will be unable to do so as the number of retirees grows.</p>

            <p>Most investors in RRSPs would be surprised to learn the money in their plans is vulnerable to creditors unless simple measures are taken to protect them.</p>

            <p>There are two places where money is safe from creditors: Pension plans and insurance plans.</p>

            <p>Pension plans are safe because it makes little sense for creditors to go after what an individual would theoretically receive from a pension plan sometime in the future. Pension plans that are locked in or non-voluntary are creditor-proof. Similarly, employees who are fired from a job and receive pension monies as part of a severance can protect this money as long as it is moved into a locked-in RRSP.</p>

            <p>Investors can also find safety in RRSPs with insurance companies. Creditors cannot raid insurance products and fortunately, insurance companies offer a wide range of RRSP products, from mutual funds to segregated funds, to index or income products.</p>

            <p>{'"If you are an executive or a director of any kind of company today, or a business person, I tell my clients to have everything [in your RRSP] with a life insurance company," says Paul Barbour, an independent insurance agent in Burlington, Ont.'}</p>

            <p>However, for this safety of capital to apply, individuals must be mindful of two things. One is individuals must have their RRSPs placed with insurance companies well before bankruptcy -- at least one year before, and preferably two years. If the RRSPs are transferred to an insurance company a few weeks ahead of bankruptcy, the creditors still have full access to them.</p>

            <p>{'"I\'ll often be consulted by people who are starting to feel financial pressures," says Deborah Grieve, a bankruptcy lawyer with Blaney McMurtry LLP. "That\'s the wrong time to [transfer RRSPs to an insurance company]. You should do it as part of good financial planning rather than waiting until you are in trouble."'}</p>

            <p>The second thing to watch is who you choose as beneficiary. In Canada, creditors cannot access an insurance company RRSP as long as the beneficiaries are direct beneficiaries -- the children, parents or grandparents of the individual. {'"I had a case where the bankrupt-to-be was quite convinced she was safe to have designated her brother as her beneficiary, went bankrupt and lo and behold, that money didn\'t go to her family but went to the creditor," Ms. Grieve says. "It was a case of creditor-proofing gone bad."'}</p>

            <p>Many people have considered this creditor protection step and realized it does not quite make sense: Why would an insurance RRSP be safe and a non-insurance RRSP be vulnerable when both are providing for retirement?</p>

            <p>Plainly, the government has realized this, too. The Standing Senate Committee on Banking, Trade and Commerce recently examined the issue and recommended that all RRSPs should be exempt from creditors.</p>

            <p>{'"The current rules favour employees and are against people who are self-employed and have to invest their own money," Ms. Grieve says.'}</p>

            <p>The committee recommended all funds in an RRSP be exempt from seizure as long as three conditions are met: The RRSPs must be locked-in, contributions made within one year prior to bankruptcy can be clawed back, and a maximum amount must be set.</p>

            <p>Individuals should not count on these changes happening soon, though. It often takes government a long time to make changes, if at all. As Ms. Grieve says: {'"It\'s only a report and a recommendation."'}</p>
          </div>

          <div className="pt-4 border-t flex justify-end">
            <PrintButton />
          </div>
        </article>
      </div>
    </div>
  )
}
