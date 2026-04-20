type Run = {
  id: string; status: string; model: string;
  latency_ms: number | null; token_usage: any;
  output_text: string | null; error: string | null;
  runtime_config: any; created_at: string;
}
type Case = { id: string; label: string | null; input_text: string }

export function RunViewer({ run, testCase, index }: { run: Run; testCase: Case | null; index: number }) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <span className="font-mono text-display-xl leading-none tracking-tight">#{String(index).padStart(3, '0')}</span>
        <div className="font-mono text-caption text-muted-foreground space-x-4">
          <span>{run.model}</span>
          <span>{run.latency_ms ?? '-'}ms</span>
          <span>{run.token_usage?.total ?? '-'} tok</span>
          <span className="uppercase">{run.status}</span>
        </div>
      </div>

      {testCase && (
        <section>
          <p className="font-mono text-eyebrow uppercase text-muted-foreground mb-2">input</p>
          <pre className="bg-secondary rounded-md p-4 font-mono text-caption whitespace-pre-wrap">{testCase.input_text}</pre>
        </section>
      )}

      <section>
        <p className="font-mono text-eyebrow uppercase text-muted-foreground mb-2">output</p>
        {run.status === 'failed' ? (
          <pre className="bg-destructive/10 text-destructive rounded-md p-4 font-mono text-caption whitespace-pre-wrap">{run.error ?? 'unknown error'}</pre>
        ) : (
          <pre className="bg-card border border-border rounded-md p-4 font-mono text-caption whitespace-pre-wrap">{run.output_text ?? '(pending)'}</pre>
        )}
      </section>
    </div>
  )
}
