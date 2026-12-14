import { configureStore } from '@reduxjs/toolkit'
import authReducer, { AUTH_STORAGE_KEY } from '../features/auth/authSlice'
import { apiSlice } from '../features/api/apiSlice'

export const store = configureStore({
    reducer: {
        auth: authReducer,
        [apiSlice.reducerPath]: apiSlice.reducer,
    },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(apiSlice.middleware),
})

// Hər dəyişiklikdən sonra login məlumatını localStorage-a yaz (logout olanda sil)
store.subscribe(() => {
    const { auth } = store.getState()
    if (auth.token) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(auth))
    } else {
        localStorage.removeItem(AUTH_STORAGE_KEY)
    }
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch