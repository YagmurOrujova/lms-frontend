import { useState } from 'react'
import { SearchX } from 'lucide-react'
import { useGetCategoriesQuery, useGetCoursesQuery } from '../api/apiSlice'
import { useDebounce } from '../../app/useDebounce'
import HeroSection from './HeroSection'
import CourseCard from './CourseCard'
import CourseFilterBar from './CourseFilterBar'
import { initialFilters, toCourseFilters } from './courseFilters'
import type { FilterState } from './courseFilters'

function CourseListPage() {
    const [filterState, setFilterState] = useState<FilterState>(initialFilters)
    const debouncedKeyword = useDebounce(filterState.keyword.trim())

    const { data: categories } = useGetCategoriesQuery()
    const { data: allCourses } = useGetCoursesQuery({})
    const {
        data: courses,
        isLoading,
        isFetching,
        isError,
    } = useGetCoursesQuery(toCourseFilters(filterState, debouncedKeyword))

    const courseCount = allCourses?.length ?? 0
    const categoryCount = categories?.length ?? 0
    const freeCount = allCourses?.filter((course) => course.price === 0).length ?? 0

    const resetFilters = () => setFilterState(initialFilters)

    return (
        <div className="space-y-12">
            <HeroSection courseCount={courseCount} categoryCount={categoryCount} freeCount={freeCount} />

            <section className="space-y-6">
                <div className="flex items-end justify-between gap-4">
                    <div>
                        <h2 className="text-3xl font-extrabold">
                            Explore courses<span className="text-accent">.</span>
                        </h2>
                        <p className="mt-1 text-sm opacity-70">Find the right course for your next step</p>
                    </div>
                    {courses && (
                        <span className="text-sm opacity-70">
              {courses.length} {courses.length === 1 ? 'course' : 'courses'}
            </span>
                    )}
                </div>

                <CourseFilterBar
                    value={filterState}
                    categories={categories ?? []}
                    onChange={setFilterState}
                    onReset={resetFilters}
                />

                {isError && (
                    <div role="alert" className="alert alert-error alert-soft">
                        <span>Could not load courses. Please try again in a minute.</span>
                    </div>
                )}

                <div
                    className={`grid gap-6 sm:grid-cols-2 lg:grid-cols-3 transition-opacity ${
                        isFetching && !isLoading ? 'opacity-50' : ''
                    }`}
                >
                    {isLoading &&
                        Array.from({ length: 6 }).map((_, index) => (
                            <div key={index} className="skeleton h-80 rounded-box" />
                        ))}
                    {courses?.map((course) => (
                        <CourseCard key={course.id} course={course} />
                    ))}
                </div>

                {courses && courses.length === 0 && (
                    <div className="text-center py-16 space-y-3">
                        <SearchX className="w-12 h-12 mx-auto opacity-40" />
                        <p className="text-lg font-semibold">No courses found</p>
                        <p className="text-sm opacity-70">Try another search or remove some filters.</p>
                        <button type="button" className="btn btn-primary btn-sm btn-glow" onClick={resetFilters}>
                            Reset filters
                        </button>
                    </div>
                )}
            </section>
        </div>
    )
}

export default CourseListPage