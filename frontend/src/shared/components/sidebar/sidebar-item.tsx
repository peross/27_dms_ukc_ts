import { ChevronRight } from "lucide-react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/shared/components/ui/collapsible"
import {
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarMenuBadge,
} from "@/shared/components/ui/sidebar"
import type { SidebarItem as SidebarItemType } from "@/shared/types/sidebar"
import { cn } from "@/lib/utils"

interface SidebarItemProps {
  item: SidebarItemType
  isActive?: boolean
  isNested?: boolean
}

export function SidebarItem({ item, isActive = false, isNested = false }: SidebarItemProps) {
  const hasChildren = item.children && item.children.length > 0

  // If this is a nested item (child of a collapsible), render as sub-item
  if (isNested) {
    return (
      <SidebarMenuSubItem>
        {hasChildren ? (
          <Collapsible asChild>
            <>
              <CollapsibleTrigger asChild>
                <SidebarMenuSubButton isActive={isActive} className="group/collapsible">
                  <item.icon />
                  <span>{item.label}</span>
                  {item.badge && (
                    <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                  )}
                  <ChevronRight
                    className={cn(
                      "ml-auto transition-transform duration-200",
                      "group-data-[state=open]/collapsible:rotate-90"
                    )}
                  />
                </SidebarMenuSubButton>
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SidebarMenuSub>
                  {item.children?.map((child) => (
                    <SidebarItem key={child.id} item={child} isNested={true} />
                  ))}
                </SidebarMenuSub>
              </CollapsibleContent>
            </>
          </Collapsible>
        ) : (
          <SidebarMenuSubButton
            asChild={!!item.href}
            href={item.href}
            isActive={isActive}
            {...(item.disabled && !item.href ? { disabled: item.disabled } : {})}
          >
            {item.href ? (
              <a href={item.href} aria-disabled={item.disabled}>
                <item.icon />
                <span>{item.label}</span>
                {item.badge && (
                  <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                )}
              </a>
            ) : (
              <>
                <item.icon />
                <span>{item.label}</span>
                {item.badge && (
                  <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
                )}
              </>
            )}
          </SidebarMenuSubButton>
        )}
      </SidebarMenuSubItem>
    )
  }

  // Top-level item with children (collapsible)
  if (hasChildren) {
    return (
      <Collapsible asChild>
        <SidebarMenuItem>
          <CollapsibleTrigger asChild>
            <SidebarMenuButton
              tooltip={item.label}
              isActive={isActive}
              className="group/collapsible"
            >
              <item.icon />
              <span>{item.label}</span>
              {item.badge && (
                <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
              )}
              <ChevronRight
                className={cn(
                  "ml-auto transition-transform duration-200",
                  "group-data-[state=open]/collapsible:rotate-90"
                )}
              />
            </SidebarMenuButton>
          </CollapsibleTrigger>
          <CollapsibleContent>
            <SidebarMenuSub>
              {item.children?.map((child) => (
                <SidebarItem key={child.id} item={child} isNested={true} />
              ))}
            </SidebarMenuSub>
          </CollapsibleContent>
        </SidebarMenuItem>
      </Collapsible>
    )
  }

  // Regular top-level menu item
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        tooltip={item.label}
        isActive={isActive}
        asChild={!!item.href}
        disabled={item.disabled}
      >
        {item.href ? (
          <a href={item.href}>
            <item.icon />
            <span>{item.label}</span>
            {item.badge && (
              <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
            )}
          </a>
        ) : (
          <>
            <item.icon />
            <span>{item.label}</span>
            {item.badge && (
              <SidebarMenuBadge>{item.badge}</SidebarMenuBadge>
            )}
          </>
        )}
      </SidebarMenuButton>
    </SidebarMenuItem>
  )
}

