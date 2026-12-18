import { CirclePlay, Lock } from 'lucide-react'
import { useGetSectionLessonsQuery } from '../api/apiSlice'
import type { SectionResponse } from '../../types'

interface SectionItemProps {
    section: SectionResponse
    canViewLessons: boolean
}

function SectionItem({ section, canViewLessons }: SectionItemProps) {
    const { data: lessons, isLoading } = useGetSectionLessonsQuery(section.id, { skip: !canViewLessons })
    const number = String(section.orderIndex).padStart(2, '0')

    if (!canViewLessons) {
        return (
            <div className="flex items-center gap-4 rounded-box border border-base-content/10 bg-base-100/60 px-5 py-4">
                <span className="font-mono text-sm text-primary">{number}</span>
                <span className="flex-1 font-semibold">{section.title}</span>
                <Lock className="w-4 h-4 opacity-50" />
            </div>
        )
    }

    return (
        <div className="collapse collapse-arrow rounded-box border border-base-content/10 bg-base-100/60">
            <input type="checkbox" aria-label={`Show lessons of ${section.title}`} />
            <div className="collapse-title flex items-center gap-4">
                <span className="font-mono text-sm text-primary">{number}</span>
                <span className="flex-1 font-semibold">{section.title}</span>
                {lessons && (
                    <span className="text-xs opacity-60">
            {lessons.length} {lessons.length === 1 ? 'lesson' : 'lessons'}
          </span>
                )}
            </div>
            <div className="collapse-content">
                {isLoading && <span className="loading loading-spinner loading-sm"></span>}
                {lessons && lessons.length === 0 && <p className="text-sm opacity-60">No lessons yet</p>}
                <ul className="space-y-1">
                    {lessons?.map((lesson) => (
                        <li key={lesson.id} className="flex items-center gap-3 rounded-lg px-3 py-2 hover:bg-base-content/5">
                            <CirclePlay className="w-4 h-4 text-primary" />
                            <span className="text-sm">{lesson.title}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

interface CourseCurriculumProps {
    sections: SectionResponse[]
    canViewLessons: boolean
}

function CourseCurriculum({ sections, canViewLessons }: CourseCurriculumProps) {
    return (
        <section className="glass-panel rounded-box p-6 sm:p-8 space-y-5">
            <div className="flex items-end justify-between gap-4">
                <h2 className="text-2xl font-extrabold">
                    Course content<span className="text-accent">.</span>
                </h2>
                <span className="text-sm opacity-70">
          {sections.length} {sections.length === 1 ? 'section' : 'sections'}
        </span>
            </div>

            {!canViewLessons && sections.length > 0 && (
                <div role="status" className="alert alert-soft">
                    <Lock className="w-4 h-4" />
                    <span>Enroll in this course to unlock all lessons</span>
                </div>
            )}

            {sections.length === 0 ? (
                <p className="opacity-70">The teacher has not added any sections yet.</p>
            ) : (
                <div className="space-y-3">
                    {sections.map((section) => (
                        <SectionItem key={section.id} section={section} canViewLessons={canViewLessons} />
                    ))}
                </div>
            )}
        </section>
    )
}

export default CourseCurriculum