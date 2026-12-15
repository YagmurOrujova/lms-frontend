import { GraduationCap } from 'lucide-react'

function Logo() {
    return (
        <span className="flex items-center gap-2 text-xl font-extrabold tracking-tight">
      <span className="grid place-items-center w-9 h-9 rounded-xl bg-linear-to-br from-primary to-secondary text-white shadow-lg shadow-primary/30">
        <GraduationCap className="w-5 h-5" />
      </span>
      <span>
        LMS<span className="text-accent">.</span>
      </span>
    </span>
    )
}

export default Logo