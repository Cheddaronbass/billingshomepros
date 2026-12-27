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
        gridColumn: "1 / -1", margin: 0, paddingLeft: "0.65rem",
        borderLeft: "5px solid #d49c39", color: "#071c28",
        fontSize: "clamp(1.6rem, 3vw, 2.25rem)", fontWeight: 800,
        lineHeight: 1.15, letterSpacing: "-0.025em", textAlign: "left"
      }}>
        BHP Spotlight
      </h2>
      {data.map(business => <SpotlightCard sectionHeading key={business.id} business={business} />)}
    </section>
  );
}
