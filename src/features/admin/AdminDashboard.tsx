import { BookOpen, GraduationCap, MessageSquare, ShieldCheck, Users } from 'lucide-react'
import { useGetAdminStatsQuery, useGetUsersQuery } from '../api/apiSlice'
import type { Role } from '../../types'
import { formatDate, getInitials } from '../../utils/format'
import { roleBadges, roleLabels } from './adminUi'
import UsersTable from './UsersTable'
import CategoriesManager from './CategoriesManager'

const roles: Role[] = ['STUDENT', 'TEACHER', 'ADMIN']

function AdminDashboard() {
    const { data: stats, isLoading: statsLoading, isError: statsError } = useGetAdminStatsQuery()
    const { data: users, isLoading: usersLoading } = useGetUsersQuery()

    const cards = [
        { icon: Users, label: 'Total users', value: stats?.totalUsers },
        { icon: BookOpen, label: 'Courses', value: stats?.totalCourses },
        { icon: GraduationCap, label: 'Enrollments', value: stats?.totalEnrollments },
        { icon: MessageSquare, label: 'Reviews', value: stats?.totalReviews },
    ]

    const totalUsers = users?.length ?? 0
    const roleCounts = roles.map((role) => {
        const count = users?.filter((user) => user.role === role).length ?? 0
        const percentage = totalUsers > 0 ? Math.round((count * 100) / totalUsers) : 0
        return { role, count, percentage }
    })

    const newestUsers = users ? [...users].sort((a, b) => b.createdAt.localeCompare(a.createdAt)).slice(0, 5) : []

    return (
        <div className="space-y-8">
            <section className="relative overflow-hidden rounded-box glass-panel p-6 sm:p-10">
                <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/25 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-accent/20 blur-3xl"></div>

                <div className="relative space-y-3">
          <span className="badge badge-soft badge-accent gap-1">
            <ShieldCheck className="w-3 h-3" />
            Admin panel
          </span>
                    <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                        Platform <span className="text-gradient">overview</span>
                    </h1>
                    <p className="opacity-80">Monitor users, courses and activity across the platform.</p>
                </div>
            </section>

            {statsError && (
                <div role="alert" className="alert alert-error alert-soft">
                    <span>Could not load statistics. Please try again in a minute.</span>
                </div>
            )}

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {cards.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="glass-panel rounded-box p-6 space-y-4 card-hover">
            <span className="grid place-items-center w-12 h-12 rounded-box bg-linear-to-br from-primary/40 to-accent/30 text-white">
              <Icon className="w-6 h-6" />
            </span>
                        <div>
                            {statsLoading ? (
                                <div className="skeleton h-9 w-16"></div>
                            ) : (
                                <p className="text-4xl font-extrabold leading-none">{value ?? 0}</p>
                            )}
                            <p className="mt-2 text-sm opacity-70">{label}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <section className="glass-panel rounded-box p-6 space-y-5">
                    <h2 className="text-xl font-extrabold">
                        Users by role<span className="text-accent">.</span>
                    </h2>
                    {usersLoading && <div className="skeleton h-32 w-full"></div>}
                    {users && (
                        <div className="space-y-4">
                            {roleCounts.map(({ role, count, percentage }) => (
                                <div key={role} className="space-y-1">
                                    <div className="flex justify-between text-sm">
                                        <span>{roleLabels[role]}</span>
                                        <span className="opacity-70">
                      {count} ({percentage}%)
                    </span>
                                    </div>
                                    <div className="h-2 w-full overflow-hidden rounded-full bg-base-content/10">
                                        <div
                                            className="h-full rounded-full bg-linear-to-r from-primary to-accent transition-all duration-500"
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </section>

                <section className="glass-panel rounded-box p-6 space-y-5">
                    <h2 className="text-xl font-extrabold">
                        Newest users<span className="text-accent">.</span>
                    </h2>
                    {usersLoading && <div className="skeleton h-32 w-full"></div>}
                    <ul className="space-y-3">
                        {newestUsers.map((user) => (
                            <li key={user.id} className="flex items-center gap-3">
                                <div className="avatar avatar-placeholder">
                                    <div className="w-10 rounded-full bg-primary/20 text-primary">
                                        <span className="text-sm font-bold">{getInitials(user.fullName)}</span>
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="font-semibold truncate">{user.fullName}</p>
                                    <p className="text-xs opacity-60 truncate">{user.email}</p>
                                </div>
                                <div className="text-right space-y-1">
                                    <span className={`badge badge-soft badge-xs ${roleBadges[user.role]}`}>{user.role}</span>
                                    <p className="text-xs opacity-60">{formatDate(user.createdAt)}</p>
                                </div>
                            </li>
                        ))}
                    </ul>
                </section>
            </div>

            <UsersTable />

            <CategoriesManager />
        </div>
    )
}

export default AdminDashboard