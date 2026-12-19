import { useState } from 'react'
import { Plus, Video } from 'lucide-react'
import type { LessonResponse, SectionResponse } from '../../types'
import AddLessonForm from './AddLessonForm'

interface SectionEditorProps {
    section: SectionResponse
    lessons: LessonResponse[]
}

function SectionEditor({ section, lessons }: SectionEditorProps) {
    const [isAdding, setIsAdding] = useState(false)

    return (
        <div className="glass-panel rounded-box p-5 space-y-4">
            <div className="flex items-center gap-3">
                <span className="font-mono text-sm text-primary">{String(section.orderIndex).padStart(2, '0')}</span>
                <h3 className="flex-1 text-lg font-semibold">{section.title}</h3>
                <span className="badge badge-soft badge-sm">
          {lessons.length} {lessons.length === 1 ? 'lesson' : 'lessons'}
        </span>
            </div>

            {lessons.length === 0 && !isAdding && <p className="text-sm opacity-60">No lessons in this section yet.</p>}

            {lessons.length > 0 && (
                <ul className="space-y-2">
                    {lessons.map((lesson) => (
                        <li key={lesson.id} className="flex items-start gap-3 rounded-lg bg-base-100/60 px-4 py-3">
              <span className="mt-0.5 font-mono text-xs opacity-60">
                {section.orderIndex}.{lesson.orderIndex}
              </span>
                            <div className="flex-1 min-w-0">
                                <p className="font-medium">{lesson.title}</p>
                                {lesson.content && <p className="text-xs opacity-60 line-clamp-1">{lesson.content}</p>}
                            </div>
                            {lesson.videoUrl && <Video className="w-4 h-4 shrink-0 text-primary" />}
                        </li>
                    ))}
                </ul>
            )}

            {isAdding ? (
                <AddLessonForm sectionId={section.id} onClose={() => setIsAdding(false)} />
            ) : (
                <button type="button" className="btn btn-ghost btn-sm text-primary" onClick={() => setIsAdding(true)}>
                    <Plus className="w-4 h-4" />
                    Add lesson
                </button>
            )}
        </div>
    )
}

export default SectionEditor