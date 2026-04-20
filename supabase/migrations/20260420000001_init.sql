-- 20260420000001_init.sql
create extension if not exists "uuid-ossp";

create table public.prompts (
  id uuid primary key default uuid_generate_v4(),
  owner_id uuid not null references auth.users(id) on delete cascade,
  title text not null,
  description text,
  category text,
  tags text[] not null default '{}',
  visibility text not null default 'private' check (visibility in ('private','public')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index prompts_owner_updated_idx on public.prompts (owner_id, updated_at desc);

create table public.prompt_versions (
  id uuid primary key default uuid_generate_v4(),
  prompt_id uuid not null references public.prompts(id) on delete cascade,
  version_number int not null,
  system_prompt text,
  user_prompt text not null,
  model text not null,
  temperature numeric(3,2) not null default 0.70,
  max_tokens int not null default 1024,
  changelog text,
  created_at timestamptz not null default now(),
  unique (prompt_id, version_number)
);
create index prompt_versions_prompt_idx on public.prompt_versions (prompt_id, version_number desc);

create table public.test_cases (
  id uuid primary key default uuid_generate_v4(),
  prompt_id uuid not null references public.prompts(id) on delete cascade,
  label text,
  input_text text not null,
  expected_format text,
  expected_constraints jsonb,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index test_cases_prompt_idx on public.test_cases (prompt_id, sort_order);

create table public.executions (
  id uuid primary key default uuid_generate_v4(),
  prompt_version_id uuid not null references public.prompt_versions(id) on delete cascade,
  test_case_id uuid references public.test_cases(id) on delete set null,
  model text not null,
  runtime_config jsonb not null,
  output_text text,
  latency_ms int,
  token_usage jsonb,
  cost_usd numeric(10,6) not null default 0,
  status text not null check (status in ('pending','running','succeeded','failed')),
  error text,
  created_at timestamptz not null default now()
);
create index executions_version_idx on public.executions (prompt_version_id, created_at desc);
create index executions_testcase_idx on public.executions (test_case_id);

create table public.feedback (
  id uuid primary key default uuid_generate_v4(),
  execution_id uuid not null references public.executions(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  comment text,
  score_accuracy int check (score_accuracy between 1 and 5),
  score_format int check (score_format between 1 and 5),
  score_usefulness int check (score_usefulness between 1 and 5),
  overall_score numeric(3,2),
  created_at timestamptz not null default now()
);
create index feedback_execution_idx on public.feedback (execution_id);

-- updated_at trigger for prompts
create or replace function public.touch_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;
create trigger prompts_touch_updated
  before update on public.prompts
  for each row execute function public.touch_updated_at();
