// Backend-dəki enum-ların qarşılığı
export type Role = 'STUDENT' | 'TEACHER' | 'ADMIN'
export type Level = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'

// POST /api/auth/login və /register cavabı
export interface AuthResponse {
    token: string
    userId: number
    fullName: string
    email: string
    role: Role
}

// GET /api/categories
export interface CategoryResponse {
    id: number
    name: string
}

// GET /api/courses
export interface CourseResponse {
    id: number
    title: string
    description: string | null
    price: number
    level: Level
    categoryId: number
    categoryName: string
    teacherId: number
    teacherName: string
    createdAt: string
    averageRating: number
    reviewCount: number
}

// Backend-in GlobalExceptionHandler-dən gələn xəta forması
export interface ApiError {
    status: number
    error: string
    message: string
    path?: string
    timestamp?: string
    fieldErrors?: Record<string, string> | null
}