interface ProgressBarProps {
    value: number
    showLabel?: boolean
}

function ProgressBar({ value, showLabel = true }: ProgressBarProps) {
    const percentage = Math.min(100, Math.max(0, value))
    const isComplete = percentage === 100

    return (
        <div className="space-y-1">
            {showLabel && (
                <div className="flex justify-between text-xs">
                    <span className="opacity-70">Progress</span>
                    <span className={`font-semibold ${isComplete ? 'text-success' : ''}`}>{percentage}%</span>
                </div>
            )}
            <div
                className="h-2 w-full overflow-hidden rounded-full bg-base-content/10"
                role="progressbar"
                aria-valuenow={percentage}
                aria-valuemin={0}
                aria-valuemax={100}
            >
                <div
                    className={`h-full rounded-full transition-all duration-500 ${
                        isComplete ? 'bg-success' : 'bg-linear-to-r from-primary to-accent'
                    }`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    )
}

export default ProgressBar