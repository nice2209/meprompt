'use client'

type TestCase = {
  id: string
  [key: string]: unknown
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function TestCaseList({ promptId, initial }: { promptId: string; initial: TestCase[] }) {
  return <div className="text-muted-foreground">TestCaseList TBD</div>
}
