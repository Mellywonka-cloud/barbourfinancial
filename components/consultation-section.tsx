import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, Clock, CheckCircle2 } from "lucide-react"

const benefits = [
  "Personalized insurance strategy development",
  "Complex financial planning and analysis",
  "Portfolio review and optimization",
  "Executive compensation planning",
  "Business succession planning",
  "Estate planning guidance",
]

export function ConsultationSection() {
  return (
    <section id="consultation" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
              Private Consultation Services
            </h2>
            <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
              Get expert, personalized guidance on complex insurance and financial planning matters with one-on-one
              consultation from Paul Barbour.
            </p>
          </div>

          <Card className="mb-8 border-none shadow-lg">
            <CardContent className="p-8 md:p-10">
              <div className="mb-8 grid gap-6 md:grid-cols-2">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-card-foreground">Flexible Scheduling</h3>
                    <p className="text-sm text-muted-foreground">
                      In-person or virtual consultations available at your convenience
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-semibold text-card-foreground">Comprehensive Review</h3>
                    <p className="text-sm text-muted-foreground">
                      In-depth analysis of your complete financial picture
                    </p>
                  </div>
                </div>
              </div>

              <div className="mb-8">
                <h3 className="mb-4 text-xl font-semibold text-card-foreground">What's Included:</h3>
                <ul className="grid gap-3 sm:grid-cols-2">
                  {benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
                  <a href="#get-in-touch">Book a Consultation</a>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <a href="tel:9056393501">Call to Learn More</a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
