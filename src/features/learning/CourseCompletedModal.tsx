import { Link } from 'react-router'
import { Star, Trophy } from 'lucide-react'

interface CourseCompletedModalProps {
    open: boolean
    courseId: number
    courseTitle: string
    onClose: () => void
}

function CourseCompletedModal({ open, courseId, courseTitle, onClose }: CourseCompletedModalProps) {
    return (
        <div className={`modal ${open ? 'modal-open' : ''}`} role="dialog" aria-modal="true">
            <div className="modal-box bg-base-100 border border-base-content/10 shadow-2xl relative overflow-hidden text-center">
                <div className="pointer-events-none absolute -top-16 -left-16 w-48 h-48 rounded-full bg-primary/30 blur-3xl"></div>
                <div className="pointer-events-none absolute -bottom-16 -right-16 w-48 h-48 rounded-full bg-accent/25 blur-3xl"></div>

                <div className="relative space-y-4 py-4">
                    <div className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-linear-to-br from-primary to-accent text-white shadow-lg shadow-primary/40 animate-bounce">
                        <Trophy className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-extrabold">
                        Congratulations<span className="text-accent">!</span>
                    </h2>
                    <p className="opacity-80">
                        You have completed <span className="font-semibold text-primary">{courseTitle}</span>. Great job!
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
                        <Link to={`/courses/${courseId}`} className="btn btn-primary btn-glow">
                            <Star className="w-4 h-4" />
                            Leave a review
                        </Link>
                        <Link to="/my-courses" className="btn btn-ghost">
                            Back to My Courses
                        </Link>
                    </div>
                </div>
            </div>
            <button type="button" className="modal-backdrop bg-black/60" onClick={onClose} aria-label="Close"></button>
        </div>
    )
}

export default CourseCompletedModal