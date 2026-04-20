'use client'
import { diff_match_patch, DIFF_DELETE, DIFF_INSERT } from 'diff-match-patch'

export function DiffViewer({ left, right }: { left: string; right: string }) {
  const dmp = new diff_match_patch()
  const diffs = dmp.diff_main(left, right)
  dmp.diff_cleanupSemantic(diffs)
  return (
    <pre className="font-mono text-caption whitespace-pre-wrap border border-border rounded-md p-4 bg-card">
      {diffs.map(([op, data], i) => {
        if (op === DIFF_INSERT) return <ins key={i} className="bg-accent/20 text-foreground no-underline">{data}</ins>
        if (op === DIFF_DELETE) return <del key={i} className="bg-destructive/20 text-destructive">{data}</del>
        return <span key={i}>{data}</span>
      })}
    </pre>
  )
}
