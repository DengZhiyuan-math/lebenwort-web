# LebenWort Web

LebenWort Web is a Chinese-first German survival vocabulary recognition MVP built as a static React app. It focuses on scene-based recognition instead of spelling, grammar, or word production.

## Stack

- Vite
- React + TypeScript
- React Router
- Tailwind CSS
- Zustand
- localStorage
- Vitest

## Routes

- `/` scene selection
- `/scenes/:sceneId` scene overview
- `/learn/:sceneId` learning session
- `/review` review list

## Local development

```bash
npm install
npm run dev
```

## Quality checks

```bash
npm run validate:wordpacks
npm run test
npm run build
npm run check
```

## Product behavior

- Two initial scenes: `doctor` and `supermarket`
- Each scene ships with exactly 10 local JSON words
- Wrong answers are reinserted later in the same session
- Progress is saved after every answer under `lebenwort.progress.v1`
- Refreshing the page keeps progress
- Review page surfaces wrong or still-fragile words
