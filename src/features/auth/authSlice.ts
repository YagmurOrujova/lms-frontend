import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { AuthResponse, Role } from '../../types'

// auth şöbəsinin vəziyyəti (login olmayanda hamısı null)
export interface AuthState {
    token: string | null
    userId: number | null
    fullName: string | null
    email: string | null
    role: Role | null
}

// localStorage-da hansı adla saxlanacaq
export const AUTH_STORAGE_KEY = 'lms_auth'

const emptyState: AuthState = {
    token: null,
    userId: null,
    fullName: null,
    email: null,
    role: null,
}

// Sayt açılanda: localStorage-da login məlumatı varsa onu götür
function loadInitialState(): AuthState {
    try {
        const saved = localStorage.getItem(AUTH_STORAGE_KEY)
        if (saved) {
            return JSON.parse(saved) as AuthState
        }
    } catch {
        // Məlumat pozulubsa, boş vəziyyətlə başla
    }
    return emptyState
}

const authSlice = createSlice({
    name: 'auth',
    initialState: loadInitialState(),
    reducers: {
        // Login/register uğurlu olanda çağırılacaq
        setCredentials(state, action: PayloadAction<AuthResponse>) {
            state.token = action.payload.token
            state.userId = action.payload.userId
            state.fullName = action.payload.fullName
            state.email = action.payload.email
            state.role = action.payload.role
        },
        // Logout düyməsi və ya token bitəndə
        logout() {
            return emptyState
        },
    },
})

export const { setCredentials, logout } = authSlice.actions
export default authSlice.reducer