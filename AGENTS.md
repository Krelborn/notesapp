# AGENTS.md

This file provides guidance for coding agents working in this repository.

## Project Summary
- Stack: `React 19` + `Vite` + `TypeScript` + `@tanstack/react-router` / `@tanstack/react-start`
- App source lives in `src/`.
- File-based routes are in `src/routes/`.

## Common Commands
- Install deps: `npm install`
- Start dev server: `npm run dev`
- Build: `npm run build`

## Routing Conventions
- Define routes with `createFileRoute(...)`.
- Keep route modules in `src/routes/`.
- Treat `src/routeTree.gen.ts` as generated output. Do not hand-edit it unless explicitly asked.

## API Route Notes
- API handlers are implemented in route files (example: `src/routes/api/hello.ts`).
- Return standard `Response` objects with explicit headers where relevant.

## TypeScript and Style
- Follow existing TypeScript style in nearby files.
- Prefer small, focused changes over broad refactors.
- Preserve existing import style and project structure unless there is a clear reason to change.

## Validation Before Hand-off
- Run `npm run build` after meaningful changes.
- If behavior changes, include a short note describing what was verified and how.

## Agent Working Rules
- Do not revert user-authored changes you did not make.
- Avoid touching unrelated files.
- If requirements are ambiguous, implement the smallest safe change and document assumptions.
