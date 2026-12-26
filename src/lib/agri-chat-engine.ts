import { fetchPredictionHistory } from "@/lib/dashboard-data";
import { loadProfile } from "@/lib/local-profile";

const formatRecentSummary = async (): Promise<string> => {
  const history = await fetchPredictionHistory(3);
  const profile = loadProfile();

  if (history.length === 0) {
    const loc = profile.farm_location ? ` in ${profile.farm_location}` : "";
    return `You don't have any saved soil predictions yet${loc}. Head to **New Prediction** or **Crop Recommendation** to enter your NPK, pH, temperature, rainfall, and soil moisture values — once saved, I'll reference them directly in our chats.`;
  }

  const lines = history.map(({ input, result }, idx) => {
    const date = new Date(input.created_at).toLocaleDateString();
    return `${idx + 1}. **${result?.best_crop ?? "Analysis"}** (${date})\n   - Soil: N=${input.nitrogen}, P=${input.phosphorus}, K=${input.potassium} kg/ha · pH ${input.ph_level}\n   - Climate: ${input.temperature}°C, ${input.rainfall} mm rain, ${input.soil_moisture}% moisture\n   - Yield Forecast: **${result?.yield_prediction.toLocaleString() ?? "N/A"} kg/ha**\n   - Fertilizer: ${result?.fertilizer_plan ?? "N/A"}`;
  });

  const latest = history[0];
  const tips: string[] = [];
  if (latest.input.ph_level < 6.0) tips.push("Your latest soil pH is acidic — consider applying agricultural lime (500 kg/ha).");
  if (latest.input.ph_level > 7.5) tips.push("Your latest soil pH is alkaline — consider elemental sulfur or organic compost to lower pH.");
  if (latest.input.nitrogen < 60) tips.push("Nitrogen is below optimal (90 kg/ha) — split Urea or compost applications can boost growth.");
  if (latest.input.soil_moisture < 30) tips.push("Soil moisture is low — prioritize drip irrigation or mulching.");

  return `Here are your most recent saved analyses:\n\n${lines.join("\n\n")}${
    tips.length ? `\n\n**Key Takeaways:**\n${tips.map((tip) => `- ${tip}`).join("\n")}` : "\n\nYour latest soil parameters look well balanced for routine crop management."
  }`;
};

