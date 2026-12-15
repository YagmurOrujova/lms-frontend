import type { ReactNode } from 'react'
import { BookOpen, Star, TrendingUp } from 'lucide-react'
import Logo from './Logo'

interface AuthShellProps {
    title: string
    subtitle: string
    children: ReactNode
}

const features = [
    { icon: BookOpen, text: 'Structured courses with sections and lessons' },
    { icon: TrendingUp, text: 'Track your progress lesson by lesson' },
    { icon: Star, text: 'Rate courses and read honest reviews' },
]

function AuthShell({ title, subtitle, children }: AuthShellProps) {
    return (
        <div className="max-w-5xl mx-auto grid lg:grid-cols-2 rounded-box overflow-hidden glass-panel shadow-2xl">
            {/* Sol: tanıtım hissəsi (yalnız böyük ekranda) */}
            <div className="hidden lg:flex flex-col justify-between gap-10 p-10 bg-linear-to-br from-primary/25 via-secondary/15 to-accent/15">
                <Logo />

                <div className="space-y-6">
                    <h2 className="text-4xl font-extrabold leading-tight">
                        Learn without <span className="text-gradient">limits</span>
                    </h2>
                    <p className="opacity-80">
                        One platform for teachers who create courses and students who want to grow.
                    </p>
                    <ul className="space-y-3">
                        {features.map(({ icon: Icon, text }) => (
                            <li key={text} className="flex items-center gap-3">
                <span className="grid place-items-center w-9 h-9 rounded-lg bg-primary/20 text-primary">
                  <Icon className="w-5 h-5" />
                </span>
                                <span className="text-sm">{text}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <p className="text-xs opacity-60">© 2026 LMS Online Course Platform</p>
            </div>

            {/* Sağ: forma */}
            <div className="p-8 sm:p-10 bg-base-100/60">
                <h1 className="text-3xl font-extrabold">
                    {title}
                    <span className="text-accent">.</span>
                </h1>
                <p className="mt-1 text-sm opacity-70">{subtitle}</p>
                <div className="mt-6">{children}</div>
            </div>
        </div>
    )
}

export default AuthShell