import { Sidebar } from './sidebar'
import { Topbar } from './topbar'

export function AppShell({ userEmail, children }: { userEmail: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen grid grid-cols-[230px_1fr]">
      <Sidebar userEmail={userEmail} />
      <div className="flex flex-col min-w-0">
        <Topbar />
        <main className="flex-1 min-w-0 p-8">{children}</main>
      </div>
    </div>
  )
}
