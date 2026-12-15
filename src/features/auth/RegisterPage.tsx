import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'
import { Eye, EyeOff, GraduationCap, Lock, Mail, Presentation, User, UserPlus } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { useAppDispatch } from '../../app/hooks'
import { useRegisterMutation } from '../api/apiSlice'
import { setCredentials } from './authSlice'
import { getErrorMessage, getFieldErrors } from '../../utils/apiError'
import AuthShell from '../../components/AuthShell'
import type { RegisterRole } from '../../types'

interface RoleOption {
    value: RegisterRole
    title: string
    description: string
    icon: LucideIcon
}

const roleOptions: RoleOption[] = [
    { value: 'STUDENT', title: 'Student', description: 'Enroll in courses and learn', icon: GraduationCap },
    { value: 'TEACHER', title: 'Teacher', description: 'Create and share courses', icon: Presentation },
]

function RegisterPage() {
    const [fullName, setFullName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [role, setRole] = useState<RegisterRole>('STUDENT')
    const [showPassword, setShowPassword] = useState(false)

    const [register, { isLoading, error }] = useRegisterMutation()
    const dispatch = useAppDispatch()
    const navigate = useNavigate()

    const fieldErrors = getFieldErrors(error)
    const hasFieldErrors = Object.keys(fieldErrors).length > 0

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()
        try {
            const result = await register({ fullName, email, password, role }).unwrap()
            dispatch(setCredentials(result))
            navigate('/')
        } catch {
            // Xəta mesajı aşağıda "error"-dan göstərilir
        }
    }

    return (
        <AuthShell title="Create account" subtitle="Join the platform as a student or a teacher">
            {error && !hasFieldErrors && (
                <div role="alert" className="alert alert-error alert-soft mb-4">
                    <span>{getErrorMessage(error)}</span>
                </div>
            )}

            <form onSubmit={handleSubmit}>
                {/* Rol seçimi */}
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">I want to join as</legend>
                    <div className="grid grid-cols-2 gap-3">
                        {roleOptions.map(({ value, title, description, icon: Icon }) => {
                            const selected = role === value
                            return (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => setRole(value)}
                                    aria-pressed={selected}
                                    className={`rounded-box border p-4 text-left transition-all ${
                                        selected
                                            ? 'border-primary bg-primary/15 shadow-lg shadow-primary/20'
                                            : 'border-base-content/10 hover:border-primary/50'
                                    }`}
                                >
                                    <Icon className={`w-6 h-6 ${selected ? 'text-primary' : 'opacity-70'}`} />
                                    <p className="mt-2 font-semibold">{title}</p>
                                    <p className="text-xs opacity-70">{description}</p>
                                </button>
                            )
                        })}
                    </div>
                    {fieldErrors.role && <p className="label text-error">{fieldErrors.role}</p>}
                </fieldset>

                {/* Ad */}
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Full name</legend>
                    <label className={`input w-full ${fieldErrors.fullName ? 'input-error' : ''}`}>
                        <User className="w-4 h-4 opacity-60" />
                        <input
                            type="text"
                            placeholder="Lilac Rain"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                        />
                    </label>
                    {fieldErrors.fullName && <p className="label text-error">{fieldErrors.fullName}</p>}
                </fieldset>

                {/* Email */}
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

                {/* Parol */}
                <fieldset className="fieldset">
                    <legend className="fieldset-legend">Password</legend>
                    <label className={`input w-full ${fieldErrors.password ? 'input-error' : ''}`}>
                        <Lock className="w-4 h-4 opacity-60" />
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="At least 6 characters"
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
                    {isLoading ? <span className="loading loading-spinner loading-sm"></span> : <UserPlus className="w-4 h-4" />}
                    Create account
                </button>
            </form>

            <div className="divider text-xs opacity-60">OR</div>

            <p className="text-center text-sm">
                Already have an account?{' '}
                <Link to="/login" className="link link-primary font-semibold">
                    Log in
                </Link>
            </p>
        </AuthShell>
    )
}

export default RegisterPage