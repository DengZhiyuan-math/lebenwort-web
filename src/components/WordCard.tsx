import type { VocabularyItem } from '../domain/types'
import { AudioButton } from './AudioButton'
import { BreakdownBlock } from './BreakdownBlock'
import { ChoiceButton } from './ChoiceButton'

interface FeedbackState {
  selectedChoiceIndex: number
  correctChoiceIndex: number
}

interface WordCardProps {
  word: VocabularyItem
  isAnswerLocked: boolean
  feedback: FeedbackState | null
  onChoiceSelect: (choiceIndex: number) => void
}

export function WordCard({ word, isAnswerLocked, feedback, onChoiceSelect }: WordCardProps) {
  const getChoiceState = (choiceIndex: number): 'idle' | 'correct' | 'wrong' | 'muted' => {
    if (!feedback) {
      return 'idle'
    }
    if (choiceIndex === feedback.correctChoiceIndex) {
      return 'correct'
    }
    if (choiceIndex === feedback.selectedChoiceIndex) {
      return 'wrong'
    }
    return 'muted'
  }

  return (
    <section className="space-y-4 rounded-lg border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="text-sm text-slate-500">德语词</div>
          <h2 className="mt-2 text-4xl font-semibold text-slate-950">{word.word}</h2>
        </div>
        <AudioButton word={word.word} />
      </div>

      <BreakdownBlock parts={word.parts} />

      <section className="space-y-3 rounded-lg bg-amber-50 p-4">
        <div>
          <div className="text-sm font-medium text-amber-900">中文记忆提示</div>
          <p className="mt-1 text-sm leading-6 text-amber-950">{word.memoryHintZh}</p>
        </div>
        <div>
          <div className="text-sm font-medium text-amber-900">例句</div>
          <p className="mt-1 text-sm font-medium text-slate-900">{word.example.de}</p>
          <p className="mt-1 text-sm text-slate-600">{word.example.zh}</p>
        </div>
      </section>

      <section>
        <div className="mb-3 text-sm font-medium text-slate-500">它的中文意思是哪个？</div>
        <div className="grid gap-3">
          {word.choices.map((choice, index) => (
            <ChoiceButton
              key={`${word.id}-${choice}`}
              label={choice}
              onClick={() => onChoiceSelect(index)}
              disabled={isAnswerLocked}
              state={getChoiceState(index)}
            />
          ))}
        </div>
      </section>
    </section>
  )
}
