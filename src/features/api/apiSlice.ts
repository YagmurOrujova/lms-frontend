import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query'
import type { RootState } from '../../app/store'
import { logout } from '../auth/authSlice'
import type {
    AuthResponse,
    CategoryResponse,
    CourseFilters,
    CourseResponse,
    LoginRequest,
    RegisterRequest,
} from '../../types'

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

// Boş filtrləri (undefined, '') sorğudan çıxart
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
        // ---------- Auth ----------
        // POST /api/auth/login
        login: builder.mutation<AuthResponse, LoginRequest>({
            query: (body) => ({
                url: '/api/auth/login',
                method: 'POST',
                body,
            }),
        }),
        // POST /api/auth/register
        register: builder.mutation<AuthResponse, RegisterRequest>({
            query: (body) => ({
                url: '/api/auth/register',
                method: 'POST',
                body,
            }),
        }),

        // ---------- Courses ----------
        // GET /api/courses?keyword=...&categoryId=...
        getCourses: builder.query<CourseResponse[], CourseFilters>({
            query: (filters) => ({
                url: '/api/courses',
                params: toQueryParams(filters),
            }),
            providesTags: ['Course'],
        }),

        // ---------- Categories ----------
        // GET /api/categories
        getCategories: builder.query<CategoryResponse[], void>({
            query: () => '/api/categories',
            providesTags: ['Category'],
        }),
    }),
})

export const {
    useLoginMutation,
    useRegisterMutation,
    useGetCoursesQuery,
    useGetCategoriesQuery,
} = apiSlice