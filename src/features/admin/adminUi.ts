import type { Role } from '../../types'

export const roleBadges: Record<Role, string> = {
    STUDENT: 'badge-primary',
    TEACHER: 'badge-secondary',
    ADMIN: 'badge-accent',
}

export const roleLabels: Record<Role, string> = {
    STUDENT: 'Students',
    TEACHER: 'Teachers',
    ADMIN: 'Admins',
}