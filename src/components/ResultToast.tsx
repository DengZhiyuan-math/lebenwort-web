interface ResultToastProps {
  isCorrect: boolean
}

export function ResultToast({ isCorrect }: ResultToastProps) {
  return (
    <div
      className={`rounded-lg px-4 py-3 text-sm font-medium ${
        isCorrect ? 'bg-emerald-100 text-emerald-900' : 'bg-rose-100 text-rose-900'
      }`}
    >
      {isCorrect ? '答对了，继续保持。' : '这题先记一下，等会儿还会再见到它。'}
    </div>
  )
}
