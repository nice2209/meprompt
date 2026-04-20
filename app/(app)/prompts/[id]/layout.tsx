import Link from 'next/link'
import { getPrompt } from '@/lib/db/prompts'
import { WorkspaceTabs } from '@/components/feature/workspace-tabs'

export default async function PromptLayout({
  params, children,
}: { params: { id: string }; children: React.ReactNode }) {
  const prompt = await getPrompt(params.id)
  return (
    <div className="space-y-8">
      <div className="space-y-2">
        <p className="font-mono text-eyebrow uppercase text-muted-foreground">
          <Link href="/dashboard" className="hover:text-foreground">dashboard</Link>
          <span className="mx-2">/</span>
          prompt #{params.id.slice(0, 8)}
        </p>
        <h1 className="text-h1">{prompt.title}</h1>
        {prompt.description && <p className="text-muted-foreground max-w-2xl">{prompt.description}</p>}
      </div>
      <WorkspaceTabs promptId={params.id} />
      <div>{children}</div>
    </div>
  )
}
