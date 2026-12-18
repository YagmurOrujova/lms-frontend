import { ChevronRight, CircleCheck } from 'lucide-react'
import { useCompleteLessonMutation } from '../api/apiSlice'
import type { LessonResponse } from '../../types'
import { getErrorMessage } from '../../utils/apiError'

interface CompleteLessonActionsProps {
    enrollmentId: number
    lessonId: number
    isCompleted: boolean
    nextLesson?: LessonResponse
    onSelect: (lessonId: number) => void
    onCourseCompleted: () => void
}

function CompleteLessonActions({
                                   enrollmentId,
                                   lessonId,
                                   isCompleted,
                                   nextLesson,
                                   onSelect,
                                   onCourseCompleted,
                               }: CompleteLessonActionsProps) {
    const [completeLesson, { isLoading, error }] = useCompleteLessonMutation()

    const handleComplete = async () => {
        const result = await completeLesson({ enrollmentId, lessonId })
        if (result.data?.percentage === 100) {
            onCourseCompleted()
        }
    }

    if (isCompleted) {
        return (
            <div className="flex flex-wrap items-center gap-3 rounded-box bg-success/10 p-4">
                <CircleCheck className="w-5 h-5 text-success" />
                <span className="flex-1 text-sm">Nice work! This lesson is completed.</span>
                {nextLesson && (
                    <button type="button" className="btn btn-primary btn-sm btn-glow" onClick={() => onSelect(nextLesson.id)}>
                        Next lesson
                        <ChevronRight className="w-4 h-4" />
                    </button>
                )}
            </div>
        )
    }

    return (
        <div className="space-y-3">
            <button
                type="button"
                className="btn btn-primary btn-glow w-full sm:w-auto"
                onClick={handleComplete}
                disabled={isLoading}
            >
                {isLoading ? <span className="loading loading-spinner loading-sm"></span> : <CircleCheck className="w-4 h-4" />}
                Mark as complete
            </button>
            {error && (
                <div role="alert" className="alert alert-error alert-soft">
                    <span>{getErrorMessage(error)}</span>
                </div>
            )}
        </div>
    )
}

export default CompleteLessonActions