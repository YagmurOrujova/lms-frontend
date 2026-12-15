import { Navigate, Outlet, useLocation } from 'react-router'
import { useAppSelector } from '../../app/hooks'
import ForbiddenPage from '../../components/ForbiddenPage'
import type { Role } from '../../types'

interface ProtectedRouteProps {
    roles?: Role[]
}

function ProtectedRoute({ roles }: ProtectedRouteProps) {
    const { token, role } = useAppSelector((state) => state.auth)
    const location = useLocation()

    // 1) Login olmayıbsa: Login səhifəsinə, getmək istədiyi ünvanı da yadda saxla
    if (!token) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />
    }

    // 2) Rol tələb olunursa və istifadəçinin rolu uyğun deyilsə: 403
    if (roles && (!role || !roles.includes(role))) {
        return <ForbiddenPage />
    }

    // 3) Hər şey qaydasındadır: səhifəni göstər
    return <Outlet />
}

export default ProtectedRoute