import { listVersions } from '@/lib/db/versions'
import { listTestCases } from '@/lib/db/test-cases'
import { WorkspaceClient } from './workspace-client'

export default async function PromptWorkspace({ params }: { params: { id: string } }) {
  const [versions, testCases] = await Promise.all([
    listVersions(params.id),
    listTestCases(params.id),
  ])
  if (versions.length === 0) throw new Error('Prompt has no versions')
  return (
    <WorkspaceClient
      promptId={params.id}
      initialVersions={versions}
      initialTestCases={testCases}
    />
  )
}
