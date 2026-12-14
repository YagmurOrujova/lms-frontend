import { useAppSelector } from './app/hooks'
import { useGetCategoriesQuery, useGetCoursesQuery } from './features/api/apiSlice'

function App() {
    const fullName = useAppSelector((state) => state.auth.fullName)

    const {
        data: categories,
        isLoading: categoriesLoading,
        isError: categoriesError,
    } = useGetCategoriesQuery()

    const {
        data: courses,
        isLoading: coursesLoading,
        isError: coursesError,
    } = useGetCoursesQuery()

    return (
        <div className="min-h-screen bg-base-200 p-8">
            <div className="max-w-2xl mx-auto space-y-6">
                <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">
                        <h1 className="card-title text-2xl">LMS Frontend</h1>
                        <p>Redux store: logged in as {fullName ?? 'Guest'}</p>
                        <p className="text-sm break-all">API: {import.meta.env.VITE_API_URL}</p>
                    </div>
                </div>

                <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">
                        <h2 className="card-title">Categories</h2>
                        {categoriesLoading && <span className="loading loading-spinner"></span>}
                        {categoriesError && <div className="alert alert-error">Could not load categories</div>}
                        {categories && categories.length === 0 && <p>No categories yet.</p>}
                        <ul className="list-disc list-inside">
                            {categories?.map((category) => (
                                <li key={category.id}>{category.name}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="card bg-base-100 shadow-xl">
                    <div className="card-body">
                        <h2 className="card-title">Courses</h2>
                        {coursesLoading && <span className="loading loading-spinner"></span>}
                        {coursesError && <div className="alert alert-error">Could not load courses</div>}
                        {courses && courses.length === 0 && <p>No courses yet.</p>}
                        <ul className="space-y-2">
                            {courses?.map((course) => (
                                <li key={course.id} className="border-b border-base-300 pb-2">
                                    <p className="font-semibold">{course.title}</p>
                                    <p className="text-sm">
                                        {course.teacherName} · {course.level} ·{' '}
                                        {course.price === 0 ? 'Free' : `$${course.price}`}
                                    </p>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App