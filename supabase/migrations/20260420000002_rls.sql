-- 20260420000002_rls.sql
alter table public.prompts enable row level security;
alter table public.prompt_versions enable row level security;
alter table public.test_cases enable row level security;
alter table public.executions enable row level security;
alter table public.feedback enable row level security;

-- prompts: owner only
create policy prompts_owner_all on public.prompts
  for all using (owner_id = auth.uid()) with check (owner_id = auth.uid());

-- prompt_versions: owner of parent prompt
create policy prompt_versions_owner_all on public.prompt_versions
  for all using (
    exists (select 1 from public.prompts p where p.id = prompt_id and p.owner_id = auth.uid())
  ) with check (
    exists (select 1 from public.prompts p where p.id = prompt_id and p.owner_id = auth.uid())
  );

-- test_cases: owner of parent prompt
create policy test_cases_owner_all on public.test_cases
  for all using (
    exists (select 1 from public.prompts p where p.id = prompt_id and p.owner_id = auth.uid())
  ) with check (
    exists (select 1 from public.prompts p where p.id = prompt_id and p.owner_id = auth.uid())
  );

-- executions: owner of parent prompt (via version → prompt)
create policy executions_owner_all on public.executions
  for all using (
    exists (
      select 1 from public.prompt_versions v
      join public.prompts p on p.id = v.prompt_id
      where v.id = prompt_version_id and p.owner_id = auth.uid()
    )
  ) with check (
    exists (
      select 1 from public.prompt_versions v
      join public.prompts p on p.id = v.prompt_id
      where v.id = prompt_version_id and p.owner_id = auth.uid()
    )
  );

-- feedback: user writes own, reads own feedback on own executions
create policy feedback_owner_all on public.feedback
  for all using (
    user_id = auth.uid() and exists (
      select 1 from public.executions e
      join public.prompt_versions v on v.id = e.prompt_version_id
      join public.prompts p on p.id = v.prompt_id
      where e.id = execution_id and p.owner_id = auth.uid()
    )
  ) with check (
    user_id = auth.uid() and exists (
      select 1 from public.executions e
      join public.prompt_versions v on v.id = e.prompt_version_id
      join public.prompts p on p.id = v.prompt_id
      where e.id = execution_id and p.owner_id = auth.uid()
    )
  );
