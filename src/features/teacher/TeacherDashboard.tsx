import { Link } from 'react-router'
import { BookOpen, Eye, MessageSquare, Plus, Presentation, Settings, Star } from 'lucide-react'
import { useAppSelector } from '../../app/hooks'
import { useGetCoursesQuery } from '../api/apiSlice'
import RatingStars from '../../components/RatingStars'
import { formatDate, formatLevel, formatPrice } from '../../utils/format'
import { getCategoryIcon, levelBadges } from '../courses/courseUi'

function TeacherDashboard() {
    const { userId, fullName } = useAppSelector((state) => state.auth)
    const { data: courses, isLoading, isError } = useGetCoursesQuery({})

    const myCourses = courses?.filter((course) => course.teacherId === userId) ?? []
    const totalReviews = myCourses.reduce((sum, course) => sum + course.reviewCount, 0)
    const ratedCourses = myCourses.filter((course) => course.reviewCount > 0)
    const averageRating =
        ratedCourses.length > 0
            ? ratedCourses.reduce((sum, course) => sum + course.averageRating, 0) / ratedCourses.length
            : 0

    const firstName = fullName?.split(' ')[0] ?? 'there'

    const stats = [
        { icon: BookOpen, value: String(myCourses.length), label: 'Courses' },
        { icon: MessageSquare, value: String(totalReviews), label: 'Reviews' },
        { icon: Star, value: averageRating > 0 ? averageRating.toFixed(1) : '–', label: 'Avg. rating' },
    ]

    return (
        <div className="space-y-8">
            <section className="relative overflow-hidden rounded-box glass-panel p-6 sm:p-10">
                <div className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-primary/25 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-24 -right-24 w-80 h-80 rounded-full bg-accent/15 blur-3xl"></div>

                <div className="relative space-y-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                        <div className="space-y-3">
              <span className="badge badge-soft badge-primary gap-1">
                <Presentation className="w-3 h-3" />
                Teacher panel
              </span>
                            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
                                Hello, <span className="text-gradient">{firstName}</span>
                            </h1>
                            <p className="opacity-80">Create courses, add sections and lessons, and follow your students' feedback.</p>
                        </div>
                        <Link to="/teacher/courses/new" className="btn btn-primary btn-glow shrink-0">
                            <Plus className="w-4 h-4" />
                            Create course
                        </Link>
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

            <section className="space-y-4">
                <div className="flex items-end justify-between gap-4">
                    <h2 className="text-2xl font-extrabold">
                        My courses<span className="text-accent">.</span>
                    </h2>
                    <span className="text-sm opacity-70">
            {myCourses.length} {myCourses.length === 1 ? 'course' : 'courses'}
          </span>
                </div>

                {isError && (
                    <div role="alert" className="alert alert-error alert-soft">
                        <span>Could not load your courses. Please try again in a minute.</span>
                    </div>
                )}

                {isLoading && (
                    <div className="space-y-3">
                        {Array.from({ length: 3 }).map((_, index) => (
                            <div key={index} className="skeleton h-24 rounded-box"></div>
                        ))}
                    </div>
                )}

                {courses && myCourses.length === 0 && (
                    <div className="glass-panel rounded-box text-center py-16 space-y-4">
                        <BookOpen className="w-12 h-12 mx-auto opacity-40" />
                        <p className="text-lg font-semibold">You have not created any courses yet</p>
                        <p className="text-sm opacity-70">Share your knowledge: create your first course in a minute.</p>
                        <Link to="/teacher/courses/new" className="btn btn-primary btn-glow">
                            <Plus className="w-4 h-4" />
                            Create your first course
                        </Link>
                    </div>
                )}

                {myCourses.length > 0 && (
                    <div className="glass-panel rounded-box divide-y divide-base-content/10">
                        {myCourses.map((course) => {
                            const Icon = getCategoryIcon(course.categoryName)

                            return (
                                <div key={course.id} className="flex flex-col gap-4 p-4 sm:p-5 md:flex-row md:items-center">
                                    <div className="flex flex-1 items-center gap-4 min-w-0">
                    <span className="grid place-items-center w-14 h-14 shrink-0 rounded-box bg-linear-to-br from-primary/40 via-secondary/30 to-accent/25">
                      <Icon className="w-6 h-6 text-white" />
                    </span>
                                        <div className="min-w-0 space-y-1">
                                            <p className="font-semibold truncate">{course.title}</p>
                                            <div className="flex flex-wrap items-center gap-2 text-xs opacity-80">
                                                <span>{course.categoryName}</span>
                                                <span className={`badge badge-xs badge-soft ${levelBadges[course.level]}`}>
                          {formatLevel(course.level)}
                        </span>
                                                <span className="opacity-70">{formatDate(course.createdAt)}</span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center justify-between gap-6 md:justify-end">
                                        <div className="flex items-center gap-2 text-sm">
                                            <RatingStars value={course.averageRating} />
                                            <span className="text-xs opacity-60">
                        {course.reviewCount > 0
                            ? `${course.averageRating.toFixed(1)} (${course.reviewCount})`
                            : 'No reviews'}
                      </span>
                                        </div>
                                        <span
                                            className={`w-16 text-right font-extrabold ${course.price === 0 ? 'text-success' : 'text-primary'}`}
                                        >
                      {formatPrice(course.price)}
                    </span>
                                    </div>

                                    <div className="flex gap-2">
                                        <Link to={`/courses/${course.id}`} className="btn btn-ghost btn-sm">
                                            <Eye className="w-4 h-4" />
                                            View
                                        </Link>
                                        <Link to={`/teacher/courses/${course.id}`} className="btn btn-primary btn-sm">
                                            <Settings className="w-4 h-4" />
                                            Manage
                                        </Link>
                                    </div>
                                </div>
                            )
                        })}
                    </div>
                )}
            </section>
        </div>
    )
}

export default TeacherDashboard