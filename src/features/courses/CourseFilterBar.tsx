import { RotateCcw, Search, X } from 'lucide-react'
import type { CategoryResponse, Level } from '../../types'
import { levelOptions, priceOptions, ratingOptions } from './courseFilters'
import type { FilterState, PriceKey } from './courseFilters'

interface CourseFilterBarProps {
    value: FilterState
    categories: CategoryResponse[]
    onChange: (value: FilterState) => void
    onReset: () => void
}

function CourseFilterBar({ value, categories, onChange, onReset }: CourseFilterBarProps) {
    const update = (changes: Partial<FilterState>) => onChange({ ...value, ...changes })

    const hasActiveFilters =
        value.keyword !== '' ||
        value.categoryId !== undefined ||
        value.level !== '' ||
        value.price !== 'any' ||
        value.minRating !== undefined

    const chipClass = (active: boolean) =>
        `btn btn-sm rounded-full ${active ? 'btn-primary' : 'btn-ghost border border-base-content/10'}`

    return (
        <div className="glass-panel rounded-box p-4 sm:p-5 space-y-4">
            <div className="flex flex-col lg:flex-row gap-3">
                <label className="input w-full lg:flex-1">
                    <Search className="w-4 h-4 opacity-60" />
                    <input
                        type="text"
                        placeholder="Search courses by title..."
                        value={value.keyword}
                        onChange={(e) => update({ keyword: e.target.value })}
                    />
                    {value.keyword && (
                        <button
                            type="button"
                            className="btn btn-ghost btn-xs btn-circle"
                            onClick={() => update({ keyword: '' })}
                            aria-label="Clear search"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-3 lg:flex gap-3">
                    <select
                        className="select w-full lg:w-40"
                        value={value.level}
                        onChange={(e) => update({ level: e.target.value as Level | '' })}
                        aria-label="Level"
                    >
                        <option value="">All levels</option>
                        {levelOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>

                    <select
                        className="select w-full lg:w-40"
                        value={value.price}
                        onChange={(e) => update({ price: e.target.value as PriceKey })}
                        aria-label="Price"
                    >
                        {priceOptions.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>

                    <select
                        className="select w-full lg:w-40"
                        value={value.minRating ?? ''}
                        onChange={(e) => update({ minRating: e.target.value ? Number(e.target.value) : undefined })}
                        aria-label="Minimum rating"
                    >
                        <option value="">Any rating</option>
                        {ratingOptions.map((rating) => (
                            <option key={rating} value={rating}>
                                {rating}+ stars
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
                <button
                    type="button"
                    className={chipClass(value.categoryId === undefined)}
                    onClick={() => update({ categoryId: undefined })}
                >
                    All
                </button>
                {categories.map((category) => (
                    <button
                        key={category.id}
                        type="button"
                        className={chipClass(value.categoryId === category.id)}
                        onClick={() => update({ categoryId: category.id })}
                    >
                        {category.name}
                    </button>
                ))}

                {hasActiveFilters && (
                    <button type="button" className="btn btn-sm btn-ghost text-accent ml-auto" onClick={onReset}>
                        <RotateCcw className="w-4 h-4" />
                        Reset
                    </button>
                )}
            </div>
        </div>
    )
}

export default CourseFilterBar