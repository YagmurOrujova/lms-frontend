export type Role = 'STUDENT' | 'TEACHER' | 'ADMIN'
export type Level = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'
export type EnrollmentStatus = 'ACTIVE' | 'COMPLETED'

export type RegisterRole = Exclude<Role, 'ADMIN'>

export interface LoginRequest {
    email: string
    password: string
}

export interface RegisterRequest {
    fullName: string
    email: string
    password: string
    role: RegisterRole
}

export interface AuthResponse {
    token: string
    userId: number
    fullName: string
    email: string
    role: Role
}

export interface CategoryRequest {
    name: string
}

export interface CategoryResponse {
    id: number
    name: string
}

export interface CourseRequest {
    title: string
    description: string
    price: number
    level: Level
    categoryId: number
}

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

export interface CourseFilters {
    keyword?: string
    categoryId?: number
    level?: Level
    minPrice?: number
    maxPrice?: number
    minRating?: number
}

export interface SectionRequest {
    title: string
}

export interface SectionResponse {
    id: number
    title: string
    orderIndex: number
    courseId: number
}

export interface LessonRequest {
    title: string
    content: string
    videoUrl?: string
}

export interface LessonResponse {
    id: number
    title: string
    content: string | null
    videoUrl: string | null
    orderIndex: number
    sectionId: number
}

export interface EnrollmentResponse {
    id: number
    studentId: number
    studentName: string
    courseId: number
    courseTitle: string
    status: EnrollmentStatus
    enrolledAt: string
}

export interface ProgressResponse {
    enrollmentId: number
    courseId: number
    totalLessons: number
    completedLessons: number
    percentage: number
    status: EnrollmentStatus
}

export interface ReviewRequest {
    rating: number
    comment: string
}

export interface ReviewResponse {
    id: number
    studentId: number
    studentName: string
    courseId: number
    rating: number
    comment: string | null
    createdAt: string
}

export interface UserResponse {
    id: number
    fullName: string
    email: string
    role: Role
    createdAt: string
}

export interface StatsResponse {
    totalUsers: number
    totalCourses: number
    totalEnrollments: number
    totalReviews: number
}

export interface ApiError {
    status: number
    error: string
    message: string
    path?: string
    timestamp?: string
    fieldErrors?: Record<string, string> | null
}