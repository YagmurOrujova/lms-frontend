import type { ReactNode } from 'react'
import { ChevronLeft, ChevronRight, CircleCheck, CirclePlay } from 'lucide-react'
import type { LessonResponse, SectionResponse } from '../../types'
import { getEmbedUrl } from '../../utils/video'

interface LessonContentProps {
    lesson: LessonResponse
    section?: SectionResponse
    isCompleted: boolean
    previousLesson?: LessonResponse
    nextLesson?: LessonResponse
    onSelect: (lessonId: number) => void
    actions?: ReactNode
}

function LessonContent({
                           lesson,
                           section,
                           isCompleted,
                           previousLesson,
                           nextLesson,
                           onSelect,
                           actions,
                       }: LessonContentProps) {
    const embedUrl = getEmbedUrl(lesson.videoUrl)

    return (
        <article className="glass-panel rounded-box overflow-hidden">
            {embedUrl ? (
                <div className="aspect-video bg-black">
                    <iframe
                        src={embedUrl}
                        title={lesson.title}
                        className="w-full h-full"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            ) : (
                <div className="aspect-video grid place-items-center bg-linear-to-br from-primary/30 via-secondary/20 to-accent/20">
                    <div className="text-center space-y-2">
                        <CirclePlay className="w-16 h-16 mx-auto text-white/80" />
                        {lesson.videoUrl ? (
                            <a href={lesson.videoUrl} target="_blank" rel="noreferrer" className="link text-sm">
                                Open video in a new tab
                            </a>
                        ) : (
                            <p className="text-sm opacity-80">This lesson has no video</p>
                        )}
                    </div>
                </div>
            )}

            <div className="p-6 sm:p-8 space-y-5">
                <div className="space-y-2">
                    {section && (
                        <p className="text-sm font-semibold text-primary">
                            Section {String(section.orderIndex).padStart(2, '0')} · {section.title}
                        </p>
                    )}
                    <div className="flex flex-wrap items-center gap-3">
                        <h1 className="text-2xl sm:text-3xl font-extrabold">{lesson.title}</h1>
                        {isCompleted && (
                            <span className="badge badge-success badge-soft gap-1">
                <CircleCheck className="w-3 h-3" />
                Completed
              </span>
                        )}
                    </div>
                </div>

                <p className="whitespace-pre-line leading-relaxed opacity-80">
                    {lesson.content || 'No content for this lesson yet.'}
                </p>

                {actions}

                <div className="flex justify-between gap-3 pt-4 border-t border-base-content/10">
                    <button
                        type="button"
                        className="btn btn-ghost"
                        disabled={!previousLesson}
                        onClick={() => previousLesson && onSelect(previousLesson.id)}
                    >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                    </button>
                    <button
                        type="button"
                        className="btn btn-ghost"
                        disabled={!nextLesson}
                        onClick={() => nextLesson && onSelect(nextLesson.id)}
                    >
                        Next
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            </div>
        </article>
    )
}

export default LessonContent