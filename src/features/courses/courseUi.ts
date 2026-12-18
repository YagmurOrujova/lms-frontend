import { BarChart3, BookOpen, Briefcase, Code2, Languages, Palette } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import type { Level } from '../../types'

const categoryIcons: Record<string, LucideIcon> = {
    programming: Code2,
    design: Palette,
    business: Briefcase,
    'data science': BarChart3,
    languages: Languages,
}

export function getCategoryIcon(categoryName: string): LucideIcon {
    return categoryIcons[categoryName.toLowerCase()] ?? BookOpen
}

export const levelBadges: Record<Level, string> = {
    BEGINNER: 'badge-success',
    INTERMEDIATE: 'badge-warning',
    ADVANCED: 'badge-accent',
}