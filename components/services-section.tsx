import { Card, CardContent } from "@/components/ui/card"
import { Shield, Users, TrendingUp, Heart, Briefcase, User } from "lucide-react"

const services = [
  {
    icon: Shield,
    title: "Life Insurance",
    description:
      "Comprehensive life insurance solutions tailored to protect your family and secure their financial future.",
  },
  {
    icon: Users,
    title: "Group Benefits",
    description: "Corporate group benefits plans including health, dental, and disability coverage for your employees.",
  },
  {
    icon: TrendingUp,
    title: "RRSPs & Investments",
    description: "Strategic retirement planning and investment solutions to help you build long-term wealth.",
  },
  {
    icon: Heart,
    title: "Critical Illness Insurance",
    description: "Financial protection against serious illness, providing peace of mind when you need it most.",
  },
  {
    icon: Briefcase,
    title: "Disability Insurance",
    description: "Income replacement solutions to protect your earning power and lifestyle in case of disability.",
  },
  {
    icon: User,
    title: "Private Consultation",
    description: "Personalized one-on-one consultation services for complex insurance and financial planning needs.",
  },
]

export function ServicesSection() {
  return (
    <section id="services" className="py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            Our Services
          </h2>
          <p className="mx-auto max-w-2xl text-pretty text-lg text-muted-foreground">
            Comprehensive insurance and financial services from over 20 competing financial services companies, ensuring
            you get the best coverage at the best price.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <Card key={service.title} className="transition-all hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                  <service.icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-xl font-semibold text-card-foreground">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
