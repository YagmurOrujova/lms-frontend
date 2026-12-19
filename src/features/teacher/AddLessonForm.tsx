import { useState } from 'react'
import type { FormEvent } from 'react'
import { Check, Video } from 'lucide-react'
import { useCreateLessonMutation } from '../api/apiSlice'
import { getErrorMessage, getFieldErrors } from '../../utils/apiError'

interface AddLessonFormProps {
    sectionId: number
    onClose: () => void
}

function AddLessonForm({ sectionId, onClose }: AddLessonFormProps) {
    const [title, setTitle] = useState('')
    const [content, setContent] = useState('')
    const [videoUrl, setVideoUrl] = useState('')

    const [createLesson, { isLoading, error }] = useCreateLessonMutation()

    const fieldErrors = getFieldErrors(error)
    const hasFieldErrors = Object.keys(fieldErrors).length > 0

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const result = await createLesson({
            sectionId,
            body: {
                title: title.trim(),
                content: content.trim(),
                videoUrl: videoUrl.trim() || undefined,
            },
        })
        if (result.data) {
            onClose()
        }
    }

    return (
        <form onSubmit={handleSubmit} className="rounded-box border border-primary/30 bg-base-100/60 p-4 space-y-1">
            <p className="font-semibold text-sm">New lesson</p>

            {error && !hasFieldErrors && (
                <div role="alert" className="alert alert-error alert-soft my-2">
                    <span>{getErrorMessage(error)}</span>
                </div>
            )}

            <fieldset className="fieldset">
                <legend className="fieldset-legend">Title</legend>
                <input
                    type="text"
                    className={`input w-full ${fieldErrors.title ? 'input-error' : ''}`}
                    placeholder="e.g. What is Spring Security?"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
                {fieldErrors.title && <p className="label text-error">{fieldErrors.title}</p>}
            </fieldset>

            <fieldset className="fieldset">
                <legend className="fieldset-legend">Content</legend>
                <textarea
                    className="textarea w-full h-28"
                    placeholder="Write the lesson text for your students..."
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                ></textarea>
            </fieldset>

            <fieldset className="fieldset">
                <legend className="fieldset-legend">Video URL (optional)</legend>
                <label className="input w-full">
                    <Video className="w-4 h-4 opacity-60" />
                    <input
                        type="url"
                        placeholder="https://www.youtube.com/watch?v=..."
                        value={videoUrl}
                        onChange={(e) => setVideoUrl(e.target.value)}
                    />
                </label>
                <p className="label">YouTube links will play right inside the lesson page.</p>
            </fieldset>

            <div className="flex gap-2 pt-3">
                <button type="submit" className="btn btn-primary btn-sm btn-glow" disabled={isLoading}>
                    {isLoading ? <span className="loading loading-spinner loading-sm"></span> : <Check className="w-4 h-4" />}
                    Save lesson
                </button>
                <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
                    Cancel
                </button>
            </div>
        </form>
    )
}

export default AddLessonForm