import Link from 'next/link'
import type { Route } from 'next'
import { LayoutGrid, Plus, LogOut } from 'lucide-react'
import { signOut } from '@/app/(auth)/actions'

export function Sidebar({ userEmail }: { userEmail: string }) {
  return (
    <aside className="border-r border-border flex flex-col h-screen sticky top-0">
      <div className="px-6 py-6">
        <Link href={'/dashboard' as Route} className="font-mono text-eyebrow uppercase">
          meprompt<span className="text-accent">®</span>
        </Link>
      </div>
      <nav className="px-3 space-y-1">
        <SidebarLink href="/dashboard" icon={<LayoutGrid size={16} />}>Dashboard</SidebarLink>
        <SidebarLink href="/prompts/new" icon={<Plus size={16} />}>New prompt</SidebarLink>
      </nav>
      <div className="mt-auto border-t border-border px-6 py-4 space-y-3">
        <p className="font-mono text-caption text-muted-foreground truncate">{userEmail}</p>
        <form action={signOut}>
          <button className="flex items-center gap-2 text-caption text-muted-foreground hover:text-foreground">
            <LogOut size={14} /> Sign out
          </button>
        </form>
      </div>
    </aside>
  )
}

function SidebarLink({ href, icon, children }: { href: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <Link
      href={href as Route}
      className="flex items-center gap-2 px-3 py-2 rounded-md hover:bg-secondary text-sm"
    >
      {icon}
      {children}
    </Link>
  )
}
