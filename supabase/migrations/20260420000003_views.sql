-- 20260420000003_views.sql
create or replace view public.prompt_version_scores as
select
  v.id as prompt_version_id,
  v.prompt_id,
  v.version_number,
  count(distinct e.id) as execution_count,
  count(f.id) as feedback_count,
  round(avg(f.overall_score)::numeric, 2) as avg_overall,
  round(avg(f.score_accuracy)::numeric, 2) as avg_accuracy,
  round(avg(f.score_format)::numeric, 2) as avg_format,
  round(avg(f.score_usefulness)::numeric, 2) as avg_usefulness
from public.prompt_versions v
left join public.executions e on e.prompt_version_id = v.id
left join public.feedback f on f.execution_id = e.id
group by v.id, v.prompt_id, v.version_number;

create or replace view public.prompt_summary as
select
  p.id as prompt_id,
  p.owner_id,
  p.title,
  p.category,
  p.updated_at,
  coalesce(max(v.version_number), 0) as latest_version,
  count(distinct tc.id) as test_case_count,
  count(distinct e.id) as execution_count
from public.prompts p
left join public.prompt_versions v on v.prompt_id = p.id
left join public.test_cases tc on tc.prompt_id = p.id
left join public.executions e on e.prompt_version_id = v.id
group by p.id;
