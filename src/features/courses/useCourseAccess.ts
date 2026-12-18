import { useAppSelector } from '../../app/hooks'
import { useGetStudentEnrollmentsQuery } from '../api/apiSlice'
import type { CourseResponse } from '../../types'

export function useCourseAccess(course: CourseResponse | undefined) {
    const { userId, role } = useAppSelector((state) => state.auth)

    const isStudent = role === 'STUDENT' && userId !== null
    const isAdmin = role === 'ADMIN'
    const isOwner = role === 'TEACHER' && course !== undefined && userId === course.teacherId

    const { data: enrollments, isLoading: enrollmentsLoading } = useGetStudentEnrollmentsQuery(userId ?? 0, {
        skip: !isStudent,
    })

    const enrollment = course ? enrollments?.find((item) => item.courseId === course.id) : undefined
    const isEnrolled = enrollment !== undefined

    return {
        isStudent,
        isAdmin,
        isOwner,
        enrollment,
        isEnrolled,
        enrollmentsLoading,
        canViewLessons: isOwner || isAdmin || isEnrolled,
    }
}