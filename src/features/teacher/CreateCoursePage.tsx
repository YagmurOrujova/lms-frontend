import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { ArrowLeft, DollarSign, Plus } from 'lucide-react'
import { useAppSelector } from '../../app/hooks'
import { useCreateCourseMutation, useGetCategoriesQuery } from '../api/apiSlice'
import CourseCard from '../courses/CourseCard'
import { levelOptions } from '../courses/courseFilters'
import type { CourseResponse, Level } from '../../types'
import { getErrorMessage, getFieldErrors } from '../../utils/apiError'

function CreateCoursePage() {
    const fullName = useAppSelector((state) => state.auth.fullName)
    const navigate = useNavigate()

    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [categoryId, setCategoryId] = useState('')
    const [level, setLevel] = useState<Level>('BEGINNER')
    const [price, setPrice] = useState('')
    const [isFree, setIsFree] = useState(false)

    const { data: categories } = useGetCategoriesQuery()
    const [createCourse, { isLoading, error }] = useCreateCourseMutation()

    const fieldErrors = getFieldErrors(error)
    const hasFieldErrors = Object.keys(fieldErrors).length > 0

    const numericPrice = isFree ? 0 : Number(price) || 0
    const selectedCategory = categories?.find((category) => category.id === Number(categoryId))

    const preview: CourseResponse = {
        id: 0,
        title: title || 'Your course title',
        description: description || 'A short description of your course will appear here.',
        price: numericPrice,
        level,
        categoryId: Number(categoryId) || 0,
        categoryName: selectedCategory?.name ?? 'Category',
        teacherId: 0,
        teacherName: fullName ?? 'Teacher',
        createdAt: new Date().toISOString(),
        averageRating: 0,
        reviewCount: 0,
    }

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        const result = await createCourse({
            title: title.trim(),
            description: description.trim(),
            price: numericPrice,
            level,
            categoryId: Number(categoryId),
        })
        if (result.data) {
            navigate(`/teacher/courses/${result.data.id}`)
        }
    }

    return (
        <div className="space-y-8">
            <div className="space-y-2">
                <Link to="/teacher" className="btn btn-ghost btn-sm -ml-3">
                    <ArrowLeft className="w-4 h-4" />
                    Back to teacher panel
                </Link>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
                    Create a new course<span className="text-accent">.</span>
                </h1>
                <p className="opacity-70">Fill in the details. You will add sections and lessons on the next step.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-[1fr_360px] items-start">
                <form onSubmit={handleSubmit} className="glass-panel rounded-box p-6 sm:p-8 space-y-2">
                    {error && !hasFieldErrors && (
                        <div role="alert" className="alert alert-error alert-soft mb-4">
                            <span>{getErrorMessage(error)}</span>
                        </div>
                    )}

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Title</legend>
                        <input
                            type="text"
                            className={`input w-full ${fieldErrors.title ? 'input-error' : ''}`}
                            placeholder="e.g. Spring Security in Practice"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            required
                        />
                        {fieldErrors.title && <p className="label text-error">{fieldErrors.title}</p>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Description</legend>
                        <textarea
                            className="textarea w-full h-28"
                            placeholder="What will students learn in this course?"
                            maxLength={2000}
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                        ></textarea>
                        <p className="label">{description.length}/2000</p>
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Category</legend>
                        <select
                            className={`select w-full ${fieldErrors.categoryId ? 'select-error' : ''}`}
                            value={categoryId}
                            onChange={(e) => setCategoryId(e.target.value)}
                            required
                        >
                            <option value="" disabled>
                                Choose a category
                            </option>
                            {categories?.map((category) => (
                                <option key={category.id} value={category.id}>
                                    {category.name}
                                </option>
                            ))}
                        </select>
                        {fieldErrors.categoryId && <p className="label text-error">{fieldErrors.categoryId}</p>}
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Level</legend>
                        <div className="grid grid-cols-3 gap-2">
                            {levelOptions.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setLevel(option.value)}
                                    aria-pressed={level === option.value}
                                    className={`btn ${level === option.value ? 'btn-primary' : 'btn-ghost border border-base-content/10'}`}
                                >
                                    {option.label}
                                </button>
                            ))}
                        </div>
                    </fieldset>

                    <fieldset className="fieldset">
                        <legend className="fieldset-legend">Price</legend>
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                            <label className={`input w-full sm:w-48 ${fieldErrors.price ? 'input-error' : ''}`}>
                                <DollarSign className="w-4 h-4 opacity-60" />
                                <input
                                    type="number"
                                    min="0"
                                    step="0.01"
                                    placeholder="39.99"
                                    value={isFree ? '0' : price}
                                    onChange={(e) => setPrice(e.target.value)}
                                    disabled={isFree}
                                    required={!isFree}
                                />
                            </label>
                            <label className="label cursor-pointer gap-2">
                                <input
                                    type="checkbox"
                                    className="checkbox checkbox-primary checkbox-sm"
                                    checked={isFree}
                                    onChange={(e) => setIsFree(e.target.checked)}
                                />
                                <span>This course is free</span>
                            </label>
                        </div>
                        {fieldErrors.price && <p className="label text-error">{fieldErrors.price}</p>}
                    </fieldset>

                    <div className="pt-4">
                        <button type="submit" className="btn btn-primary btn-glow w-full sm:w-auto" disabled={isLoading}>
                            {isLoading ? <span className="loading loading-spinner loading-sm"></span> : <Plus className="w-4 h-4" />}
                            Create course
                        </button>
                    </div>
                </form>

                <aside className="space-y-3 lg:sticky lg:top-24">
                    <p className="text-sm font-semibold opacity-70">Live preview</p>
                    <div className="pointer-events-none">
                        <CourseCard course={preview} />
                    </div>
                    <p className="text-xs opacity-60">This is how your course will look in the catalog.</p>
                </aside>
            </div>
        </div>
    )
}

export default CreateCoursePage