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
    <section aria-label="BHP Spotlight" className={styles.grid}>
      {data.map(business => <SpotlightCard key={business.id} business={business} />)}
    </section>
  );
}
