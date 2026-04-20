# meprompt

프롬프트를 작성·테스트·비교·개선하는 로컬 워크벤치.

## Requirements
- Node.js 20+
- npm
- Docker Desktop (Supabase local stack)

## First-time setup

```bash
# 1. install deps
npm install

# 2. boot supabase local stack (docker 필요)
npx supabase start
# 출력되는 anon key, service_role key를 .env.local에 복붙

# 3. env
cp .env.local.example .env.local
# 에디터로 열어 NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY 채우기

# 4. apply migrations (schema + RLS + views)
npx supabase db reset

# 5. dev server
npm run dev
# http://localhost:3000
```

## Daily usage

```bash
npm run dev              # Next.js
# 필요 시 supabase 재기동:
npx supabase start
npx supabase stop
```

## Scripts

- `npm run dev` — Next.js dev server
- `npm run build` / `npm start` — 프로덕션 빌드
- `npm run lint` / `npm run typecheck`
- `npm test` — vitest
- `npm run db:reset` — 스키마 재적용
- `npm run db:types` — TS 타입 재생성

## Swapping LLM provider

`.env.local`의 `LLM_PROVIDER` 값을 바꾸면 됩니다.

- `mock` (기본) — API 키 불필요, 결정적 응답
- `openai` — `OPENAI_API_KEY` 필요 (MVP에서는 stub)
- `anthropic` — `ANTHROPIC_API_KEY` 필요 (MVP에서는 stub)

## RLS manual verification

두 사용자 계정(A, B)을 만들고 A로 프롬프트를 생성한 뒤,
B로 로그인해 `/prompts/:id` 로 직접 접근 시 404/권한 에러가 나와야 합니다.
