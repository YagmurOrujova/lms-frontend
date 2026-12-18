import { Circle, CircleCheck } from 'lucide-react'
import type { LessonResponse, SectionResponse } from '../../types'

interface LessonSidebarProps {
    sections: SectionResponse[]
    lessons: LessonResponse[]
    completedIds: Set<number>
    currentLessonId?: number
    onSelect: (lessonId: number) => void
}

function LessonSidebar({ sections, lessons, completedIds, currentLessonId, onSelect }: LessonSidebarProps) {
    return (
        <aside className="glass-panel rounded-box p-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-8rem)] lg:overflow-y-auto">
            <p className="px-2 pb-3 font-semibold">Course content</p>

            {sections.map((section) => {
                const sectionLessons = lessons.filter((lesson) => lesson.sectionId === section.id)
                const doneCount = sectionLessons.filter((lesson) => completedIds.has(lesson.id)).length

                return (
                    <div key={section.id} className="mb-4">
                        <div className="flex items-center justify-between gap-2 px-2 py-1 text-xs uppercase tracking-wide opacity-60">
              <span className="truncate">
                {String(section.orderIndex).padStart(2, '0')} · {section.title}
              </span>
                            <span className="shrink-0">
                {doneCount}/{sectionLessons.length}
              </span>
                        </div>

                        <ul className="mt-1 space-y-1">
                            {sectionLessons.map((lesson) => {
                                const isActive = lesson.id === currentLessonId
                                const isCompleted = completedIds.has(lesson.id)

                                return (
                                    <li key={lesson.id}>
                                        <button
                                            type="button"
                                            onClick={() => onSelect(lesson.id)}
                                            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm transition-colors ${
                                                isActive ? 'bg-primary/15 font-semibold text-primary' : 'hover:bg-base-content/5'
                                            }`}
                                        >
                                            {isCompleted ? (
                                                <CircleCheck className="w-4 h-4 shrink-0 text-success" />
                                            ) : (
                                                <Circle className="w-4 h-4 shrink-0 opacity-40" />
                                            )}
                                            <span className="line-clamp-2">{lesson.title}</span>
                                        </button>
                                    </li>
                                )
                            })}
                        </ul>
                    </div>
                )
            })}
        </aside>
    )
}

export default LessonSidebar