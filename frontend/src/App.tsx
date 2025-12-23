import { SidebarLayout } from "@/shared/components/layout/sidebar-layout"
import { sidebarItems } from "@/shared/config/sidebar-config"

function App() {
  return (
    <SidebarLayout items={sidebarItems}>
      <div className="space-y-4">
        <h1 className="text-2xl font-bold">Welcome to Document Management System</h1>
        <p className="text-muted-foreground">
          Use the sidebar to navigate through the application.
        </p>
      </div>
    </SidebarLayout>
  )
}

export default App
