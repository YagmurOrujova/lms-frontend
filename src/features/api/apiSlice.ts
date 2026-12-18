import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'
import type { RootState } from '../../app/store'
import { logout } from '../auth/authSlice'
import type {
    AuthResponse,
    CategoryResponse,
    CourseFilters,
    CourseResponse,
    EnrollmentResponse,
    LessonResponse,
    LoginRequest,
    ProgressResponse,
    RegisterRequest,
    ReviewRequest,
    ReviewResponse,
    SectionResponse,
} from '../../types'

const rawBaseQuery = fetchBaseQuery({
    baseUrl: import.meta.env.VITE_API_URL,
    prepareHeaders: (headers, { getState }) => {
        const token = (getState() as RootState).auth.token
        if (token) {
            headers.set('Authorization', `Bearer ${token}`)
        }
        return headers
    },
})

const baseQueryWithLogout: BaseQueryFn<string | FetchArgs, unknown, FetchBaseQueryError> = async (
    args,
    api,
    extraOptions,
) => {
    const result = await rawBaseQuery(args, api, extraOptions)
    if (result.error && result.error.status === 401) {
        api.dispatch(logout())
    }
    return result
}

function toQueryParams(filters: CourseFilters) {
    return Object.fromEntries(
        Object.entries(filters).filter(([, value]) => value !== undefined && value !== ''),
    )
}

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: baseQueryWithLogout,
    tagTypes: ['Course', 'Category', 'Section', 'Lesson', 'Enrollment', 'Progress', 'Review', 'User', 'Stats'],
    endpoints: (builder) => ({
        login: builder.mutation<AuthResponse, LoginRequest>({
            query: (body) => ({
                url: '/api/auth/login',
                method: 'POST',
                body,
            }),
        }),
        register: builder.mutation<AuthResponse, RegisterRequest>({
            query: (body) => ({
                url: '/api/auth/register',
                method: 'POST',
                body,
            }),
        }),

        getCourses: builder.query<CourseResponse[], CourseFilters>({
            query: (filters) => ({
                url: '/api/courses',
                params: toQueryParams(filters),
            }),
            providesTags: ['Course'],
        }),
        getCourse: builder.query<CourseResponse, number>({
            query: (id) => `/api/courses/${id}`,
            providesTags: ['Course'],
        }),
        getCourseSections: builder.query<SectionResponse[], number>({
            query: (courseId) => `/api/courses/${courseId}/sections`,
            providesTags: ['Section'],
        }),
        getSectionLessons: builder.query<LessonResponse[], number>({
            query: (sectionId) => `/api/sections/${sectionId}/lessons`,
            providesTags: ['Lesson'],
        }),
        getLessonsBySections: builder.query<LessonResponse[], number[]>({
            async queryFn(sectionIds, _api, _extraOptions, baseQuery) {
                const results = await Promise.all(sectionIds.map((sectionId) => baseQuery(`/api/sections/${sectionId}/lessons`)))
                const failed = results.find((result) => result.error)
                if (failed?.error) {
                    return { error: failed.error }
                }
                return { data: results.flatMap((result) => result.data as LessonResponse[]) }
            },
            providesTags: ['Lesson'],
        }),

        getCategories: builder.query<CategoryResponse[], void>({
            query: () => '/api/categories',
            providesTags: ['Category'],
        }),

        getStudentEnrollments: builder.query<EnrollmentResponse[], number>({
            query: (studentId) => `/api/students/${studentId}/enrollments`,
            providesTags: ['Enrollment'],
        }),
        enroll: builder.mutation<EnrollmentResponse, number>({
            query: (courseId) => ({
                url: `/api/courses/${courseId}/enrollments`,
                method: 'POST',
            }),
            invalidatesTags: ['Enrollment', 'Lesson'],
        }),

        getProgress: builder.query<ProgressResponse, number>({
            query: (enrollmentId) => `/api/enrollments/${enrollmentId}/progress`,
            providesTags: ['Progress'],
        }),
        getCompletedLessons: builder.query<number[], number>({
            query: (enrollmentId) => `/api/enrollments/${enrollmentId}/completed-lessons`,
            providesTags: ['Progress'],
        }),
        completeLesson: builder.mutation<ProgressResponse, { enrollmentId: number; lessonId: number }>({
            query: ({ enrollmentId, lessonId }) => ({
                url: `/api/enrollments/${enrollmentId}/lessons/${lessonId}/complete`,
                method: 'POST',
            }),
            invalidatesTags: ['Progress', 'Enrollment'],
        }),

        getCourseReviews: builder.query<ReviewResponse[], number>({
            query: (courseId) => `/api/courses/${courseId}/reviews`,
            providesTags: ['Review'],
        }),
        createReview: builder.mutation<ReviewResponse, { courseId: number; body: ReviewRequest }>({
            query: ({ courseId, body }) => ({
                url: `/api/courses/${courseId}/reviews`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Review', 'Course'],
        }),
    }),
})

export const {
    useLoginMutation,
    useRegisterMutation,
    useGetCoursesQuery,
    useGetCourseQuery,
    useGetCourseSectionsQuery,
    useGetSectionLessonsQuery,
    useGetLessonsBySectionsQuery,
    useGetCategoriesQuery,
    useGetStudentEnrollmentsQuery,
    useEnrollMutation,
    useGetProgressQuery,
    useGetCompletedLessonsQuery,
    useCompleteLessonMutation,
    useGetCourseReviewsQuery,
    useCreateReviewMutation,
} = apiSlice