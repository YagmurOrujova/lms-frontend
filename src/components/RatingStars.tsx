import { Star } from 'lucide-react'

interface RatingStarsProps {
    value: number
    size?: string
}

function RatingStars({ value, size = 'w-4 h-4' }: RatingStarsProps) {
    const rounded = Math.round(value)

    return (
        <div className="flex items-center gap-0.5" aria-label={`Rating: ${value} out of 5`}>
            {[1, 2, 3, 4, 5].map((star) => (
                <Star
                    key={star}
                    className={`${size} ${star <= rounded ? 'text-accent' : 'text-base-content/20'}`}
                    fill={star <= rounded ? 'currentColor' : 'none'}
                />
            ))}
        </div>
    )
}

export default RatingStars