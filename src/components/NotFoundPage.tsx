import { Link } from 'react-router'

function NotFoundPage() {
    return (
        <div className="text-center py-20 space-y-4">
            <h1 className="text-7xl font-bold text-accent">404</h1>
            <p className="text-lg">Page not found</p>
            <Link to="/" className="btn btn-primary">
                Back to courses
            </Link>
        </div>
    )
}

export default NotFoundPage