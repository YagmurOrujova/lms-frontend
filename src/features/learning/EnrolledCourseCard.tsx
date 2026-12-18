import { Link } from 'react-router'
import { CalendarDays, CirclePlay, Trophy } from 'lucide-react'
import { useGetCourseQuery, useGetProgressQuery } from '../api/apiSlice'
import ProgressBar from '../../components/ProgressBar'
import type { EnrollmentResponse } from '../../types'
import { formatDate } from '../../utils/format'
import { getCategoryIcon } from '../courses/courseUi'

interface EnrolledCourseCardProps {
    enrollment: EnrollmentResponse
}

function EnrolledCourseCard({ enrollment }: EnrolledCourseCardProps) {
    const { data: course } = useGetCourseQuery(enrollment.courseId)
    const { data: progress, isLoading } = useGetProgressQuery(enrollment.id)

    const Icon = getCategoryIcon(course?.categoryName ?? '')
    const isCompleted = enrollment.status === 'COMPLETED'
    const percentage = progress?.percentage ?? 0

    let buttonText = 'Start course'
    if (isCompleted) {
        buttonText = 'Review course'
    } else if (percentage > 0) {
        buttonText = 'Continue learning'
    }

    return (
        <article className="card bg-base-100/70 border border-base-content/5 overflow-hidden card-hover">
            <figure className="relative h-32 bg-linear-to-br from-primary/40 via-secondary/30 to-accent/25">
                <Icon className="w-12 h-12 text-white/90 drop-shadow-lg" />
                {course && (
                    <span className="badge badge-sm absolute top-3 left-3 bg-base-300/70 border-0">{course.categoryName}</span>
                )}
                <span
                    className={`badge badge-sm badge-soft absolute top-3 right-3 gap-1 ${
                        isCompleted ? 'badge-success' : 'badge-primary'
                    }`}
                >
          {isCompleted && <Trophy className="w-3 h-3" />}
                    {isCompleted ? 'Completed' : 'In progress'}
        </span>
            </figure>

            <div className="card-body gap-3">
                <h3 className="card-title text-lg leading-snug">{enrollment.courseTitle}</h3>
                {course && <p className="text-sm opacity-70">by {course.teacherName}</p>}

                {isLoading ? <div className="skeleton h-6 w-full"></div> : <ProgressBar value={percentage} />}

                {progress && (
                    <p className="text-xs opacity-60">
                        {progress.completedLessons} of {progress.totalLessons} lessons completed
                    </p>
                )}

                <div className="flex items-center gap-2 text-xs opacity-60">
                    <CalendarDays className="w-3 h-3" />
                    <span>Enrolled {formatDate(enrollment.enrolledAt)}</span>
                </div>

                <Link
                    to={`/learn/${enrollment.courseId}`}
                    className={`btn btn-sm mt-2 ${isCompleted ? 'btn-outline btn-primary' : 'btn-primary btn-glow'}`}
                >
                    <CirclePlay className="w-4 h-4" />
                    {buttonText}
                </Link>
            </div>
        </article>
    )
}

export default EnrolledCourseCard