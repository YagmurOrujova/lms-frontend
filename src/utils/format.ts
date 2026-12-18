import type { Level } from '../types'

export function getInitials(name: string) {
    return name
        .split(' ')
        .filter(Boolean)
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
}

export function formatPrice(price: number) {
    return price === 0 ? 'Free' : `$${price.toFixed(2)}`
}

export function formatLevel(level: Level) {
    return level.charAt(0) + level.slice(1).toLowerCase()
}

export function formatDate(value: string) {
    return new Date(value).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })
}