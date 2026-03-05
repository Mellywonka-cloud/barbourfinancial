import Link from "next/link"

export function Footer() {
  return (
    <footer className="border-t bg-primary py-12 text-primary-foreground">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 text-lg font-semibold">Paul Barbour & Associates</h3>
            <p className="text-sm text-primary-foreground/80">
              Burlington's trusted independent insurance broker since 1985. Serving corporate clients, professionals,
              and individuals across Southern Ontario.
            </p>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#services"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  Our Services
                </Link>
              </li>
              <li>
                <Link
                  href="/#about"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  About Paul Barbour
                </Link>
              </li>
              <li>
                <Link
                  href="/#consultation"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  Private Consultation
                </Link>
              </li>
              <li>
                <Link
                  href="/#get-in-touch"
                  className="text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-lg font-semibold">Contact</h3>
            <ul className="space-y-2 text-sm text-primary-foreground/80">
              <li>842 Shadeland Rd.</li>
              <li>Burlington, ON L7T 2M1</li>
              <li className="pt-2">
                <a href="tel:9056393501" className="transition-colors hover:text-primary-foreground">
                  Phone: 905-639-3501
                </a>
              </li>
              <li>
                <a href="mailto:info@barbourfinancial.com" className="transition-colors hover:text-primary-foreground">
                  info@barbourfinancial.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Regulatory & Compliance Information */}
        <div className="mt-8 border-t border-primary-foreground/20 pt-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 text-sm text-primary-foreground/70">
            <div>
              <h4 className="font-semibold text-primary-foreground mb-2">Licensing</h4>
              <p>Licensed Insurance Broker</p>
              <p>RIBO License #[RIBO NUMBER]</p>
            </div>
            <div>
              <h4 className="font-semibold text-primary-foreground mb-2">Regulatory Body</h4>
              <p>Regulated by the</p>
              <a 
                href="https://www.ribo.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:text-primary-foreground transition-colors underline"
              >
                Registered Insurance Brokers of Ontario (RIBO)
              </a>
            </div>
            <div>
              <h4 className="font-semibold text-primary-foreground mb-2">Disclosures</h4>
              <ul className="space-y-1">
                <li>
                  <Link href="/sales-disclosure" className="hover:text-primary-foreground transition-colors underline">
                    Compensation Disclosure
                  </Link>
                </li>
                <li>
                  <Link href="/privacy-policy" className="hover:text-primary-foreground transition-colors underline">
                    Legal and Privacy Policy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-primary-foreground mb-2">Complaints</h4>
              <p className="text-xs">
                If you have a complaint, please contact us directly or file with{" "}
                <a 
                  href="https://www.ribo.com/consumers/complaints/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="hover:text-primary-foreground transition-colors underline"
                >
                  RIBO
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-primary-foreground/20 pt-8 text-center text-sm text-primary-foreground/60">
          <p>© {new Date().getFullYear()} Paul Barbour & Associates Financial Services Inc. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
