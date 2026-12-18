import { useState } from 'react'
import type { FormEvent } from 'react'
import { Send, Star } from 'lucide-react'
import { useCreateReviewMutation } from '../api/apiSlice'
import { getErrorMessage, getFieldErrors } from '../../utils/apiError'

const ratingLabels = ['', 'Terrible', 'Poor', 'Average', 'Good', 'Excellent']
const MAX_COMMENT_LENGTH = 1000

interface ReviewFormProps {
    courseId: number
}

function ReviewForm({ courseId }: ReviewFormProps) {
    const [rating, setRating] = useState(0)
    const [hovered, setHovered] = useState(0)
    const [comment, setComment] = useState('')

    const [createReview, { isLoading, error }] = useCreateReviewMutation()

    const fieldErrors = getFieldErrors(error)
    const hasFieldErrors = Object.keys(fieldErrors).length > 0
    const shownRating = hovered || rating

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        if (rating === 0) {
            return
        }
        await createReview({ courseId, body: { rating, comment: comment.trim() } })
    }

    return (
        <form onSubmit={handleSubmit} className="rounded-box border border-primary/30 bg-primary/5 p-5 space-y-4">
            <div>
                <p className="font-semibold">Share your experience</p>
                <p className="text-sm opacity-70">How would you rate this course?</p>
            </div>

            <div className="flex items-center gap-3">
                <div className="flex gap-1" onMouseLeave={() => setHovered(0)}>
                    {[1, 2, 3, 4, 5].map((star) => (
                        <button
                            key={star}
                            type="button"
                            className="transition-transform hover:scale-110"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHovered(star)}
                            aria-label={`${star} ${star === 1 ? 'star' : 'stars'}`}
                        >
                            <Star
                                className={`w-8 h-8 ${star <= shownRating ? 'text-accent' : 'text-base-content/20'}`}
                                fill={star <= shownRating ? 'currentColor' : 'none'}
                            />
                        </button>
                    ))}
                </div>
                <span className="text-sm font-semibold text-accent">{ratingLabels[shownRating]}</span>
            </div>
            {fieldErrors.rating && <p className="text-sm text-error">{fieldErrors.rating}</p>}

            <fieldset className="fieldset">
                <legend className="fieldset-legend">Your review (optional)</legend>
                <textarea
                    className={`textarea w-full h-28 ${fieldErrors.comment ? 'textarea-error' : ''}`}
                    placeholder="What did you like? What could be better?"
                    maxLength={MAX_COMMENT_LENGTH}
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                ></textarea>
                <p className="label w-full justify-between">
                    <span className="text-error">{fieldErrors.comment}</span>
                    <span>
            {comment.length}/{MAX_COMMENT_LENGTH}
          </span>
                </p>
            </fieldset>

            {error && !hasFieldErrors && (
                <div role="alert" className="alert alert-error alert-soft">
                    <span>{getErrorMessage(error)}</span>
                </div>
            )}

            <button type="submit" className="btn btn-primary btn-glow" disabled={rating === 0 || isLoading}>
                {isLoading ? <span className="loading loading-spinner loading-sm"></span> : <Send className="w-4 h-4" />}
                Submit review
            </button>
        </form>
    )
}

export default ReviewForm