import { useState } from 'react'
import type { FormEvent } from 'react'
import { CircleCheck, Plus, Tag } from 'lucide-react'
import { useCreateCategoryMutation, useGetCategoriesQuery, useGetCoursesQuery } from '../api/apiSlice'
import { getErrorMessage, getFieldErrors } from '../../utils/apiError'
import { getCategoryIcon } from '../courses/courseUi'

function CategoriesManager() {
    const { data: categories, isLoading } = useGetCategoriesQuery()
    const { data: courses } = useGetCoursesQuery({})
    const [createCategory, { isLoading: creating, error }] = useCreateCategoryMutation()

    const [name, setName] = useState('')
    const [createdName, setCreatedName] = useState<string | null>(null)

    const fieldErrors = getFieldErrors(error)
    const hasFieldErrors = Object.keys(fieldErrors).length > 0
    const total = categories?.length ?? 0

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const result = await createCategory({ name: name.trim() })
        if (result.data) {
            setCreatedName(result.data.name)
            setName('')
        }
    }

    return (
        <section className="glass-panel rounded-box p-6 space-y-5">
            <div className="flex items-end justify-between gap-4">
                <h2 className="text-xl font-extrabold">
                    Categories<span className="text-accent">.</span>
                </h2>
                <span className="text-sm opacity-70">
          {total} {total === 1 ? 'category' : 'categories'}
        </span>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
                <label className={`input w-full ${fieldErrors.name ? 'input-error' : ''}`}>
                    <Tag className="w-4 h-4 opacity-60" />
                    <input
                        type="text"
                        placeholder="New category name, e.g. Marketing"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        required
                    />
                </label>
                <button type="submit" className="btn btn-primary btn-glow" disabled={creating || !name.trim()}>
                    {creating ? <span className="loading loading-spinner loading-sm"></span> : <Plus className="w-4 h-4" />}
                    Add category
                </button>
            </form>

            {fieldErrors.name && <p className="text-sm text-error">{fieldErrors.name}</p>}

            {error && !hasFieldErrors && (
                <div role="alert" className="alert alert-error alert-soft">
                    <span>{getErrorMessage(error)}</span>
                </div>
            )}

            {createdName && !error && (
                <div role="status" className="alert alert-success alert-soft">
                    <CircleCheck className="w-5 h-5" />
                    <span>Category "{createdName}" was created.</span>
                </div>
            )}

            {isLoading && <div className="skeleton h-24 w-full"></div>}

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {categories?.map((category) => {
                    const Icon = getCategoryIcon(category.name)
                    const courseCount = courses?.filter((course) => course.categoryId === category.id).length ?? 0

                    return (
                        <div key={category.id} className="flex items-center gap-3 rounded-box bg-base-100/60 p-4">
              <span className="grid place-items-center w-11 h-11 shrink-0 rounded-box bg-linear-to-br from-primary/40 to-accent/30 text-white">
                <Icon className="w-5 h-5" />
              </span>
                            <div className="min-w-0">
                                <p className="font-semibold truncate">{category.name}</p>
                                <p className="text-xs opacity-60">
                                    {courseCount} {courseCount === 1 ? 'course' : 'courses'}
                                </p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </section>
    )
}

export default CategoriesManager