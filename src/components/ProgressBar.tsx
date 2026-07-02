interface ProgressBarProps {
  current: number
  total: number
}

export function ProgressBar({ current, total }: ProgressBarProps) {
  const ratio = total === 0 ? 0 : Math.min(current / total, 1)

  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm text-slate-500">
        <span>学习进度</span>
        <span>
          {Math.min(current, total)}/{total}
        </span>
      </div>
      <div className="h-2 rounded-full bg-slate-200">
        <div
          className="h-2 rounded-full bg-emerald-500 transition-[width]"
          style={{ width: `${ratio * 100}%` }}
        />
      </div>
    </div>
  )
}
