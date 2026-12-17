// Backend-dəki enum-ların qarşılığı
export type Role = 'STUDENT' | 'TEACHER' | 'ADMIN'
export type Level = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'

// Qeydiyyatda ADMIN seçmək olmaz (backend 400 qaytarır)
export type RegisterRole = Exclude<Role, 'ADMIN'>

// POST /api/auth/login body
export interface LoginRequest {
    email: string
    password: string
}

// POST /api/auth/register body
export interface RegisterRequest {
    fullName: string
    email: string
    password: string
    role: RegisterRole
}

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

// GET /api/courses üçün axtarış və filtrlər (hamısı ixtiyari)
export interface CourseFilters {
    keyword?: string
    categoryId?: number
    level?: Level
    minPrice?: number
    maxPrice?: number
    minRating?: number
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