import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Lightbulb, Sprout, Droplets, Bug, Sun, Wind, Search } from "lucide-react";
import { useTranslation } from "react-i18next";

const tipSections = [
  {
    id: "soil",
    categoryKey: "smartTips.soil",
    icon: Sprout,
    color: "text-emerald-600",
    bg: "bg-emerald-500/10",
    border: "border-emerald-500/20",
    tips: [
      "Test soil pH regularly — most crops thrive in the 6.0–7.0 pH range.",
      "Add organic matter like compost to improve soil structure and water retention.",
      "Rotate cereals with legumes to prevent nutrient depletion and disease buildup.",
      "Use cover crops during off-seasons to protect topsoil from erosion.",
      "Monitor soil moisture before irrigating — overwatering stresses roots as much as drought.",
    ],
  },
  {
    id: "water",
    categoryKey: "smartTips.water",
    icon: Droplets,
    color: "text-blue-600",
    bg: "bg-blue-500/10",
    border: "border-blue-500/20",
    tips: [
      "Water early morning or late evening to minimize evaporation losses.",
      "Adopt drip irrigation for 30–50% water savings compared to flood methods.",
      "Apply organic mulch around plants to conserve soil moisture.",
      "Collect rainwater during wet months to supplement dry-season irrigation.",
      "Check moisture 10 cm deep before watering to prevent unnecessary irrigation.",
    ],
  },
  {
    id: "pest",
    categoryKey: "smartTips.pest",
    icon: Bug,
    color: "text-rose-600",
    bg: "bg-rose-500/10",
    border: "border-rose-500/20",
    tips: [
      "Use companion planting — marigolds naturally deter several common pests.",
      "Protect beneficial insects such as ladybugs, lacewings, and hoverflies.",
      "Remove heavily infected leaves or plants early to halt disease spread.",
      "Use cold-pressed neem oil sprays as an effective botanical pest deterrent.",
      "Scout fields weekly so infestations are caught before thresholds spike.",
    ],
  },
  {
    id: "seasonal",
    categoryKey: "smartTips.seasonal",
    icon: Sun,
    color: "text-orange-600",
    bg: "bg-orange-500/10",
    border: "border-orange-500/20",
    tips: [
      "Select drought-tolerant varieties in low-rainfall or rainfed regions.",
      "Use shade nets during extreme heatwaves to protect tender seedlings.",
      "Establish windbreaks around exposed plots to reduce lodging and erosion.",
      "Check 7-day weather forecasts before sowing, spraying, or fertilizing.",
      "Plan harvests ahead of heavy rain to protect grain quality and reduce spoilage.",
    ],
  },
  {
    id: "harvest",
    categoryKey: "smartTips.harvest",
    icon: Wind,
    color: "text-violet-600",
    bg: "bg-violet-500/10",
    border: "border-violet-500/20",
    tips: [
      "Apply fertilizers based on soil test results instead of fixed guesswork.",
      "Split nitrogen applications across growth stages to reduce leaching losses.",
      "Avoid over-fertilizing — excess nutrients harm crops and raise input costs.",
      "Incorporate green manure crops to boost organic nitrogen naturally.",
      "Balance N-P-K ratios carefully around crop stage and target yield.",
    ],
  },
];

export default function SmartTips() {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("all");

  const filteredSections = useMemo(() => {
    const q = search.trim().toLowerCase();
    return tipSections
      .filter((section) => activeCategory === "all" || section.id === activeCategory)
      .map((section) => ({
        ...section,
        tips: q ? section.tips.filter((tip) => tip.toLowerCase().includes(q)) : section.tips,
      }))
      .filter((section) => section.tips.length > 0);
  }, [search, activeCategory]);

  return (
    <div className="container mx-auto p-4 sm:p-6 max-w-6xl space-y-6">
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold flex items-center gap-2.5">
          <Lightbulb className="h-7 w-7 text-primary" />
          {t("smartTips.title")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">{t("smartTips.subtitle")}</p>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col sm:flex-row gap-3 sm:items-center">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-muted-foreground absolute left-3 top-1/2 -translate-y-1/2" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search farming tips..."
            className="pl-9"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          <Button
            size="sm"
            variant={activeCategory === "all" ? "default" : "outline"}
            onClick={() => setActiveCategory("all")}
            className="h-8 text-xs rounded-full"
          >
            All
          </Button>
          {tipSections.map((section) => (
            <Button
              key={section.id}
              size="sm"
              variant={activeCategory === section.id ? "default" : "outline"}
              onClick={() => setActiveCategory(section.id)}
              className="h-8 text-xs rounded-full"
            >
              {t(section.categoryKey)}
            </Button>
          ))}
        </div>
      </div>

      {filteredSections.length === 0 ? (
        <Card className="shadow-soft">
          <CardContent className="py-12 text-center text-sm text-muted-foreground">
            No tips match your search query.
          </CardContent>
        </Card>
      ) : (
        <div className="grid md:grid-cols-2 gap-5">
          {filteredSections.map((section) => {
            const Icon = section.icon;
            return (
              <Card key={section.id} className={`border ${section.border} shadow-soft hover:shadow-medium transition-smooth`}>
                <CardHeader className="pb-3">
                  <CardTitle className="flex items-center gap-2.5 text-base">
                    <div className={`p-2 rounded-lg ${section.bg}`}>
                      <Icon className={`h-5 w-5 ${section.color}`} />
                    </div>
                    <span>{t(section.categoryKey)}</span>
                  </CardTitle>
                  <CardDescription className="text-xs">
                    {section.tips.length} actionable field guidelines
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2.5">
                    {section.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2.5 text-sm leading-relaxed">
                        <span className={`font-bold shrink-0 ${section.color}`}>•</span>
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      <Card className="bg-primary/5 border-primary/20 shadow-soft">
        <CardHeader className="pb-2">
          <CardTitle className="text-base">Seasonal Best Practice</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground leading-relaxed">
            Maintain a simple seasonal log of sowing dates, weather swings, nutrient inputs, and final yields. Combining field history with regular soil testing delivers more reliable productivity gains than one-size-fits-all schedules.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
