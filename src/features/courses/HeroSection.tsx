import { BookOpen, Gift, LayoutGrid, Sparkles } from 'lucide-react'

interface HeroSectionProps {
    courseCount: number
    categoryCount: number
    freeCount: number
}

function HeroSection({ courseCount, categoryCount, freeCount }: HeroSectionProps) {
    const stats = [
        { icon: BookOpen, value: courseCount, label: 'Courses' },
        { icon: LayoutGrid, value: categoryCount, label: 'Categories' },
        { icon: Gift, value: freeCount, label: 'Free courses' },
    ]

    return (
        <section className="relative overflow-hidden rounded-box glass-panel px-6 py-14 sm:px-12 sm:py-20 text-center">
            <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/30 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-accent/20 blur-3xl" />

            <div className="relative">
        <span className="badge badge-soft badge-primary gap-1 mb-5">
          <Sparkles className="w-3 h-3" />
          Start learning today
        </span>

                <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight tracking-tight">
                    Learn new skills,
                    <br />
                    <span className="text-gradient">grow without limits</span>
                </h1>

                <p className="mt-5 max-w-2xl mx-auto text-base sm:text-lg opacity-80">
                    Explore courses from expert teachers in programming, design, business and more. Learn at your
                    own pace and track your progress lesson by lesson.
                </p>

                <div className="mt-10 flex flex-wrap justify-center gap-4">
                    {stats.map(({ icon: Icon, value, label }) => (
                        <div key={label} className="flex items-center gap-3 rounded-box bg-base-100/60 px-5 py-3">
              <span className="grid place-items-center w-10 h-10 rounded-lg bg-primary/20 text-primary">
                <Icon className="w-5 h-5" />
              </span>
                            <div className="text-left">
                                <p className="text-2xl font-extrabold leading-none">{value}</p>
                                <p className="text-xs opacity-70">{label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default HeroSection