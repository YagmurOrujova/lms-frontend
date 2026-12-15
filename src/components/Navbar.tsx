import { Link, NavLink, useNavigate } from 'react-router'
import {
    BookOpen,
    GraduationCap,
    LayoutDashboard,
    LogIn,
    LogOut,
    Menu,
    Presentation,
    UserPlus,
} from 'lucide-react'
import { useAppDispatch, useAppSelector } from '../app/hooks'
import { logout } from '../features/auth/authSlice'
import { apiSlice } from '../features/api/apiSlice'
import Logo from './Logo'

function Navbar() {
    const { token, fullName, role } = useAppSelector((state) => state.auth)
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const handleLogout = () => {
        dispatch(logout())
        dispatch(apiSlice.util.resetApiState())
        navigate('/')
    }

    // Adın baş hərfləri: "Teacher One" → "TO"
    const initials = (fullName ?? '')
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()

    // Aktiv səhifənin linki lila rəngdə olsun
    const linkClass = ({ isActive }: { isActive: boolean }) =>
        isActive ? 'text-primary font-semibold' : ''

    // Rola görə menyu (həm böyük ekranda, həm mobil menyuda)
    const menuItems = (
        <>
            <li>
                <NavLink to="/" end className={linkClass}>
                    <BookOpen className="w-4 h-4" />
                    Courses
                </NavLink>
            </li>
            {role === 'STUDENT' && (
                <li>
                    <NavLink to="/my-courses" className={linkClass}>
                        <GraduationCap className="w-4 h-4" />
                        My Courses
                    </NavLink>
                </li>
            )}
            {role === 'TEACHER' && (
                <li>
                    <NavLink to="/teacher" className={linkClass}>
                        <Presentation className="w-4 h-4" />
                        Teacher Panel
                    </NavLink>
                </li>
            )}
            {role === 'ADMIN' && (
                <li>
                    <NavLink to="/admin" className={linkClass}>
                        <LayoutDashboard className="w-4 h-4" />
                        Admin Dashboard
                    </NavLink>
                </li>
            )}
        </>
    )

    return (
        <header className="sticky top-0 z-50 glass-panel">
            <div className="navbar container mx-auto px-4">
                {/* Sol: mobil menyu düyməsi + loqo */}
                <div className="navbar-start gap-1">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost btn-square lg:hidden" aria-label="Open menu">
                            <Menu className="w-5 h-5" />
                        </div>
                        <ul
                            tabIndex={0}
                            className="menu dropdown-content glass-panel rounded-box z-10 mt-3 w-56 p-2 shadow-xl"
                        >
                            {menuItems}
                        </ul>
                    </div>
                    <Link to="/" aria-label="Home">
                        <Logo />
                    </Link>
                </div>

                {/* Orta: böyük ekranda menyu */}
                <div className="navbar-center hidden lg:flex">
                    <ul className="menu menu-horizontal gap-1">{menuItems}</ul>
                </div>

                {/* Sağ: istifadəçi və ya Login/Register */}
                <div className="navbar-end gap-2">
                    {token ? (
                        <>
                            <div className="flex items-center gap-2">
                                <div className="avatar avatar-placeholder">
                                    <div className="w-9 rounded-full bg-linear-to-br from-primary to-secondary text-white">
                                        <span className="text-sm font-bold">{initials}</span>
                                    </div>
                                </div>
                                <div className="hidden sm:flex flex-col leading-tight">
                                    <span className="text-sm font-semibold">{fullName}</span>
                                    <span className="badge badge-accent badge-xs font-semibold">{role}</span>
                                </div>
                            </div>
                            <button
                                className="btn btn-ghost btn-square btn-sm"
                                onClick={handleLogout}
                                aria-label="Logout"
                                title="Logout"
                            >
                                <LogOut className="w-5 h-5" />
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn btn-ghost btn-sm">
                                <LogIn className="w-4 h-4" />
                                Login
                            </Link>
                            <Link to="/register" className="btn btn-primary btn-sm btn-glow">
                                <UserPlus className="w-4 h-4" />
                                Register
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </header>
    )
}

export default Navbar