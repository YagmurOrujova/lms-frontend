import { useEffect, useState } from 'react'
import { CircleCheck, CircleX, Search, Trash2 } from 'lucide-react'
import { useAppSelector } from '../../app/hooks'
import { useDeleteUserMutation, useGetUsersQuery, useUpdateUserRoleMutation } from '../api/apiSlice'
import ConfirmDialog from '../../components/ConfirmDialog'
import type { Role, UserResponse } from '../../types'
import { formatDate, getInitials } from '../../utils/format'
import { getErrorMessage } from '../../utils/apiError'
import { roleBadges, roleLabels } from './adminUi'

type RoleFilter = Role | 'ALL'

interface Feedback {
    type: 'success' | 'error'
    text: string
}

const roles: Role[] = ['STUDENT', 'TEACHER', 'ADMIN']

function UsersTable() {
    const currentUserId = useAppSelector((state) => state.auth.userId)

    const { data: users, isLoading, isError } = useGetUsersQuery()
    const [updateUserRole] = useUpdateUserRoleMutation()
    const [deleteUser, { isLoading: deleting }] = useDeleteUserMutation()

    const [search, setSearch] = useState('')
    const [roleFilter, setRoleFilter] = useState<RoleFilter>('ALL')
    const [userToDelete, setUserToDelete] = useState<UserResponse | null>(null)
    const [feedback, setFeedback] = useState<Feedback | null>(null)

    useEffect(() => {
        if (!feedback) {
            return
        }
        const timer = setTimeout(() => setFeedback(null), 4000)
        return () => clearTimeout(timer)
    }, [feedback])

    const allUsers = users ?? []
    const term = search.trim().toLowerCase()
    const visibleUsers = allUsers.filter((user) => {
        const matchesRole = roleFilter === 'ALL' || user.role === roleFilter
        const matchesSearch =
            term === '' || user.fullName.toLowerCase().includes(term) || user.email.toLowerCase().includes(term)
        return matchesRole && matchesSearch
    })

    const filters: { value: RoleFilter; label: string; count: number }[] = [
        { value: 'ALL', label: 'All', count: allUsers.length },
        ...roles.map((role) => ({
            value: role,
            label: roleLabels[role],
            count: allUsers.filter((user) => user.role === role).length,
        })),
    ]

    const handleRoleChange = async (user: UserResponse, role: Role) => {
        const result = await updateUserRole({ userId: user.id, role })
        if (result.error) {
            setFeedback({ type: 'error', text: getErrorMessage(result.error) })
        } else {
            setFeedback({ type: 'success', text: `${user.fullName} is now a ${role.toLowerCase()}.` })
        }
    }

    const handleConfirmDelete = async () => {
        if (!userToDelete) {
            return
        }
        const result = await deleteUser(userToDelete.id)
        if (result.error) {
            setFeedback({ type: 'error', text: getErrorMessage(result.error) })
        } else {
            setFeedback({ type: 'success', text: `${userToDelete.fullName} was deleted.` })
        }
        setUserToDelete(null)
    }

    return (
        <section className="glass-panel rounded-box p-6 space-y-5">
            <h2 className="text-xl font-extrabold">
                Manage users<span className="text-accent">.</span>
            </h2>

            {feedback && (
                <div
                    role="status"
                    className={`alert alert-soft ${feedback.type === 'success' ? 'alert-success' : 'alert-error'}`}
                >
                    {feedback.type === 'success' ? <CircleCheck className="w-5 h-5" /> : <CircleX className="w-5 h-5" />}
                    <span>{feedback.text}</span>
                </div>
            )}

            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
                <label className="input w-full lg:w-80">
                    <Search className="w-4 h-4 opacity-60" />
                    <input
                        type="text"
                        placeholder="Search by name or email..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </label>

                <div role="tablist" className="tabs tabs-box w-fit bg-base-100/60">
                    {filters.map((filter) => (
                        <button
                            key={filter.value}
                            type="button"
                            role="tab"
                            className={`tab gap-2 ${roleFilter === filter.value ? 'tab-active' : ''}`}
                            onClick={() => setRoleFilter(filter.value)}
                        >
                            {filter.label}
                            <span className="badge badge-sm">{filter.count}</span>
                        </button>
                    ))}
                </div>
            </div>

            {isError && (
                <div role="alert" className="alert alert-error alert-soft">
                    <span>Could not load users.</span>
                </div>
            )}

            {isLoading && <div className="skeleton h-48 w-full"></div>}

            {users && (
                <div className="overflow-x-auto rounded-box border border-base-content/10">
                    <table className="table">
                        <thead>
                        <tr>
                            <th>User</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Joined</th>
                            <th className="text-right">Actions</th>
                        </tr>
                        </thead>
                        <tbody>
                        {visibleUsers.map((user) => {
                            const isCurrentUser = user.id === currentUserId

                            return (
                                <tr key={user.id} className="hover:bg-base-content/5">
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="avatar avatar-placeholder">
                                                <div className="w-9 rounded-full bg-primary/20 text-primary">
                                                    <span className="text-xs font-bold">{getInitials(user.fullName)}</span>
                                                </div>
                                            </div>
                                            <span className="font-semibold whitespace-nowrap">{user.fullName}</span>
                                            {isCurrentUser && <span className="badge badge-ghost badge-xs">You</span>}
                                        </div>
                                    </td>
                                    <td className="opacity-80">{user.email}</td>
                                    <td>
                                        {isCurrentUser ? (
                                            <span className={`badge badge-soft badge-sm ${roleBadges[user.role]}`}>{user.role}</span>
                                        ) : (
                                            <select
                                                className="select select-sm w-32"
                                                value={user.role}
                                                onChange={(e) => handleRoleChange(user, e.target.value as Role)}
                                                aria-label={`Role of ${user.fullName}`}
                                            >
                                                {roles.map((role) => (
                                                    <option key={role} value={role}>
                                                        {role}
                                                    </option>
                                                ))}
                                            </select>
                                        )}
                                    </td>
                                    <td className="whitespace-nowrap opacity-80">{formatDate(user.createdAt)}</td>
                                    <td className="text-right">
                                        {!isCurrentUser && (
                                            <button
                                                type="button"
                                                className="btn btn-ghost btn-sm btn-square text-error"
                                                onClick={() => setUserToDelete(user)}
                                                aria-label={`Delete ${user.fullName}`}
                                                title="Delete user"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            )
                        })}
                        </tbody>
                    </table>

                    {visibleUsers.length === 0 && <p className="py-8 text-center opacity-70">No users match your search.</p>}
                </div>
            )}

            <ConfirmDialog
                open={userToDelete !== null}
                title="Delete user?"
                message={
                    <>
                        <span className="font-semibold">{userToDelete?.fullName}</span> will be permanently deleted. This
                        cannot be undone.
                    </>
                }
                confirmLabel="Delete user"
                isLoading={deleting}
                onConfirm={handleConfirmDelete}
                onCancel={() => setUserToDelete(null)}
            />
        </section>
    )
}

export default UsersTable