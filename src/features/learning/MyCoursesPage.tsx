import { useState } from 'react'
import { Link } from 'react-router'
import { BookOpen, Compass, GraduationCap, TrendingUp, Trophy } from 'lucide-react'
import { useAppSelector } from '../../app/hooks'
import { useGetStudentEnrollmentsQuery } from '../api/apiSlice'
import EnrolledCourseCard from './EnrolledCourseCard'

type Tab = 'all' | 'active' | 'completed'

function MyCoursesPage() {
    const { userId, fullName } = useAppSelector((state) => state.auth)
    const [tab, setTab] = useState<Tab>('all')

    const { data: enrollments, isLoading, isError } = useGetStudentEnrollmentsQuery(userId ?? 0, {
        skip: userId === null,
    })

    const all = enrollments ?? []
    const activeCount = all.filter((enrollment) => enrollment.status === 'ACTIVE').length
    const completedCount = all.filter((enrollment) => enrollment.status === 'COMPLETED').length

    const visible = all.filter((enrollment) => {
        if (tab === 'active') {
            return enrollment.status === 'ACTIVE'
        }
        if (tab === 'completed') {
            return enrollment.status === 'COMPLETED'
        }
        return true
    })

    const firstName = fullName?.split(' ')[0] ?? 'there'

    const stats = [
        { icon: BookOpen, value: all.length, label: 'Enrolled' },
        { icon: TrendingUp, value: activeCount, label: 'In progress' },
        { icon: Trophy, value: completedCount, label: 'Completed' },
    ]

    const tabs: { value: Tab; label: string; count: number }[] = [
        { value: 'all', label: 'All', count: all.length },
        { value: 'active', label: 'In progress', count: activeCount },
        { value: 'completed', label: 'Completed', count: completedCount },
    ]

    return (
        <div className="space-y-8">
            <section className="relative overflow-hidden rounded-box glass-panel p-6 sm:p-10">
                <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/25 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-accent/15 blur-3xl"></div>

                <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="space-y-3">
            <span className="badge badge-soft badge-primary gap-1">
              <GraduationCap className="w-3 h-3" />
              My learning
            </span>
                        <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                            Welcome back, <span className="text-gradient">{firstName}</span>
                        </h1>
                        <p className="opacity-80">Pick up where you left off and keep growing.</p>
                    </div>

                    <div className="flex flex-wrap gap-3">
                        {stats.map(({ icon: Icon, value, label }) => (
                            <div key={label} className="flex items-center gap-3 rounded-box bg-base-100/60 px-4 py-3">
                <span className="grid place-items-center w-10 h-10 rounded-lg bg-primary/20 text-primary">
                  <Icon className="w-5 h-5" />
                </span>
                                <div>
                                    <p className="text-2xl font-extrabold leading-none">{value}</p>
                                    <p className="text-xs opacity-70">{label}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div role="tablist" className="tabs tabs-box w-fit bg-base-100/60">
                {tabs.map((item) => (
                    <button
                        key={item.value}
                        type="button"
                        role="tab"
                        className={`tab gap-2 ${tab === item.value ? 'tab-active' : ''}`}
                        onClick={() => setTab(item.value)}
                    >
                        {item.label}
                        <span className="badge badge-sm">{item.count}</span>
                    </button>
                ))}
            </div>

            {isError && (
                <div role="alert" className="alert alert-error alert-soft">
                    <span>Could not load your courses. Please try again in a minute.</span>
                </div>
            )}

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {isLoading &&
                    Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="skeleton h-96 rounded-box"></div>
                    ))}
                {visible.map((enrollment) => (
                    <EnrolledCourseCard key={enrollment.id} enrollment={enrollment} />
                ))}
            </div>

            {enrollments && all.length === 0 && (
                <div className="text-center py-16 space-y-4">
                    <Compass className="w-12 h-12 mx-auto opacity-40" />
                    <p className="text-lg font-semibold">You have not enrolled in any courses yet</p>
                    <p className="text-sm opacity-70">Explore the catalog and start learning something new today.</p>
                    <Link to="/" className="btn btn-primary btn-glow">
                        Browse courses
                    </Link>
                </div>
            )}

            {enrollments && all.length > 0 && visible.length === 0 && (
                <p className="text-center py-10 opacity-70">No courses in this list yet.</p>
            )}
        </div>
    )
}

export default MyCoursesPage