import { NavLink } from "react-router-dom";
import {
  Home,
  Sprout,
  BarChart3,
  Beaker,
  ClipboardList,
  History,
  CloudSun,
  Lightbulb,
  Settings,
  MapPin,
  MessageCircle,
  User,
  Sparkles,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useTranslation } from "react-i18next";

export function AppSidebar() {
  const { t } = useTranslation();

  const sections = [
    {
      label: "Overview",
      items: [
        { title: t("nav.dashboard"), url: "/dashboard", icon: Home },
      ],
    },
    {
      label: "Predictions",
      items: [
        { title: t("common.newPrediction"), url: "/new-prediction", icon: Sparkles },
        { title: t("nav.cropRecommendation"), url: "/crop-recommendation", icon: Sprout },
        { title: t("nav.yieldPrediction"), url: "/yield-prediction", icon: BarChart3 },
        { title: t("nav.fertilizerPlan"), url: "/fertilizer-plan", icon: Beaker },
        { title: t("nav.results"), url: "/results", icon: ClipboardList },
        { title: t("nav.history"), url: "/history", icon: History },
      ],
    },
    {
      label: "Field Tools",
      items: [
        { title: t("nav.weather"), url: "/weather", icon: CloudSun },
        { title: t("nav.map"), url: "/map", icon: MapPin },
        { title: t("nav.smartTips"), url: "/smart-tips", icon: Lightbulb },
        { title: t("nav.aiChat"), url: "/chat", icon: MessageCircle },
      ],
    },
    {
      label: "Workspace",
      items: [
        { title: t("nav.profile"), url: "/profile", icon: User },
        { title: t("nav.settings"), url: "/settings", icon: Settings },
      ],
    },
  ];

  return (
    <Sidebar className="border-r border-border">
      <SidebarHeader className="p-0">
        <NavLink
          to="/"
          className="flex items-center gap-3 px-4 py-4 border-b border-border hover:bg-muted/40 transition-smooth"
        >
          <div className="p-2 bg-primary rounded-xl shadow-sm">
            <Sprout className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <h2 className="font-bold text-base leading-tight tracking-tight truncate">AgriAdvisor</h2>
            <p className="text-[11px] text-muted-foreground truncate">Smart Agriculture Platform</p>
          </div>
        </NavLink>
      </SidebarHeader>

      <SidebarContent className="px-2 py-2">
        {sections.map((section) => (
          <SidebarGroup key={section.label} className="py-1.5">
            <SidebarGroupLabel className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground/80 px-2">
              {section.label}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {section.items.map((item) => (
                  <SidebarMenuItem key={item.url}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        className={({ isActive }) =>
                          isActive
                            ? "bg-primary/10 text-primary font-medium rounded-lg"
                            : "text-foreground/80 hover:bg-muted hover:text-foreground rounded-lg transition-colors"
                        }
                      >
                        <item.icon className="h-4 w-4 shrink-0" />
                        <span className="truncate">{item.title}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="p-3 border-t border-border">
        <div className="rounded-lg bg-primary/5 border border-primary/15 px-3 py-2.5">
          <p className="text-xs font-medium text-foreground">Live Weather Connected</p>
          <p className="text-[11px] text-muted-foreground mt-0.5">
            Open-Meteo forecasts &amp; local offline analysis ready.
          </p>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
