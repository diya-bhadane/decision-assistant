// src/components/ui/LoadingSpinner.jsx

export default function LoadingSpinner({ message = 'Loading…' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16">
      {/* Animated ring */}
      <div className="w-10 h-10 rounded-full border-2 border-ink-100 border-t-sage-500 animate-spin" />
      <p className="text-sm text-ink-400 font-body">{message}</p>
    </div>
  )
}
