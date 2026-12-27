import { createClient } from "@supabase/supabase-js";
import SpotlightCard from "./SpotlightCard";
import styles from "./spotlight.module.css";

export default async function HomeSpotlights() {
  const supabase = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL, process.env.SUPABASE_PUBLISHABLE_KEY);
  const { data, error } = await supabase.from("businesses").select("id,name,phone,website,logo_url,logo_verified")
    .eq("featured", true).order("name").order("id");
  if (error) console.error("Homepage Spotlight lookup failed:", error.message);
  if (!data?.length) return null;

  return (
    <section aria-labelledby="home-spotlight" className={styles.grid}>
      <h2 id="home-spotlight" style={{
        gridColumn: "1 / -1", margin: 0, color: "#071c28",
        display: "flex", justifyContent: "center", alignItems: "center", gap: "0.65rem",
        fontSize: "clamp(1.35rem, 2.4vw, 1.95rem)", fontWeight: 800,
        lineHeight: 1.2, letterSpacing: "-0.02em", textAlign: "center",
        scrollMarginTop: "6rem"
      }}>
        <span aria-hidden="true" style={{width:"min(12vw, 90px)",height:2,background:"linear-gradient(to right, transparent, #cd9232)"}} />
        BHP Spotlight
        <span aria-hidden="true" style={{width:"min(12vw, 90px)",height:2,background:"linear-gradient(to left, transparent, #cd9232)"}} />
      </h2>
      {data.map(business => <SpotlightCard sectionHeading key={business.id} business={business} />)}
    </section>
  );
}