export const generateAgriChatReply = async (userMessage: string): Promise<string> => {
  const q = userMessage.toLowerCase();
  const profile = loadProfile();
  const locationNote = profile.farm_location ? ` for ${profile.farm_location}` : "";

  if (/(my data|my soil|my prediction|last prediction|recent|history|summary|report)/.test(q)) {
    return formatRecentSummary();
  }

  if (/(high rainfall|heavy rain|monsoon|flood|waterlog|excess water)/.test(q)) {
    return `**Best Crops for High Rainfall Areas:**\n- **Rice (Paddy):** Thrives in standing water and warm humid conditions.\n- **Sugarcane:** High water requirement with strong yield response in deep soils.\n- **Jute & Taro:** Well-suited to wet tropical plains.\n- **Turmeric & Ginger:** Perform well on raised beds with reliable drainage.\n\n**Field Management Tips:**\n- Construct peripheral drainage channels to prevent root asphyxiation.\n- Use raised beds for vegetables and delay top-dressing urea during heavy downpours to avoid leaching.\n- Scout for fungal diseases (blast, blight) after prolonged wet spells.`;
  }

  if (/(ph|acid|alkaline|soil health|improve soil)/.test(q)) {
    return `**How to Improve Soil pH & Structure Naturally:**\n\n**If Soil Is Too Acidic (pH < 6.0):**\n- Apply **agricultural lime** or dolomitic lime (400–600 kg/ha depending on buffer capacity).\n- Incorporate wood ash lightly for small plots.\n- Add well-decomposed compost to buffer pH swings.\n\n**If Soil Is Too Alkaline (pH > 7.5):**\n- Apply **elemental sulfur** (150–250 kg/ha) or gypsum (calcium sulfate) in sodic soils.\n- Add acidic organic matter such as pine needles, peat, or composted manure.\n\n**Long-Term Practice:** Re-test soil every 6–12 months and rotate legumes to keep microbial activity high.`;
  }

  if (/(nitrogen|deficiency|yellow leaves|chlorosis|npk|urea|fertilizer|dap|mop|potassium|phosphorus)/.test(q)) {
    return `**Diagnosing & Managing NPK Nutrients:**\n\n- **Nitrogen (N) Deficiency:** Pale/yellowing older leaves (chlorosis), stunted growth, weak stems.\n  *Fix:* Split-apply Urea (46% N), composted manure, or grow green manure (dhaincha/sunhemp).\n- **Phosphorus (P) Deficiency:** Purplish tint on older leaves, poor root development, delayed flowering.\n  *Fix:* Basal application of DAP (18-46-0) or rock phosphate near the root zone.\n- **Potassium (K) Deficiency:** Scorched/brown leaf margins, weak stalks, reduced drought tolerance.\n  *Fix:* Apply Muriate of Potash (MOP) or sulfate of potash based on soil test deficits.\n\n**Best Practice:** Always split nitrogen into 2–3 doses (basal, tillering/vegetative, flowering) rather than one heavy application to minimize loss.`;
  }

  if (/(wheat|rabi|winter crop)/.test(q)) {
    return `**Wheat Planting & Care Guide${locationNote}:**\n- **Ideal Sowing Window:** Late October to mid-November (cool weather at tillering, ~15–22°C).\n- **Soil Preference:** Well-drained loamy soil with pH 6.0–7.0.\n- **Seed Rate:** ~100–125 kg/ha with 20–22 cm row spacing.\n- **Critical Irrigation Stages:** Crown Root Initiation (21 days), Tillering, Jointing, Flowering, and Milk stage.\n- **Nutrition:** Balanced NPK (~120:60:40 kg/ha typical; tailor using your soil test in **Fertilizer Plan**).`;
  }

  if (/(rice|paddy|kharif)/.test(q)) {
    return `**Rice (Paddy) Cultivation Guide:**\n- **Optimal Conditions:** 22–32°C, high rainfall (150–250 mm/month or assured irrigation), pH 5.5–6.8.\n- **Nursery & Transplanting:** Transplant 20–25 day-old seedlings at 20 × 15 cm spacing.\n- **Water Management:** Maintain 2–5 cm shallow standing water during vegetative growth; drain 10–14 days before harvest.\n- **Key Watchouts:** Bacterial leaf blight, blast, and stem borers — use resistant varieties and avoid excess nitrogen.`;
  }

  if (/(aphid|pest|insect|organic|neem|whitefly|borer|fungus|blight|disease)/.test(q)) {
    return `**Integrated & Organic Pest Control (IPM):**\n\n- **Neem Oil Spray:** Mix 3–5 ml cold-pressed neem oil + 1 ml mild liquid soap per liter of water. Spray in the early morning or late evening every 7–10 days.\n- **Beneficial Insects:** Protect ladybugs, lacewings, and hoverflies — plant marigolds or coriander along field borders.\n- **Physical Barriers:** Use yellow sticky traps for aphids/whiteflies and pheromone traps for stem borers.\n- **Sanitation:** Remove heavily infested leaves early and rotate crops each season to break pest life cycles.\n- **Strong Water Jet:** For minor aphid colonies on sturdy crops, a firm water spray knocks them off without chemicals.`;
  }

  if (/(drip|irrigat|water|drought|moisture|save water)/.test(q)) {
    return `**Smart Irrigation & Water Conservation:**\n- **Drip Irrigation:** Saves 30–50% water compared to flood irrigation and delivers moisture straight to the root zone.\n- **Timing:** Irrigate early morning (5–8 AM) or late afternoon to minimize evaporation.\n- **Mulching:** A 5–8 cm layer of straw or dry leaves cuts soil evaporation and keeps root temperatures stable.\n- **Moisture Check:** Check soil 10 cm deep before watering — if it forms a loose ball without dripping, moisture is adequate for most crops.`;
  }

  if (/(yield|profit|market|harvest|storage|cost)/.test(q)) {
    return `**Maximizing Yield & Farm Returns:**\n1. **Match Crop to Soil:** Use **Crop Recommendation** to avoid fighting poor soil-climate fit.\n2. **Soil-Test Fertilization:** Prevents overspending on nutrients you already have in abundance.\n3. **Timely Harvest:** Harvest at physiological maturity and dry grains to safe moisture (12–14%) before storage to avoid post-harvest loss.\n4. **Crop Rotation:** Alternating cereals with legumes lowers fertilizer costs and breaks disease cycles.`;
  }

  if (/(cotton|maize|corn|sugarcane|millet|pulse|soybean|tomato|potato)/.test(q)) {
    const cropGuides: Record<string, string> = {
      cotton: "**Cotton:** Thrives in warm climates (25–35°C) and deep black/loamy soils (pH 6.5–8.0). Ensure good drainage and scout early for bollworms and whiteflies using pheromone traps.",
      maize: "**Maize (Corn):** Best at 20–30°C with well-drained loamy soil (pH 6.0–7.0). Needs strong nitrogen during knee-high and tasseling stages, plus critical irrigation at silking.",
      sugarcane: "**Sugarcane:** Long-duration high-demand crop (10–14 months). Needs warm weather (26–35°C), steady moisture, heavy organic matter, and earthing up to prevent lodging.",
      millet: "**Millets (Ragi/Bajra/Jowar):** Drought-resilient, low-input crops ideal for rainfall under 100 mm/month and lighter soils. Excellent climate-smart rotation choice.",
      pulse: "**Pulses (Gram/Lentil/Moong):** Fix atmospheric nitrogen naturally, need moderate moisture, and enrich soil for the following cereal crop.",
      soybean: "**Soybean:** Prefers warm conditions (20–30°C), well-drained soil (pH 6.0–6.8), and Rhizobium seed inoculation to boost yields.",
      tomato: "**Tomato:** Needs full sun, 20–28°C, well-drained soil (pH 6.0–6.8), staking/trellising, and consistent drip watering to prevent blossom-end rot.",
      potato: "**Potato:** Cool-season crop (15–22°C), loose sandy loam (pH 5.5–6.5). Hill soil around stems to protect tubers from light and monitor closely for late blight.",
    };
    const matchKey = Object.keys(cropGuides).find((k) => q.includes(k));
    const guide = matchKey ? cropGuides[matchKey] : cropGuides.maize;
    return `${guide}\n\nWant a tailored recommendation based on exact NPK and rainfall values? Enter them in **Crop Recommendation** and ask me about *"my soil data"*.`;
  }

  if (/(weather|forecast|rain today|temperature|wind)/.test(q)) {
    return `You can inspect live temperature, humidity, rainfall, wind speed, topsoil moisture, and a **7-day forecast** on the **Weather Updates** page${locationNote}, or view live satellite overlays on the **Weather Map**.\n\nGeneral rule of thumb:\n- Avoid spraying pesticides when winds exceed **20–25 km/h**.\n- Delay urea/fertilizer broadcasting right before heavy rain.\n- Irrigate in the early morning during heatwaves (> 32°C).`;
  }

  return `I'm ready to help with practical farming guidance${locationNote}! Here are things you can ask me right away:\n- *"Summarize my recent soil data and predictions"*\n- *"What crops grow best in high rainfall areas?"*\n- *"How can I improve my soil pH naturally?"*\n- *"What are signs of nitrogen deficiency in crops?"*\n- *"How do I control aphids organically?"*\n- *"When is the best time to plant wheat?"*\n\nOr head over to **New Prediction** to run a complete crop, yield, and fertilizer analysis.`;
};
