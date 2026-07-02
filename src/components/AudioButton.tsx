interface AudioButtonProps {
  word: string
}

export function AudioButton({ word }: AudioButtonProps) {
  const handleSpeak = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return
    }

    window.speechSynthesis.cancel()
    const utterance = new SpeechSynthesisUtterance(word)
    utterance.lang = 'de-DE'
    utterance.rate = 0.9
    window.speechSynthesis.speak(utterance)
  }

  return (
    <button
      type="button"
      onClick={handleSpeak}
      className="rounded-md border border-slate-200 px-3 py-2 text-sm font-medium text-slate-700"
    >
      发音
    </button>
  )
}
