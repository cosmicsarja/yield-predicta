import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation, Link } from "react-router-dom";
import { SidebarProvider, SidebarInset, SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { AppSidebar } from "@/components/AppSidebar";
import { FloatingLanguageButton } from "@/components/FloatingLanguageButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { LanguageSelector } from "@/components/LanguageSelector";
import Index from "./pages/Index";
import Dashboard from "./pages/Dashboard";
import CropRecommendation from "./pages/CropRecommendation";
import YieldPrediction from "./pages/YieldPrediction";
import FertilizerPlan from "./pages/FertilizerPlan";
import NewPrediction from "./pages/NewPrediction";
import Results from "./pages/Results";
import History from "./pages/History";
import WeatherUpdates from "./pages/WeatherUpdates";
import SmartTips from "./pages/SmartTips";
import MapView from "./pages/MapView";
import Settings from "./pages/Settings";
import Profile from "./pages/Profile";
import AgriChat from "./pages/AgriChat";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const ROUTE_TITLES: Array<{ match: (path: string) => boolean; key: string; fallback: string }> = [
  { match: (p) => p === "/dashboard", key: "nav.dashboard", fallback: "Dashboard" },
  { match: (p) => p === "/crop-recommendation", key: "nav.cropRecommendation", fallback: "Crop Recommendation" },
  { match: (p) => p === "/yield-prediction", key: "nav.yieldPrediction", fallback: "Yield Prediction" },
  { match: (p) => p === "/fertilizer-plan", key: "nav.fertilizerPlan", fallback: "Fertilizer Plan" },
  { match: (p) => p === "/new-prediction", key: "common.newPrediction", fallback: "New Prediction" },
  { match: (p) => p.startsWith("/results"), key: "nav.results", fallback: "Results Summary" },
  { match: (p) => p === "/history", key: "nav.history", fallback: "History" },
  { match: (p) => p === "/weather", key: "nav.weather", fallback: "Weather Updates" },
  { match: (p) => p === "/smart-tips", key: "nav.smartTips", fallback: "Smart Tips" },
  { match: (p) => p === "/chat", key: "nav.aiChat", fallback: "AI Chat Assistant" },
  { match: (p) => p === "/map", key: "nav.map", fallback: "Weather Map" },
  { match: (p) => p === "/settings", key: "nav.settings", fallback: "Settings" },
  { match: (p) => p === "/profile", key: "nav.profile", fallback: "Profile" },
];

const AppTopBar = () => {
  const { pathname } = useLocation();
  const { t } = useTranslation();
  const entry = ROUTE_TITLES.find((r) => r.match(pathname));
  const title = entry ? t(entry.key, entry.fallback) : "AgriAdvisor";

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-3 border-b bg-background/85 px-4 backdrop-blur-md">
      <div className="flex items-center gap-2 min-w-0">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="h-5" />
        <h2 className="text-sm sm:text-base font-semibold tracking-tight truncate">
          {title}
        </h2>
      </div>
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <LanguageSelector />
        <ThemeToggle />
        {pathname !== "/new-prediction" && (
          <Button asChild size="sm" className="hidden sm:inline-flex gap-1.5 ml-1">
            <Link to="/new-prediction">
              <Plus className="h-4 w-4" />
              <span>{t("common.newPrediction", "New Prediction")}</span>
            </Link>
          </Button>
        )}
      </div>
    </header>
  );
};

const AppLayout = ({ children }: { children: React.ReactNode }) => (
  <SidebarProvider>
    <div className="min-h-screen flex w-full bg-background">
      <AppSidebar />
      <SidebarInset className="flex-1 flex flex-col min-w-0">
        <AppTopBar />
        <div className="flex-1 min-w-0">{children}</div>
      </SidebarInset>
    </div>
  </SidebarProvider>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <FloatingLanguageButton />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/auth" element={<Navigate to="/dashboard" replace />} />
          <Route path="/about" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<AppLayout><Dashboard /></AppLayout>} />
          <Route path="/crop-recommendation" element={<AppLayout><CropRecommendation /></AppLayout>} />
          <Route path="/yield-prediction" element={<AppLayout><YieldPrediction /></AppLayout>} />
          <Route path="/fertilizer-plan" element={<AppLayout><FertilizerPlan /></AppLayout>} />
          <Route path="/new-prediction" element={<AppLayout><NewPrediction /></AppLayout>} />
          <Route path="/results" element={<AppLayout><Results /></AppLayout>} />
          <Route path="/results/:id" element={<AppLayout><Results /></AppLayout>} />
          <Route path="/history" element={<AppLayout><History /></AppLayout>} />
          <Route path="/weather" element={<AppLayout><WeatherUpdates /></AppLayout>} />
          <Route path="/smart-tips" element={<AppLayout><SmartTips /></AppLayout>} />
          <Route path="/chat" element={<AppLayout><AgriChat /></AppLayout>} />
          <Route path="/map" element={<AppLayout><MapView /></AppLayout>} />
          <Route path="/settings" element={<AppLayout><Settings /></AppLayout>} />
          <Route path="/profile" element={<AppLayout><Profile /></AppLayout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
