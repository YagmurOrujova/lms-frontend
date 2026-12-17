import type { CourseFilters, Level } from '../../types'

export type PriceKey = 'any' | 'free' | 'under30' | 'from30to50' | 'over50'

export interface FilterState {
    keyword: string
    categoryId?: number
    level: Level | ''
    price: PriceKey
    minRating?: number
}

export const initialFilters: FilterState = {
    keyword: '',
    level: '',
    price: 'any',
}

export const levelOptions: { value: Level; label: string }[] = [
    { value: 'BEGINNER', label: 'Beginner' },
    { value: 'INTERMEDIATE', label: 'Intermediate' },
    { value: 'ADVANCED', label: 'Advanced' },
]

export const priceOptions: { value: PriceKey; label: string; minPrice?: number; maxPrice?: number }[] = [
    { value: 'any', label: 'Any price' },
    { value: 'free', label: 'Free', maxPrice: 0 },
    { value: 'under30', label: 'Under $30', maxPrice: 29.99 },
    { value: 'from30to50', label: '$30 – $50', minPrice: 30, maxPrice: 50 },
    { value: 'over50', label: 'Over $50', minPrice: 50.01 },
]

export const ratingOptions = [4, 3, 2]

export function toCourseFilters(state: FilterState, keyword: string): CourseFilters {
    const price = priceOptions.find((option) => option.value === state.price)

    return {
        keyword,
        categoryId: state.categoryId,
        level: state.level || undefined,
        minPrice: price?.minPrice,
        maxPrice: price?.maxPrice,
        minRating: state.minRating,
    }
}