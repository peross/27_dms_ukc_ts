import {
  Home,
  FileText,
  Settings,
  Users,
  Folder,
  Image,
  File,
  FolderOpen,
} from "lucide-react"
import type { SidebarItem } from "@/shared/types/sidebar"

export const sidebarItems: SidebarItem[] = [
  {
    id: "home",
    label: "Home",
    icon: Home,
    href: "/",
  },
  {
    id: "documents",
    label: "Documents",
    icon: FileText,
    children: [
      {
        id: "all-documents",
        label: "All Documents",
        icon: File,
        href: "/documents",
      },
      {
        id: "folders",
        label: "Folders",
        icon: Folder,
        children: [
          {
            id: "folder-1",
            label: "Project Files",
            icon: FolderOpen,
            href: "/documents/folders/project-files",
          },
          {
            id: "folder-2",
            label: "Archive",
            icon: FolderOpen,
            href: "/documents/folders/archive",
          },
        ],
      },
      {
        id: "images",
        label: "Images",
        icon: Image,
        href: "/documents/images",
      },
    ],
  },
  {
    id: "users",
    label: "Users",
    icon: Users,
    href: "/users",
    badge: 12,
  },
  {
    id: "settings",
    label: "Settings",
    icon: Settings,
    href: "/settings",
  },
]

