import { Navigate, Outlet } from 'react-router'
import { useAppSelector } from '../../app/hooks'

// Login və Register yalnız qonaqlar üçündür
function GuestRoute() {
    const token = useAppSelector((state) => state.auth.token)

    if (token) {
        return <Navigate to="/" replace />
    }

    return <Outlet />
}

export default GuestRoute