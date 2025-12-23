import { SidebarInset, SidebarTrigger } from "@/shared/components/ui/sidebar"
import { AppSidebar, SidebarProvider } from "@/shared/components/sidebar/sidebar"
import type { SidebarItem } from "@/shared/types/sidebar"
import type { UserProfile } from "@/shared/types/user"

interface SidebarLayoutProps {
  children: React.ReactNode
  items: SidebarItem[]
  user?: UserProfile
  onLogout?: () => void
}

export function SidebarLayout({
  children,
  items,
  user,
  onLogout,
}: SidebarLayoutProps) {
  return (
    <SidebarProvider>
      <AppSidebar items={items} user={user} onLogout={onLogout} />
      <SidebarInset>
        <header className="flex h-11 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <div className="flex-1" />
        </header>
        <main className="flex-1 overflow-auto p-4">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  )
}

