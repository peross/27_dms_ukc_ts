import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarProvider,
  useSidebar,
} from "@/shared/components/ui/sidebar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu"
import { SidebarItem } from "./sidebar-item"
import type { SidebarItem as SidebarItemType } from "@/shared/types/sidebar"
import type { UserProfile } from "@/shared/types/user"
import { cn } from "@/lib/utils"
import { LogOut, User } from "lucide-react"

export interface AppSidebarProps {
  items: SidebarItemType[]
  user?: UserProfile
  onLogout?: () => void
}

function SidebarLogo() {
  const { state } = useSidebar()
  const isCollapsed = state === "collapsed"

  return (
    <div
      className={cn(
        "flex items-center gap-2 px-2 py-1.5",
        isCollapsed && "justify-center"
      )}
    >
      <div className="flex aspect-square size-8 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
        <span className="text-sm font-semibold">DMS</span>
      </div>
      {!isCollapsed && (
        <div className="grid flex-1 text-left text-sm leading-tight">
          <span className="truncate font-semibold">Document Management</span>
          <span className="truncate text-xs text-sidebar-foreground/70">
            System
          </span>
        </div>
      )}
    </div>
  )
}

interface SidebarUserProfileProps {
  user?: UserProfile
  onLogout?: () => void
}

function SidebarUserProfile({ user, onLogout }: SidebarUserProfileProps) {
  const { state } = useSidebar()
  const isCollapsed = state === "collapsed"

  const defaultUser: UserProfile = {
    name: "John Doe",
    email: "john.doe@example.com",
  }

  const userData = user || defaultUser

  const handleLogout = () => {
    if (onLogout) {
      onLogout()
    } else {
      // Default logout behavior
      console.log("Logout clicked")
    }
  }

  return (
    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button
                className={cn(
                  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm outline-none transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus:bg-sidebar-accent focus:text-sidebar-accent-foreground",
                  isCollapsed && "justify-center"
                )}
              >
                {userData.avatar ? (
                  <img
                    src={userData.avatar}
                    alt={userData.name}
                    className="size-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex aspect-square size-8 items-center justify-center rounded-full bg-sidebar-accent text-sidebar-accent-foreground">
                    <User className="size-4" />
                  </div>
                )}
                {!isCollapsed && (
                  <div className="grid flex-1 text-left text-sm leading-tight min-w-0">
                    <span className="truncate font-medium">{userData.name}</span>
                    <span className="truncate text-xs text-sidebar-foreground/70">
                      {userData.email}
                    </span>
                  </div>
                )}
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-56"
              align={isCollapsed ? "center" : "end"}
              side={isCollapsed ? "right" : "top"}
            >
              <DropdownMenuLabel>
                <div className="flex flex-col space-y-1">
                  <p className="text-sm font-medium leading-none">
                    {userData.name}
                  </p>
                  <p className="text-xs leading-none text-muted-foreground">
                    {userData.email}
                  </p>
                </div>
              </DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Logout</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
  )
}

function AppSidebar(props: AppSidebarProps) {
  const { items, user, onLogout } = props
  return (
    <Sidebar collapsible="icon">
      <SidebarHeader>
        <SidebarLogo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarItem key={item.id} item={item} />
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarUserProfile user={user} onLogout={onLogout} />
    </Sidebar>
  )
}

export { AppSidebar, SidebarProvider }