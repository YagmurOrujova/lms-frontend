import type { ReactNode } from 'react'
import { TriangleAlert } from 'lucide-react'

interface ConfirmDialogProps {
    open: boolean
    title: string
    message: ReactNode
    confirmLabel: string
    isLoading?: boolean
    onConfirm: () => void
    onCancel: () => void
}

function ConfirmDialog({ open, title, message, confirmLabel, isLoading = false, onConfirm, onCancel }: ConfirmDialogProps) {
    return (
        <div className={`modal ${open ? 'modal-open' : ''}`} role="dialog" aria-modal="true">
            <div className="modal-box bg-base-100 border border-base-content/10 shadow-2xl space-y-4">
                <div className="flex items-start gap-4">
          <span className="grid place-items-center w-12 h-12 shrink-0 rounded-full bg-error/15 text-error">
            <TriangleAlert className="w-6 h-6" />
          </span>
                    <div>
                        <h3 className="text-lg font-extrabold">{title}</h3>
                        <p className="mt-1 text-sm opacity-80">{message}</p>
                    </div>
                </div>
                <div className="modal-action">
                    <button type="button" className="btn btn-ghost" onClick={onCancel} disabled={isLoading}>
                        Cancel
                    </button>
                    <button type="button" className="btn btn-error" onClick={onConfirm} disabled={isLoading}>
                        {isLoading && <span className="loading loading-spinner loading-sm"></span>}
                        {confirmLabel}
                    </button>
                </div>
            </div>
            <button type="button" className="modal-backdrop bg-black/60" onClick={onCancel} aria-label="Close"></button>
        </div>
    )
}

export default ConfirmDialog