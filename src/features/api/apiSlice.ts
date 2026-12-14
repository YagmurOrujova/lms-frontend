import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'
import type { RootState } from '../../app/store'
import { logout } from '../auth/authSlice'
import type { CategoryResponse, CourseResponse } from '../../types'

// Bütün sorğuların ortaq ayarı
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

// Backend 401 qaytarsa (token bitib və ya səhvdir) - logout et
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

export const apiSlice = createApi({
    reducerPath: 'api',
    baseQuery: baseQueryWithLogout,
    tagTypes: ['Course', 'Category', 'Section', 'Lesson', 'Enrollment', 'Progress', 'Review', 'User', 'Stats'],
    endpoints: (builder) => ({
        // GET /api/courses
        getCourses: builder.query<CourseResponse[], void>({
            query: () => '/api/courses',
            providesTags: ['Course'],
        }),
        // GET /api/categories
        getCategories: builder.query<CategoryResponse[], void>({
            query: () => '/api/categories',
            providesTags: ['Category'],
        }),
    }),
})

export const { useGetCoursesQuery, useGetCategoriesQuery } = apiSlice