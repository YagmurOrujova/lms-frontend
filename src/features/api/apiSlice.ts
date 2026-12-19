import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'
import type { RootState } from '../../app/store'
import { logout } from '../auth/authSlice'
import type {
    AuthResponse,
    CategoryRequest,
    CategoryResponse,
    CourseFilters,
    CourseRequest,
    CourseResponse,
    EnrollmentResponse,
    LessonRequest,
    LessonResponse,
    LoginRequest,
    ProgressResponse,
    RegisterRequest,
    ReviewRequest,
    ReviewResponse,
    Role,
    SectionRequest,
    SectionResponse,
    StatsResponse,
    UserResponse,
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
        createCourse: builder.mutation<CourseResponse, CourseRequest>({
            query: (body) => ({
                url: '/api/courses',
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Course', 'Stats'],
        }),

        getCourseSections: builder.query<SectionResponse[], number>({
            query: (courseId) => `/api/courses/${courseId}/sections`,
            providesTags: ['Section'],
        }),
        createSection: builder.mutation<SectionResponse, { courseId: number; body: SectionRequest }>({
            query: ({ courseId, body }) => ({
                url: `/api/courses/${courseId}/sections`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Section'],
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
        createLesson: builder.mutation<LessonResponse, { sectionId: number; body: LessonRequest }>({
            query: ({ sectionId, body }) => ({
                url: `/api/sections/${sectionId}/lessons`,
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Lesson', 'Progress'],
        }),

        getCategories: builder.query<CategoryResponse[], void>({
            query: () => '/api/categories',
            providesTags: ['Category'],
        }),
        createCategory: builder.mutation<CategoryResponse, CategoryRequest>({
            query: (body) => ({
                url: '/api/categories',
                method: 'POST',
                body,
            }),
            invalidatesTags: ['Category'],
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
            invalidatesTags: ['Enrollment', 'Lesson', 'Stats'],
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
            invalidatesTags: ['Review', 'Course', 'Stats'],
        }),

        getAdminStats: builder.query<StatsResponse, void>({
            query: () => '/api/admin/stats',
            providesTags: ['Stats'],
        }),
        getUsers: builder.query<UserResponse[], void>({
            query: () => '/api/admin/users',
            providesTags: ['User'],
        }),
        updateUserRole: builder.mutation<UserResponse, { userId: number; role: Role }>({
            query: ({ userId, role }) => ({
                url: `/api/admin/users/${userId}/role`,
                method: 'PATCH',
                body: { role },
            }),
            invalidatesTags: ['User'],
        }),
        deleteUser: builder.mutation<void, number>({
            query: (userId) => ({
                url: `/api/admin/users/${userId}`,
                method: 'DELETE',
            }),
            invalidatesTags: ['User', 'Stats'],
        }),
    }),
})

export const {
    useLoginMutation,
    useRegisterMutation,
    useGetCoursesQuery,
    useGetCourseQuery,
    useCreateCourseMutation,
    useGetCourseSectionsQuery,
    useCreateSectionMutation,
    useGetSectionLessonsQuery,
    useGetLessonsBySectionsQuery,
    useCreateLessonMutation,
    useGetCategoriesQuery,
    useCreateCategoryMutation,
    useGetStudentEnrollmentsQuery,
    useEnrollMutation,
    useGetProgressQuery,
    useGetCompletedLessonsQuery,
    useCompleteLessonMutation,
    useGetCourseReviewsQuery,
    useCreateReviewMutation,
    useGetAdminStatsQuery,
    useGetUsersQuery,
    useUpdateUserRoleMutation,
    useDeleteUserMutation,
} = apiSlice