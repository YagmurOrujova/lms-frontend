import { CircleCheck, MessageSquare } from 'lucide-react'
import { useAppSelector } from '../../app/hooks'
import { useGetCourseReviewsQuery } from '../api/apiSlice'
import RatingStars from '../../components/RatingStars'
import type { CourseResponse } from '../../types'
import { formatDate, getInitials } from '../../utils/format'
import { useCourseAccess } from './useCourseAccess'
import ReviewForm from './ReviewForm'

interface CourseReviewsProps {
    course: CourseResponse
}

function CourseReviews({ course }: CourseReviewsProps) {
    const userId = useAppSelector((state) => state.auth.userId)
    const { isStudent, isEnrolled } = useCourseAccess(course)
    const { data: reviews, isLoading, isError } = useGetCourseReviewsQuery(course.id)

    const total = reviews?.length ?? 0
    const distribution = [5, 4, 3, 2, 1].map((star) => ({
        star,
        count: reviews?.filter((review) => review.rating === star).length ?? 0,
    }))
    const sortedReviews = reviews ? [...reviews].sort((a, b) => b.createdAt.localeCompare(a.createdAt)) : []

    const hasReviewed = reviews?.some((review) => review.studentId === userId) ?? false
    const canWriteReview = isStudent && isEnrolled && reviews !== undefined && !hasReviewed

    return (
        <section className="glass-panel rounded-box p-6 sm:p-8 space-y-6">
            <h2 className="text-2xl font-extrabold">
                Student reviews<span className="text-accent">.</span>
            </h2>

            <div className="grid gap-6 sm:grid-cols-[auto_1fr] items-center rounded-box bg-base-100/60 p-5">
                <div className="space-y-2 text-center sm:pr-8 sm:border-r border-base-content/10">
                    <p className="text-5xl font-extrabold">{total > 0 ? course.averageRating.toFixed(1) : '–'}</p>
                    <div className="flex justify-center">
                        <RatingStars value={course.averageRating} size="w-5 h-5" />
                    </div>
                    <p className="text-sm opacity-70">
                        {total} {total === 1 ? 'review' : 'reviews'}
                    </p>
                </div>

                <div className="space-y-2">
                    {distribution.map(({ star, count }) => (
                        <div key={star} className="flex items-center gap-3 text-sm">
                            <span className="w-3 opacity-80">{star}</span>
                            <progress className="progress progress-accent flex-1" value={count} max={Math.max(total, 1)}></progress>
                            <span className="w-6 text-right opacity-70">{count}</span>
                        </div>
                    ))}
                </div>
            </div>

            {canWriteReview && <ReviewForm courseId={course.id} />}

            {isStudent && hasReviewed && (
                <div role="status" className="alert alert-success alert-soft">
                    <CircleCheck className="w-5 h-5" />
                    <span>Thank you for your review!</span>
                </div>
            )}

            {isLoading && <span className="loading loading-spinner"></span>}

            {isError && (
                <div role="alert" className="alert alert-error alert-soft">
                    <span>Could not load reviews.</span>
                </div>
            )}

            {reviews && reviews.length === 0 && (
                <div className="text-center py-8 space-y-2">
                    <MessageSquare className="w-10 h-10 mx-auto opacity-40" />
                    <p className="font-semibold">No reviews yet</p>
                    <p className="text-sm opacity-70">Enrolled students can be the first to share their experience.</p>
                </div>
            )}

            <div className="space-y-4">
                {sortedReviews.map((review) => (
                    <article key={review.id} className="rounded-box border border-base-content/10 bg-base-100/60 p-5 space-y-3">
                        <div className="flex items-center gap-3">
                            <div className="avatar avatar-placeholder">
                                <div className="w-10 rounded-full bg-primary/20 text-primary">
                                    <span className="text-sm font-bold">{getInitials(review.studentName)}</span>
                                </div>
                            </div>
                            <div className="flex-1">
                                <p className="font-semibold">{review.studentName}</p>
                                <p className="text-xs opacity-60">{formatDate(review.createdAt)}</p>
                            </div>
                            <RatingStars value={review.rating} />
                        </div>
                        {review.comment && <p className="leading-relaxed opacity-80">{review.comment}</p>}
                    </article>
                ))}
            </div>
        </section>
    )
}

export default CourseReviews