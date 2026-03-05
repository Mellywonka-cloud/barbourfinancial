"use client"
import { NavigationMenu } from "@/components/navigation-menu"
import { useState } from "react"
import { Phone, Mail, CheckCircle, Clock, Shield, ArrowRight, ExternalLink, FileText } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

const primary = "bg-[oklch(0.22_0.05_245)]"
const accent = "bg-[oklch(0.58_0.14_50)]"
const secondary = "bg-[oklch(0.97_0.01_85)]"

export default function Home() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })

  return (
    <div className="min-h-screen">
      {/* Header with navigation */}
      <header className="sticky top-0 z-50 w-full border-b border-border bg-white shadow-sm">
        <div className="w-full flex h-16 items-center justify-between px-6">
          <div className="flex items-center gap-4">
            <NavigationMenu />
            <a href="#home" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
                <span className="text-lg font-bold text-white">B</span>
              </div>
              <div className="hidden sm:block">
                <p className="text-base font-bold text-primary">Barbourfinancial.com</p>
                <p className="text-xs text-muted-foreground">Paul Barbour & Associates</p>
              </div>
            </a>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="mailto:paul@barbourfinancial.com"
              className="inline-flex items-center justify-center w-10 h-10 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors shadow-sm"
              aria-label="Email us"
            >
              <Mail className="w-5 h-5" />
            </a>
            <a
              href="tel:+19056393501"
              className="inline-flex items-center gap-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors text-sm font-semibold shadow-sm"
            >
              <Phone className="w-4 h-4" />
              <span className="hidden sm:inline">905-639-3501</span>
              <span className="sm:hidden">Call</span>
            </a>
          </div>
        </div>
      </header>

      {/* Completely redesigned hero section with boxed Barbour Financial title */}
      <section
        id="home"
        className="relative bg-gradient-to-br from-primary via-primary to-blue-950 text-white py-16 md:py-24"
      >
        <div className="container px-6 max-w-6xl mx-auto">
          <div className="max-w-5xl space-y-8">
            <div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold tracking-tight">
                <span className="text-6xl md:text-8xl lg:text-9xl">B</span>ARBOUR{" "}
                <span className="text-6xl md:text-8xl lg:text-9xl">F</span>INANCIAL
              </h1>
            </div>

            <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-balance leading-tight">
              Expert Insurance & Financial Guidance for Over 50 Years
            </h2>

            <p className="text-base md:text-lg text-white/90 max-w-3xl leading-relaxed italic">
              Ontario's trusted independent insurance broker serving many of the province's most prominent companies and individuals. We select
              and present only the finest financial products from over 20 competing insurance providers.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              <a
                href="tel:905-632-8793"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-accent text-white rounded-lg hover:bg-accent/90 transition-all font-semibold shadow-lg hover:shadow-xl hover:scale-105 text-sm"
              >
                <Phone className="h-4 w-4" />
                Call Now
              </a>
              <a
                href="#get-in-touch"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-primary rounded-lg hover:bg-white/90 transition-all font-semibold shadow-lg hover:shadow-xl hover:scale-105 text-sm"
              >
                <Mail className="h-4 w-4" />
                Get In Touch
              </a>
            </div>
          </div>
        </div>

        <div
          className="absolute bottom-0 left-0 right-0 h-12 bg-background"
          style={{
            clipPath: "polygon(0 50%, 100% 0, 100% 100%, 0 100%)",
          }}
        ></div>
      </section>

      <section id="services" className="bg-white py-16">
        <div className="container px-6 max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-primary">Our Services</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Comprehensive insurance and financial solutions tailored to your needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 bg-secondary rounded-xl border-2 border-border hover:border-accent transition-all hover:shadow-lg">
              <Shield className="w-10 h-10 mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-3 text-primary">Life Insurance</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Term and permanent life insurance solutions to protect your loved ones and secure their financial
                future.
              </p>
            </Card>

            <Card className="p-6 bg-secondary rounded-xl border-2 border-border hover:border-accent transition-all hover:shadow-lg">
              <CheckCircle className="w-10 h-10 mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-3 text-primary">Group Benefits</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Comprehensive employee benefit packages for businesses of all sizes, including health and dental
                coverage.
              </p>
            </Card>

            <Card className="p-6 bg-secondary rounded-xl border-2 border-border hover:border-accent transition-all hover:shadow-lg">
              <Clock className="w-10 h-10 mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-3 text-primary">RRSPs & Investments</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Retirement savings plans and investment strategies to help you build wealth and plan for the future.
              </p>
            </Card>

            <Card className="p-6 bg-secondary rounded-xl border-2 border-border hover:border-accent transition-all hover:shadow-lg">
              <ArrowRight className="w-10 h-10 mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-3 text-primary">Critical Illness Insurance</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Financial protection against serious illnesses with lump-sum payments when you need them most.
              </p>
            </Card>

            <Card className="p-6 bg-secondary rounded-xl border-2 border-border hover:border-accent transition-all hover:shadow-lg">
              <ExternalLink className="w-10 h-10 mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-3 text-primary">Disability Insurance</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Income protection if illness or injury prevents you from working, ensuring your lifestyle is maintained.
              </p>
            </Card>

            <Card className="p-6 bg-secondary rounded-xl border-2 border-border hover:border-accent transition-all hover:shadow-lg">
              <Mail className="w-10 h-10 mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-3 text-primary">Private Consultation</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                One-on-one expert guidance for personalized insurance and financial planning tailored to your unique
                situation.
              </p>
            </Card>

            <Card className="p-6 bg-secondary rounded-xl border-2 border-border hover:border-accent transition-all hover:shadow-lg">
              <ExternalLink className="w-10 h-10 mb-4 text-accent" />
              <h3 className="text-lg font-semibold mb-3 text-primary">Continued Education for Chartered Accountants</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Professional development covering life insurance strategies, taxation of estates, financial planning for insurance, and creditor protection issues.
              </p>
            </Card>
          </div>
        </div>
      </section>

      <section id="consultation" className="bg-white py-8 pb-16">
        <div className="container px-6 max-w-6xl mx-auto">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="space-y-2">
              <h2 className="text-xl md:text-2xl font-bold text-primary">Private Consultation Services</h2>
              <p className="text-base text-muted-foreground">
                Expert one-on-one guidance for your insurance and financial planning needs
              </p>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed max-w-2xl mx-auto">
              With over 50 years of experience, Paul Barbour now offers private consultation services for individuals
              and businesses seeking expert insurance guidance. Whether you're planning for retirement, protecting your
              family, or setting up employee benefits, get personalized advice from one of Ontario's most respected
              insurance professionals.
            </p>

            <div className="grid md:grid-cols-3 gap-4 mt-8">
              <Card className="p-4 bg-secondary rounded-lg border border-border">
                <Shield className="w-6 h-6 mb-3 text-accent" />
                <h3 className="text-base font-semibold mb-1 text-primary">Expert Analysis</h3>
                <p className="text-xs text-muted-foreground">Comprehensive needs assessment and coverage review</p>
              </Card>
              <Card className="p-4 bg-secondary rounded-lg border border-border">
                <CheckCircle className="w-6 h-6 mb-3 text-accent" />
                <h3 className="text-base font-semibold mb-1 text-primary">Personalized Plans</h3>
                <p className="text-xs text-muted-foreground">Tailored solutions for your unique situation</p>
              </Card>
              <Card className="p-4 bg-secondary rounded-lg border border-border">
                <Clock className="w-6 h-6 mb-3 text-accent" />
                <h3 className="text-base font-semibold mb-1 text-primary">Ongoing Support</h3>
                <p className="text-xs text-muted-foreground">Continued guidance as your needs evolve</p>
              </Card>
            </div>

            <a href="#get-in-touch" className="inline-block mt-6">
              <Button>Book a Consultation</Button>
            </a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="bg-secondary py-20">
        <div className="container px-6 max-w-6xl mx-auto">
          <div className="max-w-3xl">
            <div className="space-y-6">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-5xl font-bold text-primary">About Paul Barbour</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  With over 50 years of experience in the insurance and financial services industry, Paul Barbour has
                  built a reputation for excellence, integrity, and personalized service.
                </p>
              </div>

              <p className="text-base leading-relaxed text-muted-foreground">
                Paul began his career with Metropolitan Life Insurance of Hamilton, a company that at
                the time was the largest insurance company in the world, with about 50,000 employees. Paul quickly built
                a solid reputation advising clients about Life Insurance, RRSPs, Investments, and Group Benefits Plans.
              </p>

              <p className="text-base leading-relaxed text-muted-foreground">
                As a result of his outstanding performance and in-depth understanding of the insurance industry, Paul
                has, on many occasions, accepted invitations to speak at insurance industry leadership conferences in both Canada and the USA. Paul was the first Met Life
                representative in Hamilton to receive the industry's prestigious Million Dollar Round Table award.
              </p>

              <p className="text-base leading-relaxed text-muted-foreground">
                A former director of the Independent Financial Brokers of Canada, Paul Barbour
                organized the first ever "Education Summit" that today is attended annually by up to
                1,300 financial advisers, providing continuing education for this group in Ontario.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="corporate-clients" className="py-8 md:py-10 bg-white">
        <div className="container px-6 max-w-3xl mx-auto">
          <div className="border border-primary/20 rounded-lg p-6">
            <div className="space-y-6">
              <h2 className="text-xl md:text-2xl font-bold text-center text-primary">Notable Corporate Clients</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {[
                  { name: "Boeringer Ingelheim", url: null },
                  { name: "Gennum Corporation", url: null },
                  { name: "Harris Steel", url: null },
                  { name: "Laidlaw", url: null },
                  { name: "PCL Packaging", url: null },
                  { name: "Pioneer Petroleums", url: null },
                  { name: "Shaklee Canada", url: null },
                  { name: "Westbury Inc.", url: null },
                  { name: "Zenon Environmental", url: null },
                  { name: "Hugessen Consulting", url: null },
                  { name: "Dofasco", url: null },
                ].map((client) =>
                  client.url ? (
                    <a
                      key={client.name}
                      href={client.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-1.5 py-1 bg-white border border-border rounded-lg text-sm font-medium text-center hover:border-accent hover:shadow-md transition-all"
                    >
                      {client.name}
                    </a>
                  ) : (
                    <div
                      key={client.name}
                      className="px-1.5 py-1 bg-white border border-border rounded-lg text-sm font-medium text-center"
                    >
                      {client.name}
                    </div>
                  ),
                )}
              </div>
            </div>
          </div>

          </div>
      </section>

      <section id="resources" className="bg-white py-20 scroll-mt-20">
        <div className="container px-6 max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-primary">Resources & Forms</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Quick access to important tools and resources for your insurance needs
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <a
              href="/medical-form"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <Mail className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    Complete Medical Form
                  </h3>
                  <p className="text-sm text-muted-foreground">Fill out your insurance medical questionnaire online</p>
                </div>
              </div>
            </a>

            <a
              href="/group-benefit-quote"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    Group Benefit Quote Form
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Request a quote for group benefits for your organization
                  </p>
                </div>
              </div>
            </a>

            <a
              href="/corporate-estate-bond"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <Shield className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    Corporate Estate Bond
                  </h3>
                  <p className="text-sm text-muted-foreground">Learn about corporate estate bond solutions</p>
                </div>
              </div>
            </a>

            <a
              href="/tax-shelter"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    Tax Shelter in Universal Life
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Explore tax-advantaged universal life insurance options
                  </p>
                </div>
              </div>
            </a>

            <a
              href="/gmwp"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <ArrowRight className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    Guaranteed Minimum Withdrawal Plan
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Learn about retirement income solutions with guaranteed withdrawals
                  </p>
                </div>
              </div>
            </a>

            <a
              href="https://www.term4sale.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors flex items-center gap-2">
                    Shop Term Insurance
                  </h3>
                  <p className="text-sm text-muted-foreground">Compare and quote term life insurance policies online</p>
                </div>
              </div>
            </a>

            <a
              href="https://www.cannex.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors flex items-center gap-2">
                    Current Interest Rates
                  </h3>
                  <p className="text-sm text-muted-foreground">View up-to-date interest rates for insurance products</p>
                </div>
              </div>
            </a>

            <a
              href="https://www.fundlibrary.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors flex items-center gap-2">
                    Track Your Funds
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Monitor your investment and insurance fund performance
                  </p>
                </div>
              </div>
            </a>

            <a
              href="https://www.123cpa.ca"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors flex items-center gap-2">
                    CPA Insurance Comparison Analysis
                  </h3>
                  <p className="text-sm text-muted-foreground">Insurance comparison analysis for CPAs</p>
                </div>
              </div>
            </a>

            <a
              href="https://www.benecaid.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <ExternalLink className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors flex items-center gap-2">
                    Benecaid
                  </h3>
                  <p className="text-sm text-muted-foreground">Access group benefit administration services</p>
                </div>
              </div>
            </a>

            <a
              href="/sales-disclosure"
              className="group p-6 border-2 border-border rounded-xl bg-secondary hover:border-accent hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-primary flex items-center justify-center mb-4 group-hover:bg-accent transition-colors flex-shrink-0">
                  <FileText className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-primary mb-2 group-hover:text-accent transition-colors">
                    Sales Disclosure
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Compensation and relationship disclosure for insurance transactions
                  </p>
                </div>
              </div>
            </a>
          </div>

          {/* Contracted Insurance Providers */}
          <div className="mt-16 p-8 border border-border rounded-xl">
            <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3">Contracted Insurance Providers</h3>
            <p className="text-muted-foreground mb-6">
              We work with leading insurance companies to find the best coverage for your needs
            </p>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
              {[
                { name: "BMO Insurance", logo: "/images/bmo.png", url: "https://www.bmo.com/en-ca/insurance/life-insurance/", needsCrop: true },
                { name: "Blue Cross", logo: "/images/blue-20cross.png", url: "https://www.bluecross.ca/", needsCrop: false },
                { name: "Canada Life", logo: "/images/canada-20life.png", url: "https://www.canadalife.com/", needsCrop: false },
                { name: "Canada Protection Plan", logo: "/images/canada-20protection-20plan.png", url: "https://www.cpp.ca/", needsCrop: false },
                { name: "Desjardins Financial Security", logo: "/images/desjardins.png", url: "https://www.desjardinslifeinsurance.com/", needsCrop: false },
                { name: "Equitable Life", logo: "/images/equitable-20.png", url: "https://www.equitable.ca/", needsCrop: true },
                { name: "Foresters Life", logo: "/images/foresters.png", url: "https://www.foresters.com/", needsCrop: false },
                { name: "Industrial Alliance", logo: "/images/industrial-20alliance-20.png", url: "https://ia.ca/", needsCrop: false },
                { name: "IA Excellence", logo: "/images/ia-20excellence.png", url: "https://www.iaexcellence.com/", needsCrop: false },
                { name: "Ivari", logo: "/images/ivari-20.png", url: "https://www.ivari.ca/", needsCrop: false },
                { name: "Manulife", logo: "/images/manulife.png", url: "https://www.manulife.ca/", needsCrop: false },
                { name: "RBC Insurance", logo: "/images/rbc.png", url: "https://www.rbcinsurance.com/", needsCrop: false },
                { name: "Sun Life", logo: "/images/sun-life.png", url: "https://www.sunlife.ca/", needsCrop: false },
              ].map((provider) => (
                <a
                  key={provider.name}
                  href={provider.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-3 bg-white border border-border rounded-lg h-14 hover:border-accent hover:shadow-md transition-all overflow-hidden"
                >
                  <img 
                    src={provider.logo || "/placeholder.svg"} 
                    alt={provider.name} 
                    className="max-h-8 w-auto object-contain"
                    style={provider.needsCrop ? { clipPath: "inset(2px 2px 2px 2px)" } : undefined}
                  />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="get-in-touch" className="bg-secondary py-20 scroll-mt-32">
        <div className="container px-6 max-w-6xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-primary">Get in Touch</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ready to discuss your insurance needs? Contact us today
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 max-w-4xl mx-auto">
            <a
              href="tel:+19056393501"
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border-2 border-border hover:border-accent transition-all hover:shadow-lg"
            >
              <Phone className="w-6 h-6 text-accent" />
              <div className="text-center">
                <p className="font-semibold text-sm text-primary">Phone</p>
                <p className="text-xs text-muted-foreground">905-639-3501</p>
              </div>
            </a>

            <a
              href="mailto:paul@barbourfinancial.com"
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border-2 border-border hover:border-accent transition-all hover:shadow-lg"
            >
              <Mail className="w-6 h-6 text-accent" />
              <div className="text-center">
                <p className="font-semibold text-sm text-primary">Email</p>
                <p className="text-xs text-muted-foreground break-all">paul@barbourfinancial.com</p>
              </div>
            </a>

            <div className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border-2 border-border">
              <ExternalLink className="w-6 h-6 text-accent" />
              <div className="text-center">
                <p className="font-semibold text-sm text-primary">Office</p>
                <p className="text-xs text-muted-foreground">Burlington, Ontario</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-primary text-white py-12">
        <div className="container px-6 py-12 max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                  <span className="text-xl font-bold text-white">B</span>
                </div>
                <div>
                  <p className="font-bold text-white">Barbourfinancial.com</p>
                  <p className="text-sm text-white/70">Paul Barbour & Associates</p>
                </div>
              </div>
              <p className="text-sm text-white/80 leading-relaxed">
                Independent insurance and financial services broker serving Ontario for 50 years.
              </p>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wide">Quick Links</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a href="#services" className="text-white/80 hover:text-accent transition-colors">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#resources" className="text-white/80 hover:text-accent transition-colors">
                    Resources & Forms
                  </a>
                </li>
                <li>
                  <a href="#about" className="text-white/80 hover:text-accent transition-colors">
                    About Paul
                  </a>
                </li>
                <li>
                  <a href="#consultation" className="text-white/80 hover:text-accent transition-colors">
                    Private Consultation
                  </a>
                </li>
                <li>
                  <a href="/privacy-policy" className="text-white/80 hover:text-accent transition-colors">
                    Legal and Privacy Policy
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-sm font-bold text-white uppercase tracking-wide">Contact Info</h4>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href="tel:+19056393501"
                    className="text-white/80 hover:text-accent transition-colors flex items-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    905-639-3501
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:paul@barbourfinancial.com"
                    className="text-white/80 hover:text-accent transition-colors flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4" />
                    paul@barbourfinancial.com
                  </a>
                </li>
                <li className="text-white/80 flex items-start gap-2">
                  <ExternalLink className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>842 Shadeland Rd., Burlington, ON L7T 2M1</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-8 border-t border-white/20 text-center text-sm text-white/70">
            <p>
              &copy; {new Date().getFullYear()} Barbourfinancial.com - Paul Barbour & Associates Financial Services Inc.
              All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
