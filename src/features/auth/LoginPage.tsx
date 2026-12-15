import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { Eye, EyeOff, Lock, LogIn, Mail } from 'lucide-react'
import { useAppDispatch } from '../../app/hooks'
import { useLoginMutation } from '../api/apiSlice'
import { setCredentials } from './authSlice'
import { getErrorMessage, getFieldErrors } from '../../utils/apiError'
import AuthShell from '../../components/AuthShell'

function LoginPage() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const [login, { isLoading, error }] = useLoginMutation()
    const dispatch = useAppDispatch()
    const navigate = useNavigate()
    const location = useLocation()

    // ProtectedRoute bizi bura göndəribsə, getmək istədiyimiz ünvan buradadır
    const from = (location.state as { from?: string } | null)?.from ?? '/'

    const fieldErrors = getFieldErrors(error)
    const hasFieldErrors = Object.keys(fieldErrors).length > 0

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        try {
            const result = await login({ email, password }).unwrap()
            dispatch(setCredentials(result))
            navigate(from, { replace: true })
        } catch {
            // Xəta mesajı aşağıda "error"-dan göstərilir
        }
    }

    return (
        <AuthShell title="Welcome back" subtitle="Log in to continue learning">
            {error && !hasFieldErrors && (
                <div role="alert" className="alert alert-error alert-soft mb-4">
                    <span>{getErrorMessage(error)}</span>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Email</legend>
                    <label className={`input w-full ${fieldErrors.email ? 'input-error' : ''}`}>
                        <Mail className="w-4 h-4 opacity-60" />
                        <input
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </label>
                    {fieldErrors.email && <p className="label text-error">{fieldErrors.email}</p>}
                </fieldset>

                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Password</legend>
                    <label className={`input w-full ${fieldErrors.password ? 'input-error' : ''}`}>
                        <Lock className="w-4 h-4 opacity-60" />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                        <button
                            type="button"
                            className="btn btn-ghost btn-xs btn-circle"
                            onClick={() => setShowPassword(!showPassword)}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </label>
                    {fieldErrors.password && <p className="label text-error">{fieldErrors.password}</p>}
                </fieldset>

                <button type="submit" className="btn btn-primary btn-glow w-full mt-6" disabled={isLoading}>
                    {isLoading ? <span className="loading loading-spinner loading-sm"></span> : <LogIn className="w-4 h-4" />}
                    Log in
                </button>
            </form>

            <div className="divider text-xs opacity-60">OR</div>

            <p className="text-center text-sm">
                No account yet?{' '}
                <Link to="/register" className="link link-primary font-semibold">
                    Create one
                </Link>
            </p>
        </AuthShell>
    )
}

export default LoginPage