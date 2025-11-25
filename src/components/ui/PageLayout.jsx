

import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar"
import { AppSidebar } from "@/components/app-sidebar"

console.log("SidebarProvider:", SidebarProvider)
console.log("SidebarTrigger:", SidebarTrigger)
console.log("AppSidebar:", AppSidebar)

export default function Layout({ children }) {
  return (
    <SidebarProvider>
      <AppSidebar />
      <main>
        <SidebarTrigger />
        {children}
      </main>
    </SidebarProvider>
  )
}

