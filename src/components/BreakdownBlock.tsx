import type { WordPart } from '../domain/types'

interface BreakdownBlockProps {
  parts: WordPart[]
}

export function BreakdownBlock({ parts }: BreakdownBlockProps) {
  return (
    <section className="rounded-lg bg-slate-50 p-4">
      <h3 className="text-sm font-medium text-slate-500">拆词记忆</h3>
      <div className="mt-3 flex flex-wrap gap-2">
        {parts.map((part) => (
          <div key={`${part.text}-${part.meaningZh}`} className="rounded-md bg-white px-3 py-2 shadow-sm">
            <div className="text-sm font-semibold text-slate-900">{part.text}</div>
            <div className="mt-1 text-xs text-slate-500">{part.meaningZh}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
