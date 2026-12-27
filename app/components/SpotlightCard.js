import { businessProfilePath } from "../lib/businessProfile";
import ContractorLogo from "./ContractorLogo";
import TrackedLink from "./TrackedLink";
import styles from "./spotlight.module.css";

export default function SpotlightCard({ business, category = "homepage" }) {
  const tracking = { businessId: business.id, businessName: business.name, category };
  return (
    <div className={styles.panel}>
      <a className={styles.identity} href={businessProfilePath(business)}>
        <ContractorLogo name={business.name} logoUrl={business.logo_url} logoVerified={business.logo_verified} website={business.website} />
        <div style={{ minWidth: 0 }}>
          <span className={styles.badge}>BHP Spotlight</span>
          <h2 style={{ color: "white", margin: "8px 0 4px", fontSize: "clamp(1.35rem, 3vw, 2.25rem)", lineHeight: 1.1, overflowWrap: "anywhere" }}>{business.name}</h2>
          <span style={{ color: "#92edff", fontWeight: 700 }}>View profile →</span>
        </div>
      </a>
      <div className={styles.links}>
        {business.phone && (
          <TrackedLink {...tracking} href={`tel:${business.phone}`} eventName="contractor_call_click">
            Call {business.phone}
          </TrackedLink>
        )}
        <TrackedLink {...tracking} href={`/quote?businessId=${business.id}&businessName=${encodeURIComponent(business.name)}`} eventName="contractor_quote_click">
          Request a Quote
        </TrackedLink>
      </div>
    </div>
  );
}
