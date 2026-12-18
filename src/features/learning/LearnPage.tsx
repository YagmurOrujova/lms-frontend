import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router'
import { ArrowLeft, BookOpen, Lock, Trophy } from 'lucide-react'
import {
    useGetCompletedLessonsQuery,
    useGetCourseQuery,
    useGetCourseSectionsQuery,
    useGetLessonsBySectionsQuery,
    useGetProgressQuery,
} from '../api/apiSlice'
import NotFoundPage from '../../components/NotFoundPage'
import ProgressBar from '../../components/ProgressBar'
import { useCourseAccess } from '../courses/useCourseAccess'
import LessonSidebar from './LessonSidebar'
import LessonContent from './LessonContent'
import CompleteLessonActions from './CompleteLessonActions'
import CourseCompletedModal from './CourseCompletedModal'

function LearnPage() {
    const { courseId: courseIdParam } = useParams()
    const courseId = Number(courseIdParam)
    const invalidId = Number.isNaN(courseId)
    const [searchParams, setSearchParams] = useSearchParams()
    const [showCelebration, setShowCelebration] = useState(false)

    const { data: course, isLoading: courseLoading, isError } = useGetCourseQuery(courseId, { skip: invalidId })
    const { data: sections, isLoading: sectionsLoading } = useGetCourseSectionsQuery(courseId, { skip: invalidId })
    const { canViewLessons, enrollment, enrollmentsLoading } = useCourseAccess(course)

    const sectionIds = sections?.map((section) => section.id) ?? []
    const { data: lessons, isLoading: lessonsLoading } = useGetLessonsBySectionsQuery(sectionIds, {
        skip: !canViewLessons || sectionIds.length === 0,
    })
    const { data: completedLessonIds } = useGetCompletedLessonsQuery(enrollment?.id ?? 0, { skip: !enrollment })
    const { data: progress } = useGetProgressQuery(enrollment?.id ?? 0, { skip: !enrollment })

    if (courseLoading || sectionsLoading || enrollmentsLoading) {
        return (
            <div className="grid gap-6 lg:grid-cols-[320px_1fr]">
                <div className="skeleton h-96 rounded-box"></div>
                <div className="skeleton h-[32rem] rounded-box"></div>
            </div>
        )
    }

    if (invalidId || isError || !course) {
        return <NotFoundPage />
    }

    if (!canViewLessons) {
        return (
            <div className="max-w-lg mx-auto text-center py-16 space-y-4">
                <Lock className="w-14 h-14 mx-auto text-accent" />
                <h1 className="text-3xl font-extrabold">Lessons are locked</h1>
                <p className="opacity-80">Enroll in "{course.title}" to access all lessons and track your progress.</p>
                <Link to={`/courses/${course.id}`} className="btn btn-primary btn-glow">
                    Go to course page
                </Link>
            </div>
        )
    }

    const allLessons = lessons ?? []
    const completedIds = new Set(completedLessonIds ?? [])

    const requestedLessonId = Number(searchParams.get('lesson'))
    const currentLesson =
        allLessons.find((lesson) => lesson.id === requestedLessonId) ??
        allLessons.find((lesson) => !completedIds.has(lesson.id)) ??
        allLessons[0]

    const currentIndex = currentLesson ? allLessons.indexOf(currentLesson) : -1
    const previousLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : undefined
    const nextLesson = currentIndex >= 0 ? allLessons[currentIndex + 1] : undefined
    const currentSection = sections?.find((section) => section.id === currentLesson?.sectionId)

    const selectLesson = (lessonId: number) => {
        setSearchParams({ lesson: String(lessonId) })
        window.scrollTo({ top: 0, behavior: 'smooth' })
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
                <div className="space-y-2">
                    <Link to={`/courses/${course.id}`} className="btn btn-ghost btn-sm -ml-3">
                        <ArrowLeft className="w-4 h-4" />
                        Back to course
                    </Link>
                    <div className="flex flex-wrap items-center gap-3">
                        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">{course.title}</h1>
                        {enrollment?.status === 'COMPLETED' && (
                            <span className="badge badge-success badge-soft gap-1">
                <Trophy className="w-3 h-3" />
                Completed
              </span>
                        )}
                    </div>
                </div>
                {progress && (
                    <div className="w-full lg:w-80 space-y-1">
                        <ProgressBar value={progress.percentage} />
                        <p className="text-xs opacity-60">
                            {progress.completedLessons} of {progress.totalLessons} lessons completed
                        </p>
                    </div>
                )}
            </div>

            <div className="grid gap-6 lg:grid-cols-[320px_1fr] items-start">
                <LessonSidebar
                    sections={sections ?? []}
                    lessons={allLessons}
                    completedIds={completedIds}
                    currentLessonId={currentLesson?.id}
                    onSelect={selectLesson}
                />

                <div>
                    {lessonsLoading && <div className="skeleton h-[32rem] rounded-box"></div>}

                    {!lessonsLoading && currentLesson && (
                        <LessonContent
                            lesson={currentLesson}
                            section={currentSection}
                            isCompleted={completedIds.has(currentLesson.id)}
                            previousLesson={previousLesson}
                            nextLesson={nextLesson}
                            onSelect={selectLesson}
                            actions={
                                enrollment && (
                                    <CompleteLessonActions
                                        key={currentLesson.id}
                                        enrollmentId={enrollment.id}
                                        lessonId={currentLesson.id}
                                        isCompleted={completedIds.has(currentLesson.id)}
                                        nextLesson={nextLesson}
                                        onSelect={selectLesson}
                                        onCourseCompleted={() => setShowCelebration(true)}
                                    />
                                )
                            }
                        />
                    )}

                    {!lessonsLoading && !currentLesson && (
                        <div className="glass-panel rounded-box text-center py-16 space-y-3">
                            <BookOpen className="w-12 h-12 mx-auto opacity-40" />
                            <p className="text-lg font-semibold">No lessons yet</p>
                            <p className="text-sm opacity-70">The teacher has not added any lessons to this course yet.</p>
                        </div>
                    )}
                </div>
            </div>

            <CourseCompletedModal
                open={showCelebration}
                courseId={course.id}
                courseTitle={course.title}
                onClose={() => setShowCelebration(false)}
            />
        </div>
    )
}

export default LearnPage