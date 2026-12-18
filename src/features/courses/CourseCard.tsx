import { Link } from 'react-router'
import RatingStars from '../../components/RatingStars'
import type { CourseResponse } from '../../types'
import { formatLevel, formatPrice, getInitials } from '../../utils/format'
import { getCategoryIcon, levelBadges } from './courseUi'

interface CourseCardProps {
    course: CourseResponse
}

function CourseCard({ course }: CourseCardProps) {
    const Icon = getCategoryIcon(course.categoryName)

    return (
        <Link
            to={`/courses/${course.id}`}
            className="card bg-base-100/70 border border-base-content/5 overflow-hidden card-hover group"
        >
            <figure className="relative h-36 bg-linear-to-br from-primary/40 via-secondary/30 to-accent/25">
                <Icon className="w-14 h-14 text-white/90 drop-shadow-lg transition-transform duration-300 group-hover:scale-110" />
                <span className="badge badge-sm absolute top-3 left-3 bg-base-300/70 border-0">{course.categoryName}</span>
                <span className={`badge badge-sm badge-soft absolute top-3 right-3 ${levelBadges[course.level]}`}>
          {formatLevel(course.level)}
        </span>
            </figure>

            <div className="card-body gap-3">
                <h3 className="card-title text-lg leading-snug transition-colors group-hover:text-primary">
                    {course.title}
                </h3>
                <p className="text-sm opacity-70 line-clamp-2">{course.description}</p>

                <div className="flex items-center gap-2 text-sm">
                    <div className="avatar avatar-placeholder">
                        <div className="w-7 rounded-full bg-primary/20 text-primary">
                            <span className="text-xs font-bold">{getInitials(course.teacherName)}</span>
                        </div>
                    </div>
                    <span className="opacity-80">{course.teacherName}</span>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-base-content/10">
                    <div className="flex items-center gap-2">
                        <RatingStars value={course.averageRating} />
                        <span className="text-xs opacity-60">
              {course.reviewCount > 0
                  ? `${course.averageRating.toFixed(1)} (${course.reviewCount})`
                  : 'No reviews'}
            </span>
                    </div>
                    <span className={`font-extrabold ${course.price === 0 ? 'text-success' : 'text-primary'}`}>
            {formatPrice(course.price)}
          </span>
                </div>
            </div>
        </Link>
    )
}

export default CourseCard