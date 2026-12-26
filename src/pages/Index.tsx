import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Sprout,
  TrendingUp,
  ArrowRight,
  Leaf,
  FlaskConical,
  Zap,
  Shield,
  Globe,
  CloudSun,
  MessageCircle,
  MapPin,
  BarChart3,
} from "lucide-react";
import { useTranslation } from "react-i18next";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ThemeToggle } from "@/components/ThemeToggle";

const Index = () => {
  const navigate = useNavigate();
  const { t } = useTranslation();

  const stats = [
    { value: "50K+", label: t("home.stats.farmers") },
    { value: "2M+", label: t("home.stats.predictions") },
    { value: "94%", label: t("home.stats.accuracy") },
    { value: "22", label: "Languages" },
  ];

  const features = [
    {
      title: t("home.features.crop.title"),
      desc: t("home.features.crop.desc"),
      icon: Leaf,
      url: "/crop-recommendation",
      color: "text-emerald-600",
      bg: "bg-emerald-500/10",
    },
    {
      title: t("home.features.yield.title"),
      desc: t("home.features.yield.desc"),
      icon: TrendingUp,
      url: "/yield-prediction",
      color: "text-sky-600",
      bg: "bg-sky-500/10",
    },
    {
      title: t("home.features.fertilizer.title"),
      desc: t("home.features.fertilizer.desc"),
      icon: FlaskConical,
      url: "/fertilizer-plan",
      color: "text-amber-600",
      bg: "bg-amber-500/10",
    },
    {
      title: "Live Weather & 7-Day Forecast",
      desc: "Real-time temperature, rainfall, wind, topsoil moisture, and actionable field guidance",
      icon: CloudSun,
      url: "/weather",
      color: "text-blue-600",
      bg: "bg-blue-500/10",
    },
    {
      title: "Interactive Weather Radar",
      desc: "Explore live precipitation, wind, temperature, humidity, pressure, and storm layers",
      icon: MapPin,
      url: "/map",
      color: "text-violet-600",
      bg: "bg-violet-500/10",
    },
    {
      title: "AI Agronomy Assistant",
      desc: "Instant guidance on soil health, nutrient deficiencies, crop care, and organic pest control",
      icon: MessageCircle,
      url: "/chat",
      color: "text-teal-600",
      bg: "bg-teal-500/10",
    },
  ];

  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-accent/5 pointer-events-none" />
      <div className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />

      {/* Sticky Navbar */}
      <header className="sticky top-0 z-30 border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => navigate("/")}
            className="flex items-center gap-2.5 text-left"
          >
            <div className="p-2 bg-primary rounded-xl shadow-sm">
              <Sprout className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight block leading-none">AgriAdvisor</span>
              <span className="hidden sm:block text-[11px] text-muted-foreground mt-0.5">
                Smart Agriculture Platform
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm text-muted-foreground">
            <a href="#features" className="hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="hover:text-foreground transition-colors">
              How It Works
            </a>
            <button
              type="button"
              onClick={() => navigate("/weather")}
              className="hover:text-foreground transition-colors"
            >
              Weather
            </button>
            <button
              type="button"
              onClick={() => navigate("/chat")}
              className="hover:text-foreground transition-colors"
            >
              AI Assistant
            </button>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <LanguageSelector />
            <ThemeToggle />
            <Button onClick={() => navigate("/dashboard")} size="sm" className="gap-1.5 ml-1">
              <span>{t("nav.dashboard")}</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 relative z-10">
        {/* Hero */}
        <section className="py-16 sm:py-24 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-primary/10 rounded-full text-primary text-xs sm:text-sm font-medium mb-6 border border-primary/20">
            <Zap className="h-3.5 w-3.5" />
            {t("home.trustedBy")}
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.1] mb-6">
            <span className="text-gradient">Data-Driven</span> Decisions for Every Harvest
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground mb-9 max-w-2xl mx-auto leading-relaxed">
            {t("home.subtitle")}
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              size="lg"
              onClick={() => navigate("/dashboard")}
              className="shadow-medium hover:shadow-strong transition-smooth gap-2 px-7"
            >
              Open Dashboard
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/new-prediction")}
              className="gap-2 px-7"
            >
              <BarChart3 className="h-4 w-4" />
              Run First Prediction
            </Button>
          </div>
        </section>

        {/* Metrics Strip */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-20">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 bg-card rounded-2xl border shadow-soft"
            >
              <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </section>

        {/* Features */}
        <section id="features" className="mb-20 scroll-mt-24">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold tracking-tight mb-3">
              Complete Precision Farming Toolkit
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Everything you need to evaluate soil health, choose profitable crops, monitor live weather, and plan inputs.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map(({ title, desc, icon: Icon, url, color, bg }) => (
              <Card
                key={title}
                onClick={() => navigate(url)}
                className="cursor-pointer shadow-soft hover:shadow-medium hover:border-primary/40 transition-all group"
              >
                <CardHeader>
                  <div className={`p-3 ${bg} rounded-xl w-fit mb-3`}>
                    <Icon className={`h-6 w-6 ${color}`} />
                  </div>
                  <CardTitle className="text-lg group-hover:text-primary transition-colors flex items-center justify-between gap-2">
                    <span>{title}</span>
                    <ArrowRight className="h-4 w-4 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0" />
                  </CardTitle>
                  <CardDescription className="leading-relaxed">{desc}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section id="how-it-works" className="mb-20 scroll-mt-24">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold tracking-tight mb-3">{t("home.howItWorks.title")}</h2>
            <p className="text-muted-foreground text-sm sm:text-base">
              Go from soil parameters to actionable recommendations in under a minute.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { key: "step1", num: "01" },
              { key: "step2", num: "02" },
              { key: "step3", num: "03" },
              { key: "step4", num: "04" },
            ].map(({ key, num }) => (
              <Card key={key} className="text-center shadow-soft">
                <CardContent className="pt-6 pb-6">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center mx-auto mb-4 font-bold text-lg">
                    {num}
                  </div>
                  <h3 className="font-semibold mb-1.5">{t(`home.howItWorks.${key}.title`)}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(`home.howItWorks.${key}.desc`)}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Trust strip */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-20">
          {[
            { icon: Shield, title: "Instant & Private", desc: "No sign-in required; your field records stay in your browser" },
            { icon: Globe, title: "22 Languages", desc: "Accessible across regional Indian and global languages" },
            { icon: Zap, title: "Live Weather Ready", desc: "Auto-fill field data using real-time Open-Meteo forecasts" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="flex items-start gap-3.5 p-5 bg-card rounded-2xl border shadow-soft">
              <div className="p-2 rounded-lg bg-primary/10 shrink-0">
                <Icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-sm font-semibold">{title}</p>
                <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </section>

        {/* CTA */}
        <section className="mb-20">
          <Card className="shadow-strong bg-gradient-to-br from-primary/10 via-card to-accent/10 border-primary/25">
            <CardContent className="text-center py-14 px-6">
              <h2 className="text-3xl font-bold tracking-tight mb-3">{t("home.cta.title")}</h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto text-sm sm:text-base">
                {t("home.cta.subtitle")}
              </p>
              <Button
                size="lg"
                onClick={() => navigate("/dashboard")}
                className="shadow-medium gap-2 px-8"
              >
                Launch AgriAdvisor
                <ArrowRight className="h-4 w-4" />
              </Button>
            </CardContent>
          </Card>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-card/60 py-8">
        <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-2 font-semibold text-foreground">
            <Sprout className="h-4 w-4 text-primary" />
            AgriAdvisor
          </div>
          <p className="text-xs text-center">© 2026 AgriAdvisor. Precision Farming &amp; Agronomy Platform.</p>
          <div className="flex items-center gap-4 text-xs">
            <button type="button" onClick={() => navigate("/dashboard")} className="hover:text-foreground">
              Dashboard
            </button>
            <button type="button" onClick={() => navigate("/weather")} className="hover:text-foreground">
              Weather
            </button>
            <button type="button" onClick={() => navigate("/chat")} className="hover:text-foreground">
              AI Assistant
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
