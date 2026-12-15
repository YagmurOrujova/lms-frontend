import { Link } from 'react-router'
import { ShieldX } from 'lucide-react'

function ForbiddenPage() {
    return (
        <div className="text-center py-20 space-y-4">
            <ShieldX className="w-16 h-16 mx-auto text-accent" />
            <h1 className="text-7xl font-extrabold text-gradient">403</h1>
            <p className="text-lg">You do not have permission to view this page</p>
            <Link to="/" className="btn btn-primary btn-glow">
                Back to courses
            </Link>
        </div>
    )
}

export default ForbiddenPage