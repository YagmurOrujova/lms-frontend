import type { SerializedError } from '@reduxjs/toolkit'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
import type { ApiError } from '../types'

// RTK Query-nin qaytara biləcəyi xəta növləri
type RtkError = FetchBaseQueryError | SerializedError | undefined

// Cavab bizim backend-in xəta formasındadırmı? ({ message: ... })
function isApiError(data: unknown): data is ApiError {
    return typeof data === 'object' && data !== null && 'message' in data
}

// Ekranda göstəriləcək əsas xəta mesajı
export function getErrorMessage(error: RtkError): string {
    if (!error) {
        return ''
    }
    if ('status' in error) {
        if (isApiError(error.data)) {
            return error.data.message
        }
        if (error.status === 'FETCH_ERROR') {
            return 'Cannot reach the server. Please try again in a minute.'
        }
        return 'Something went wrong'
    }
    return error.message ?? 'Something went wrong'
}

// Validasiya xətaları: { email: "Email format is invalid", ... }
export function getFieldErrors(error: RtkError): Record<string, string> {
    if (error && 'status' in error && isApiError(error.data) && error.data.fieldErrors) {
        return error.data.fieldErrors
    }
    return {}
}