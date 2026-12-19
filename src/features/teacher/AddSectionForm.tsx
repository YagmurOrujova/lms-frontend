import { useState } from 'react'
import type { FormEvent } from 'react'
import { FolderPlus, Plus } from 'lucide-react'
import { useCreateSectionMutation } from '../api/apiSlice'
import { getErrorMessage } from '../../utils/apiError'

interface AddSectionFormProps {
    courseId: number
}

function AddSectionForm({ courseId }: AddSectionFormProps) {
    const [title, setTitle] = useState('')
    const [createSection, { isLoading, error }] = useCreateSectionMutation()

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const result = await createSection({ courseId, body: { title: title.trim() } })
        if (result.data) {
            setTitle('')
        }
    }

    return (
        <form
            onSubmit={handleSubmit}
            className="rounded-box border-2 border-dashed border-primary/30 bg-primary/5 p-5 space-y-3"
        >
            <p className="font-semibold">Add a new section</p>
            <div className="flex flex-col gap-3 sm:flex-row">
                <label className="input w-full">
                    <FolderPlus className="w-4 h-4 opacity-60" />
                    <input
                        type="text"
                        placeholder="e.g. Introduction"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                    />
                </label>
                <button type="submit" className="btn btn-primary btn-glow" disabled={isLoading || !title.trim()}>
                    {isLoading ? <span className="loading loading-spinner loading-sm"></span> : <Plus className="w-4 h-4" />}
                    Add section
                </button>
            </div>
            {error && (
                <div role="alert" className="alert alert-error alert-soft">
                    <span>{getErrorMessage(error)}</span>
                </div>
            )}
        </form>
    )
}

export default AddSectionForm