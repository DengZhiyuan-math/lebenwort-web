# AI-SPEC

## Scope

This MVP does not use network AI inference. The "AI" surface here is limited to structured learning hints embedded in local content and client-side speech synthesis for German pronunciation.

## User Goal

Help Chinese-speaking beginners recognize practical German survival vocabulary in daily scenes with low friction and strong immediate feedback.

## Interaction Contract

- Show one real word at a time from a local scene pack.
- Support recognition through decomposition, memory hint, and example sentence.
- Ask a four-choice Chinese meaning question.
- Reinsert missed words later in the same session.
- Persist progress locally for continuity across refreshes.

## Guardrails

- No free-text spelling tasks
- No grammar drills
- No gender/article quizzes
- No backend or account system
- No synthetic/generated vocabulary beyond the curated JSON packs

## Evaluation Signals

- A learner can finish a 10-word scene session on mobile.
- Wrong answers return later without duplicate-loop bugs.
- Progress survives refresh.
- Review list reflects mistakes and low mastery.
