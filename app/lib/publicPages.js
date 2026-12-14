import { businessProfilePath } from "./businessProfile";
import { createClient } from "@supabase/supabase-js";



export const baseUrl = "https://billingshomepros.com";

const contentEdits = {
  "": "2026-12-09T16:35:36Z",
  "/hvac": "2026-12-07T15:06:53Z",
  "/hvac/furnace-repair": "2026-12-07T15:07:03Z",
};

const pages = [
  { path: "/guides/furnace-wont-light", priority: 0.7 },
  { path: "", priority: 1.0 },
  { path: "/site-map", priority: 0.5 },
  { path: "/our-progress", priority: 0.5 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/get-listed", priority: 0.7 },
  { path: "/plumbing", priority: 0.9 },
  { path: "/hvac", priority: 0.9 },
  { path: "/hvac/ac-repair", priority: 0.8 },
  { path: "/hvac/furnace-repair", priority: 0.8 },
  { path: "/plumbing/water-heater-repair", priority: 0.8 },
  { path: "/roofing/roof-replacement", priority: 0.8 },
  { path: "/guides/roof-replacement-cost-billings-mt", priority: 0.7 },
  { path: "/guides/furnace-replacement-cost-billings-mt", priority: 0.7 },
  { path: "/guides/water-heater-replacement-cost-billings-mt", priority: 0.7 },
  { path: "/guides/electrical-panel-upgrade-cost-billings-mt", priority: 0.7 },
  { path: "/guides/bathroom-remodel-cost-billings-mt", priority: 0.7 },
  { path: "/guides/landscaping-cost-billings-mt", priority: 0.7 },
  { path: "/guides/exterior-house-painting-cost-billings-mt", priority: 0.7 },
  { path: "/guides/concrete-driveway-cost-billings-mt", priority: 0.7 },
  { path: "/guides/fence-installation-cost-billings-mt", priority: 0.7 },
  { path: "/guides/handyman-rates-billings-mt", priority: 0.7 },
  { path: "/guides/winter-home-checklist", priority: 0.7 },
  { path: "/electrical", priority: 0.9 },
  { path: "/roofing", priority: 0.9 },
  { path: "/windows-doors", priority: 0.9 },
  { path: "/contractors-remodeling", priority: 0.9 },
  { path: "/landscaping", priority: 0.9 },
  { path: "/property-maintenance", priority: 0.9 },
  { path: "/painting", priority: 0.9 },
  { path: "/flooring", priority: 0.9 },
  { path: "/concrete", priority: 0.9 },
  { path: "/fencing", priority: 0.9 },
  { path: "/handyman", priority: 0.9 },
  { path: "/cabinet-installation", priority: 0.8 },
  { path: "/appliance-installation", priority: 0.8 },
];

export async function publicPages() {
  // Never present an incomplete sitemap as successful when the database is unavailable.
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_PUBLISHABLE_KEY);
  const profilePages = [];
  const batchSize = 1000;
  for (let start = 0; ; start += batchSize) {
    const { data, error } = await supabase
      .from("businesses")
      .select("id,name,public_modified_at")
      // Duplicated cross-category profiles permanently redirect to canonical IDs.
      .not("id", "in", "(117,118)")
      .order("id")
      .range(start, start + batchSize - 1);
    if (error) {
      console.error("Unable to load contractor sitemap entries:", error);
      throw new Error("Contractor sitemap generation failed");
    }
    if (!data) throw new Error("Contractor sitemap query returned no data");
    profilePages.push(...data.map((business) => ({
      url: `${baseUrl}${businessProfilePath(business)}`, changeFrequency: "monthly", priority: 0.6,
      ...(business.public_modified_at ? {lastModified: business.public_modified_at} : {}),
    })));
    if (data.length < batchSize) break;
  }
  return pages.map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    // Only assign dates backed by a known content edit.
    ...(contentEdits[path] ? {lastModified: contentEdits[path]} : {}),
    changeFrequency: "weekly",
    priority,
  })).concat(profilePages);
}
