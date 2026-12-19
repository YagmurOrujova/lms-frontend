import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import Navbar from './Navbar'
import Logo from './Logo'

const pageTitles: { prefix: string; title: string }[] = [
    { prefix: '/admin', title: 'Admin Dashboard' },
    { prefix: '/teacher', title: 'Teacher Panel' },
    { prefix: '/my-courses', title: 'My Courses' },
    { prefix: '/learn', title: 'Learning' },
    { prefix: '/courses', title: 'Course' },
    { prefix: '/login', title: 'Log in' },
    { prefix: '/register', title: 'Create account' },
]

function Layout() {
    const { pathname } = useLocation()

    useEffect(() => {
        window.scrollTo(0, 0)
        const match = pageTitles.find((page) => pathname.startsWith(page.prefix))
        document.title = match ? `${match.title} · LMS` : 'LMS · Online Course Platform'
    }, [pathname])

    return (
        <div className="min-h-screen flex flex-col">
            <Navbar />

            <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-10">
                <Outlet />
            </main>

            <footer className="glass-panel">
                <div className="w-full max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm">
                    <Logo />
                    <p className="opacity-70">© 2026 Online Course Platform · Built with React & Spring Boot</p>
                </div>
            </footer>
        </div>
    )
}

export default Layout