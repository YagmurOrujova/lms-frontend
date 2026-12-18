import { useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useLocation } from 'react-router'
import { CircleCheck, CirclePlay, Infinity as InfinityIcon, Layers, LogIn, Sparkles, TrendingUp } from 'lucide-react'
import { useAppSelector } from '../../app/hooks'
import { useEnrollMutation, useGetStudentEnrollmentsQuery } from '../api/apiSlice'
import type { CourseResponse } from '../../types'
import { formatPrice } from '../../utils/format'
import { getErrorMessage } from '../../utils/apiError'
import { getCategoryIcon } from './courseUi'

interface EnrollCardProps {
    course: CourseResponse
    sectionCount: number
}

function EnrollCard({ course, sectionCount }: EnrollCardProps) {
    const { token, userId, role } = useAppSelector((state) => state.auth)
    const location = useLocation()

    const isStudent = role === 'STUDENT' && userId !== null
    const isOwner = role === 'TEACHER' && userId === course.teacherId

    const { data: enrollments, isLoading: enrollmentsLoading } = useGetStudentEnrollmentsQuery(userId ?? 0, {
        skip: !isStudent,
    })
    const [enroll, { isLoading: enrolling, error }] = useEnrollMutation()
    const [justEnrolled, setJustEnrolled] = useState(false)

    const isEnrolled = enrollments?.some((enrollment) => enrollment.courseId === course.id) ?? false
    const Icon = getCategoryIcon(course.categoryName)

    const handleEnroll = async () => {
        const result = await enroll(course.id)
        if ('data' in result) {
            setJustEnrolled(true)
        }
    }

    const features = [
        { icon: Layers, text: `${sectionCount} ${sectionCount === 1 ? 'section' : 'sections'}` },
        { icon: TrendingUp, text: 'Progress tracking lesson by lesson' },
        { icon: InfinityIcon, text: 'Learn at your own pace' },
    ]

    let action: ReactNode

    if (!token) {
        action = (
            <Link to="/login" state={{ from: location.pathname }} className="btn btn-primary btn-glow w-full">
                <LogIn className="w-4 h-4" />
                Log in to enroll
            </Link>
        )
    } else if (isStudent && enrollmentsLoading) {
        action = (
            <button className="btn w-full" disabled>
                <span className="loading loading-spinner loading-sm"></span>
            </button>
        )
    } else if (isStudent && isEnrolled) {
        action = (
            <>
                <div role="status" className="alert alert-success alert-soft">
                    <CircleCheck className="w-5 h-5" />
                    <span>{justEnrolled ? 'You are now enrolled!' : 'You are enrolled in this course'}</span>
                </div>
                <Link to={`/learn/${course.id}`} className="btn btn-primary btn-glow w-full">
                    <CirclePlay className="w-4 h-4" />
                    Go to course
                </Link>
            </>
        )
    } else if (isStudent) {
        action = (
            <>
                <button className="btn btn-primary btn-glow w-full" onClick={handleEnroll} disabled={enrolling}>
                    {enrolling ? <span className="loading loading-spinner loading-sm"></span> : <Sparkles className="w-4 h-4" />}
                    {course.price === 0 ? 'Enroll for free' : 'Enroll now'}
                </button>
                {error && (
                    <div role="alert" className="alert alert-error alert-soft">
                        <span>{getErrorMessage(error)}</span>
                    </div>
                )}
            </>
        )
    } else if (isOwner) {
        action = (
            <div role="status" className="alert alert-info alert-soft">
                <span>You are the teacher of this course</span>
            </div>
        )
    } else {
        action = (
            <div role="status" className="alert alert-soft">
                <span>Only students can enroll in courses</span>
            </div>
        )
    }

    return (
        <div className="card glass-panel overflow-hidden shadow-2xl">
            <figure className="h-40 bg-linear-to-br from-primary/40 via-secondary/30 to-accent/25">
                <Icon className="w-16 h-16 text-white/90 drop-shadow-lg" />
            </figure>

            <div className="card-body gap-4">
                <p className={`text-4xl font-extrabold ${course.price === 0 ? 'text-success' : 'text-primary'}`}>
                    {formatPrice(course.price)}
                </p>

                <div className="space-y-3">{action}</div>

                <div className="divider my-0"></div>

                <p className="font-semibold">This course includes</p>
                <ul className="space-y-2 text-sm">
                    {features.map(({ icon: FeatureIcon, text }) => (
                        <li key={text} className="flex items-center gap-3">
                            <FeatureIcon className="w-4 h-4 text-primary" />
                            <span className="opacity-80">{text}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

export default EnrollCard