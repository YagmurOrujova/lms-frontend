import { Link, useParams } from 'react-router'
import { ArrowLeft, CirclePlay, Eye } from 'lucide-react'
import { useAppSelector } from '../../app/hooks'
import { useGetCourseQuery, useGetCourseSectionsQuery, useGetLessonsBySectionsQuery } from '../api/apiSlice'
import NotFoundPage from '../../components/NotFoundPage'
import ForbiddenPage from '../../components/ForbiddenPage'
import { formatLevel, formatPrice } from '../../utils/format'
import { getCategoryIcon, levelBadges } from '../courses/courseUi'
import SectionEditor from './SectionEditor'
import AddSectionForm from './AddSectionForm'

function ManageCoursePage() {
    const { id } = useParams()
    const courseId = Number(id)
    const invalidId = Number.isNaN(courseId)
    const userId = useAppSelector((state) => state.auth.userId)

    const { data: course, isLoading, isError } = useGetCourseQuery(courseId, { skip: invalidId })
    const { data: sections, isLoading: sectionsLoading } = useGetCourseSectionsQuery(courseId, { skip: invalidId })

    const isOwner = course !== undefined && course.teacherId === userId
    const sectionIds = sections?.map((section) => section.id) ?? []
    const { data: lessons } = useGetLessonsBySectionsQuery(sectionIds, {
        skip: !isOwner || sectionIds.length === 0,
    })

    if (isLoading || sectionsLoading) {
        return (
            <div className="space-y-6">
                <div className="skeleton h-40 rounded-box"></div>
                <div className="skeleton h-64 rounded-box"></div>
            </div>
        )
    }

    if (invalidId || isError || !course) {
        return <NotFoundPage />
    }

    if (!isOwner) {
        return <ForbiddenPage />
    }

    const allSections = sections ?? []
    const allLessons = lessons ?? []
    const Icon = getCategoryIcon(course.categoryName)

    return (
        <div className="space-y-8">
            <Link to="/teacher" className="btn btn-ghost btn-sm -ml-3">
                <ArrowLeft className="w-4 h-4" />
                Back to teacher panel
            </Link>

            <section className="relative overflow-hidden rounded-box glass-panel p-6 sm:p-8">
                <div className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-primary/25 blur-3xl"></div>

                <div className="relative flex flex-col gap-6 md:flex-row md:items-center">
          <span className="grid place-items-center w-16 h-16 shrink-0 rounded-box bg-linear-to-br from-primary/50 via-secondary/40 to-accent/30">
            <Icon className="w-8 h-8 text-white" />
          </span>

                    <div className="flex-1 space-y-2">
                        <div className="flex flex-wrap gap-2">
                            <span className="badge badge-soft badge-primary badge-sm">{course.categoryName}</span>
                            <span className={`badge badge-soft badge-sm ${levelBadges[course.level]}`}>
                {formatLevel(course.level)}
              </span>
                            <span className="badge badge-soft badge-sm">{formatPrice(course.price)}</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">{course.title}</h1>
                        <p className="text-sm opacity-70">
                            {allSections.length} {allSections.length === 1 ? 'section' : 'sections'} · {allLessons.length}{' '}
                            {allLessons.length === 1 ? 'lesson' : 'lessons'}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                        <Link to={`/courses/${course.id}`} className="btn btn-ghost btn-sm">
                            <Eye className="w-4 h-4" />
                            Course page
                        </Link>
                        <Link to={`/learn/${course.id}`} className="btn btn-primary btn-sm">
                            <CirclePlay className="w-4 h-4" />
                            Preview lessons
                        </Link>
                    </div>
                </div>
            </section>

            <section className="space-y-4">
                <h2 className="text-2xl font-extrabold">
                    Curriculum<span className="text-accent">.</span>
                </h2>

                {allSections.length === 0 && (
                    <p className="opacity-70">Your course has no sections yet. Start by adding the first one below.</p>
                )}

                {allSections.map((section) => (
                    <SectionEditor
                        key={section.id}
                        section={section}
                        lessons={allLessons.filter((lesson) => lesson.sectionId === section.id)}
                    />
                ))}

                <AddSectionForm courseId={course.id} />
            </section>
        </div>
    )
}

export default ManageCoursePage