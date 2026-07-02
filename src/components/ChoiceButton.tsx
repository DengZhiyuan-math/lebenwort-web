interface ChoiceButtonProps {
  label: string
  onClick: () => void
  disabled: boolean
  state: 'idle' | 'correct' | 'wrong' | 'muted'
}

const stateClassName: Record<ChoiceButtonProps['state'], string> = {
  idle: 'border-slate-200 bg-white text-slate-800 hover:border-emerald-300 hover:bg-emerald-50',
  correct: 'border-emerald-500 bg-emerald-100 text-emerald-950',
  wrong: 'border-rose-400 bg-rose-100 text-rose-900',
  muted: 'border-slate-200 bg-slate-100 text-slate-400',
}

export function ChoiceButton({ label, onClick, disabled, state }: ChoiceButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`min-h-14 w-full rounded-lg border px-4 py-3 text-left text-base font-medium transition ${stateClassName[state]} ${
        disabled ? 'cursor-default' : ''
      }`}
    >
      {label}
    </button>
  )
}
