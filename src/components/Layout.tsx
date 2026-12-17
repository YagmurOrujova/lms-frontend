import { Outlet } from 'react-router'
import Navbar from './Navbar'
import Logo from './Logo'

function Layout() {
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