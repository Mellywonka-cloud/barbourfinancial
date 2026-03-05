import { Card, CardContent } from "@/components/ui/card"
import { Award, Users, Presentation, TrendingUp } from "lucide-react"

const achievements = [
  {
    icon: Award,
    title: "Million Dollar Round Table",
    description: "First Met Life representative in Hamilton to receive this prestigious industry award",
  },
  {
    icon: Users,
    title: "IFBC Director",
    description: "Former director of the Independent Financial Brokers of Canada",
  },
  {
    icon: Presentation,
    title: "Education Summit",
    description: "Organized first-ever Education Summit, now attended by 1,300+ financial advisers annually",
  },
  {
    icon: TrendingUp,
    title: "30+ Years Experience",
    description: "Decades of proven expertise serving corporate and individual clients",
  },
]

const corporateClients = [
  "Boehringer Ingelheim",
  "Gennum Corporation",
  "Harris Steel",
  "Laidlaw",
  "PCL Packaging",
  "Pioneer Petroleums",
  "Shaklee Canada",
  "Westbury Inc.",
  "Zenon Environmental",
]

export function AboutSection() {
  return (
    <section id="about" className="bg-secondary py-20 md:py-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="mb-12 text-center">
          <h2 className="mb-4 text-balance text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            About Paul Barbour
          </h2>
          <p className="mx-auto max-w-3xl text-pretty text-lg text-muted-foreground">
            Well known as one of southern Ontario's top insurance and benefits consultants
          </p>
        </div>

        <div className="mx-auto mb-16 max-w-4xl">
          <Card className="border-none shadow-lg">
            <CardContent className="p-8 md:p-10">
              <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:text-lg">
                <p>
                  <span className="font-semibold text-foreground">Paul Barbour & Associates</span> is a
                  Burlington-based, independent brokerage firm, representing the interests of corporate clients,
                  professionals and individuals, while selecting and presenting only the choicest financial products and
                  services offered by over 20 competing financial services companies.
                </p>
                <p>
                  Paul Barbour began his career with{" "}
                  <span className="font-semibold text-foreground">Metropolitan Life Insurance of Hamilton</span>, a
                  company that at the time was the largest insurance company in the world. Paul quickly built a solid
                  reputation advising clients about Life Insurance, RRSPs, Investments, and Group Benefits Plans.
                </p>
                <p>
                  As a result of his outstanding performance and in-depth understanding of the insurance industry, Paul
                  has, on many occasions, accepted invitations to speak at insurance industry leadership conferences in
                  both Canada and the USA.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mb-16">
          <h3 className="mb-8 text-center text-2xl font-bold text-foreground md:text-3xl">Key Achievements</h3>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {achievements.map((achievement) => (
              <Card key={achievement.title}>
                <CardContent className="pt-6 text-center">
                  <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <achievement.icon className="h-6 w-6" />
                  </div>
                  <h4 className="mb-2 text-base font-semibold text-card-foreground">{achievement.title}</h4>
                  <p className="text-sm text-muted-foreground">{achievement.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-8 text-center text-2xl font-bold text-foreground md:text-3xl">
            Trusted by Leading Corporations
          </h3>
          <Card className="border-none shadow-lg">
            <CardContent className="p-8">
              <p className="mb-6 text-center text-muted-foreground">
                Honoured to count among our hundreds of valued clients, many of the most respected corporations in The
                Golden Horseshoe area:
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-center">
                {corporateClients.map((client) => (
                  <div key={client} className="rounded-lg bg-secondary px-4 py-2 text-sm font-medium text-foreground">
                    {client}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
