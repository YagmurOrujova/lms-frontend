import { Link, useParams } from 'react-router'
import { CalendarDays } from 'lucide-react'
import { useGetCourseQuery, useGetCourseSectionsQuery } from '../api/apiSlice'
import RatingStars from '../../components/RatingStars'
import NotFoundPage from '../../components/NotFoundPage'
import { formatDate, formatLevel, getInitials } from '../../utils/format'
import { getCategoryIcon, levelBadges } from './courseUi'
import { useCourseAccess } from './useCourseAccess'
import EnrollCard from './EnrollCard'
import CourseCurriculum from './CourseCurriculum'
import CourseReviews from './CourseReviews'

function CourseDetailPage() {
    const { id } = useParams()
    const courseId = Number(id)
    const invalidId = Number.isNaN(courseId)

    const { data: course, isLoading, isError } = useGetCourseQuery(courseId, { skip: invalidId })
    const { data: sections } = useGetCourseSectionsQuery(courseId, { skip: invalidId })
    const { canViewLessons } = useCourseAccess(course)

    if (isLoading) {
        return (
            <div className="space-y-8">
                <div className="skeleton h-72 rounded-box"></div>
                <div className="grid gap-8 lg:grid-cols-3">
                    <div className="skeleton h-64 rounded-box lg:col-span-2"></div>
                    <div className="skeleton h-96 rounded-box"></div>
                </div>
            </div>
        )
    }

    if (invalidId || isError || !course) {
        return <NotFoundPage />
    }

    const Icon = getCategoryIcon(course.categoryName)

    return (
        <div className="space-y-8">
            <div className="breadcrumbs text-sm">
                <ul>
                    <li>
                        <Link to="/" className="opacity-70 hover:opacity-100">
                            Courses
                        </Link>
                    </li>
                    <li className="opacity-70">{course.categoryName}</li>
                    <li className="text-primary">{course.title}</li>
                </ul>
            </div>

            <section className="relative overflow-hidden rounded-box glass-panel p-6 sm:p-10">
                <div className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-primary/25 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-32 left-1/3 w-80 h-80 rounded-full bg-accent/15 blur-3xl"></div>

                <div className="relative max-w-3xl space-y-5">
                    <div className="flex flex-wrap gap-2">
            <span className="badge badge-soft badge-primary gap-1">
              <Icon className="w-3 h-3" />
                {course.categoryName}
            </span>
                        <span className={`badge badge-soft ${levelBadges[course.level]}`}>{formatLevel(course.level)}</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-extrabold leading-tight tracking-tight">{course.title}</h1>

                    {course.description && <p className="text-lg opacity-80">{course.description}</p>}

                    <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
                        <div className="flex items-center gap-2">
                            <div className="avatar avatar-placeholder">
                                <div className="w-8 rounded-full bg-linear-to-br from-primary to-secondary text-white">
                                    <span className="text-xs font-bold">{getInitials(course.teacherName)}</span>
                                </div>
                            </div>
                            <span>
                Created by <span className="font-semibold text-primary">{course.teacherName}</span>
              </span>
                        </div>

                        <div className="flex items-center gap-2">
                            <RatingStars value={course.averageRating} />
                            <span className="opacity-80">
                {course.reviewCount > 0
                    ? `${course.averageRating.toFixed(1)} (${course.reviewCount} ${course.reviewCount === 1 ? 'review' : 'reviews'})`
                    : 'No reviews yet'}
              </span>
                        </div>

                        <div className="flex items-center gap-2 opacity-80">
                            <CalendarDays className="w-4 h-4" />
                            <span>Published {formatDate(course.createdAt)}</span>
                        </div>
                    </div>
                </div>
            </section>

            <div className="grid gap-8 lg:grid-cols-3 items-start">
                <div className="lg:col-span-2 space-y-8">
                    <section className="glass-panel rounded-box p-6 sm:p-8 space-y-3">
                        <h2 className="text-2xl font-extrabold">
                            About this course<span className="text-accent">.</span>
                        </h2>
                        <p className="leading-relaxed opacity-80">{course.description ?? 'No description yet.'}</p>
                    </section>

                    <CourseCurriculum sections={sections ?? []} canViewLessons={canViewLessons} />

                    <CourseReviews course={course} />
                </div>

                <div className="lg:sticky lg:top-24">
                    <EnrollCard course={course} sectionCount={sections?.length ?? 0} />
                </div>
            </div>
        </div>
    )
}

export default CourseDetailPage