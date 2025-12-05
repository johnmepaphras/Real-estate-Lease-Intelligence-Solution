import { 
  LayoutDashboard, 
  Upload, 
  FileText, 
  CheckSquare, 
  BarChart3, 
  Settings,
  Zap,
  GitBranch,
  Play,
  History,
  Server
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";

const mainItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Revolv AI", url: "/demo", icon: Play },
  { title: "Upload Documents", url: "/upload", icon: Upload },
  { title: "Documents", url: "/documents", icon: FileText },
  { title: "Processing Journey", url: "/process-journey", icon: GitBranch },
  { title: "Review & Validate", url: "/review", icon: CheckSquare },
];

const analyticsItems = [
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "Audit Logs", url: "/audit-logs", icon: History },
  { title: "API Logs", url: "/api-logs", icon: Server },
  { title: "Integrations", url: "/integrations", icon: Zap },
];

const settingsItems = [
  { title: "Settings", url: "/settings", icon: Settings },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const currentPath = location.pathname;
  const collapsed = state === "collapsed";

  const isActive = (path: string) => {
    if (path === "/") return currentPath === "/";
    return currentPath.startsWith(path);
  };

  return (
<Sidebar className={collapsed ? "w-16" : "w-64"} collapsible="icon">
  <SidebarHeader className="border-b border-sidebar-border px-4 py-6">
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <img
          src="/slikklogo.svg"
          alt="Slikk Logo"
          className="h-8"
        />

        {/* Optional Icon Block
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-accent">
          <Zap className="h-6 w-6 text-white" />
        </div>
        */}

        {!collapsed && (
          <div>
            <h2 className="text-lg font-bold text-sidebar-foreground">
              Revolv AI
            </h2>
            <p className="text-xs text-sidebar-foreground/60">
              Lease Intelligence
            </p>
          </div>
        )}
      </div>
    </div>
  </SidebarHeader>


      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Main</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {mainItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink 
                      to={item.url} 
                      end={item.url === "/"}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    >
                      <item.icon className="h-5 w-5" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel>Insights</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {analyticsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink 
                      to={item.url}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    >
                      <item.icon className="h-5 w-5" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {settingsItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink 
                      to={item.url}
                      className="flex items-center gap-3 px-3 py-2 rounded-lg transition-colors hover:bg-sidebar-accent"
                      activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium"
                    >
                      <item.icon className="h-5 w-5" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="border-t border-sidebar-border p-4">
        {!collapsed && (
          <div className="rounded-lg bg-sidebar-accent/50 p-3">
            <p className="text-xs font-medium text-sidebar-foreground">AI Processing Active</p>
            <p className="text-xs text-sidebar-foreground/60 mt-1">3 documents in queue</p>
          </div>
        )}
      </SidebarFooter>
    </Sidebar>
  );
}
