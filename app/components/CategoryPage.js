import SpotlightCard from "./SpotlightCard";
import { businessProfilePath } from "../lib/businessProfile";

import { createClient } from "@supabase/supabase-js";
import TrackedLink from "./TrackedLink";
import ContractorLogo from "./ContractorLogo";
import ContactStatus from "./ContactStatus";
import { getGooglePlaceRating } from "../lib/googlePlaces";


export default async function CategoryPage({
  searchParams,
  category,
  categoryLabel,
  filters,
  serviceNames,
  heroTitle,
  heroDescription,
  eyebrow,
  introTitle,
  introDescription,
  emptyTitle,
  emptyDescription,
  icon,
  contractorEyebrow,
  contractorTitle,
  contractorDescription,
  seoLink,
  localGuide,
  guideJump = false,
  guideJumpTarget = "homeowner-guide-card",
  supportsEmergency = false,
  fixedService = "",
}) {
  const params = await searchParams;
  const selectedService = fixedService || params?.service || "";

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_PUBLISHABLE_KEY
  );

  let query = supabase
    .from("businesses")
    .select("*");

  // A contractor can offer windows and doors without losing its primary
  // trade category or being duplicated as a second business profile.
  if (category === "windows-doors") {
    query = query.or('category.eq.windows-doors,services.cs.{"Windows & Doors"}');
  } else if (category === "flooring") {
    // Cross-list existing installation-capable firms without duplicate profiles.
    query = query.or('category.eq.flooring,services.cs.{"Flooring Installation"}');
  } else if (category === "cabinet-installation") {
    query = query.or('category.eq.cabinet-installation,services.cs.{"Cabinet Installation"}');
  } else if (category === "appliance-installation") {
    // Include only businesses with explicitly documented appliance installation.
    query = query.or('category.eq.appliance-installation,services.cs.{"Appliance Installation"}');
  } else if (category === "property-maintenance") {
    const matches = Object.values(serviceNames).map(name => `services.cs.{"${name}"}`);
    query = query.or(["category.eq.property-maintenance", ...matches].join(","));
  } else if (category === "handyman") {
    // Show the canonical remodeling profile for two confirmed cross-category
    // duplicates. Retain the original public URLs as redirects.
    query = query.or('category.eq.handyman,services.cs.{"Handyman"}');
  } else {
    query = query.eq("category", category);
  }

  if (supportsEmergency && selectedService === "emergency") {
    query = query.eq("emergency_service", true);
  }

  if (serviceNames[selectedService]) {
    query = query.contains("services", [
      serviceNames[selectedService],
    ]);
  }

  const { data, error } = await query
    .order("featured", { ascending: false })
    .order("name", { ascending: true });

  if (error) {
    console.error("Supabase error:", error);
  }

  // The Windows & Doors directory should lead with dedicated installers, not
  // roofers or general trades that merely offer window work. Featured listings
  // still retain their promised top placement within the category.
  const businesses = (error ? [] : data || []).filter((business) =>
    // Two confirmed unclaimed/unfeatured duplicate profiles have canonical
    // counterparts; they stay in the DB but are omitted from category cards.
    category !== "handyman" || ![117, 118].includes(business.id)
  ).slice();
  if (category === "windows-doors") {
    // Some installer records use this category even when their main business
    // is general contracting. Prioritize clearly named window/door specialists,
    // then glass firms, then other installers, then cross-listed trades.
    const windowFocus = (business) => {
      if (business.category !== "windows-doors") return 3;
      if (/\b(window|windows|door|doors|pella|andersen)\b|win-dor/i.test(business.name)) return 0;
      if (/\bglass\b/i.test(business.name)) return 1;
      return 2;
    };
    businesses.sort((a, b) =>
      Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
      windowFocus(a) - windowFocus(b) ||
      a.name.localeCompare(b.name)
    );
  }

  // The card is a preview. Show unique, relevant services and link to the
  // complete profile instead of repeating the category or filling two rows.
  const cardServices = businesses.map((business) => {
    const seen = new Set([categoryLabel.toLowerCase().trim()]);
    const services = (Array.isArray(business.services) ? business.services : [])
      .filter((service) => {
        if (typeof service !== "string" || !service.trim()) return false;
        const normalized = service.toLowerCase().trim();
        if (seen.has(normalized)) return false;
        seen.add(normalized);
        return true;
      });
    if (category === "windows-doors") {
      const isRelevant = (service) => /window|door|glass/i.test(service);
      services.sort((a, b) => Number(isRelevant(b)) - Number(isRelevant(a)));
    }
    return { shown: services.slice(0, 4), extra: Math.max(0, services.length - 4) };
  });

  const googleRatings = await Promise.all(
    businesses.map((business) =>
      business.google_match_status === "matched" && business.google_place_id
        ? getGooglePlaceRating(business.google_place_id)
        : Promise.resolve(null)
    )
  );

  // Describe this category and its visible listings without claiming that
  // Billings Home Pros owns, endorses, or verifies the listed businesses.
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: heroTitle,
    description: heroDescription,
    about: { "@type": "Service", name: serviceNames[selectedService] || categoryLabel, areaServed: { "@type": "Place", name: "Billings, Montana" } },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: businesses.length,
      itemListElement: businesses.map((business, index) => {
        const profileUrl = `https://billingshomepros.com${businessProfilePath(business)}`;
        return {
          "@type": "ListItem",
          position: index + 1,
          url: profileUrl,
          item: {
            "@type": "LocalBusiness",
            "@id": `${profileUrl}#business`,
            mainEntityOfPage: profileUrl,
            name: business.name,
            ...(business.description ? { description: business.description } : {}),
            ...(business.phone ? { telephone: business.phone } : {}),
            ...(business.website && business.website.startsWith("https://") || business.website && business.website.startsWith("http://")
              ? { url: business.website }
              : { url: profileUrl }),
            areaServed: business.service_area || "Billings, Montana",
            ...(Array.isArray(business.services) && business.services.length
              ? { knowsAbout: business.services }
              : {}),
          },
        };
      }),
    },
  };

  return (
    <main className={category === "windows-doors" ? "categoryDirectoryPage windowsDoorsPage" : "categoryDirectoryPage"}>
      {guideJump && <style>{`html:has(.categoryDirectoryPage) { scroll-behavior: smooth; }`}</style>}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <header className="siteHeader">
        <a className="textBrand" href="/">
          <span className="brandMain">
            Billings Home Pros
          </span>
          <span className="brandSub">
            LOCAL HOME SERVICES • BILLINGS, MT
          </span>
        </a>

        <nav>
          <a href="/">Home</a>
          <a href="/#services">Services</a>
          <a href="/#pros">For Contractors</a>
          <a href="/get-listed" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "11px 17px", borderRadius: 10, background: "#24baff", color: "#071521", fontWeight: 800, textDecoration: "none" }}>List Your Business</a>
        </nav>
      </header>

      <section className="categoryHero">
        <div className="categoryHeroInner">
          <div className="eyebrow">
            BILLINGS • LAUREL • YELLOWSTONE COUNTY
          </div>

          <h1>{heroTitle}</h1>
          <p>{heroDescription}</p>
        </div>
      </section>

      <section className="categoryContent">
        <div className="categoryIntro">
          <div>
            <div className="eyebrow">{eyebrow}</div>
            <h2>{introTitle}</h2>
          </div>

          <p>{introDescription}</p>
          {guideJump && localGuide && <a href={`#${guideJumpTarget}`} style={{display:"inline-block",marginTop:10,color:"#73d4ff",fontWeight:700,textUnderlineOffset:3}}>Homeowner Guide ↓</a>}
        </div>

        {["windows-doors", "fencing"].includes(category) && businesses.some(b => b.claimed) && (
          <nav aria-label="Claimed contractor profiles" style={{display:"flex",flexWrap:"wrap",gap:12,marginBottom:16}}>
            <strong>Claimed listings</strong>
            {businesses.filter(b => b.claimed).map(b => (
              <a key={b.id} href={businessProfilePath(b)} style={{color:"#73d4ff"}}>{b.name}</a>
            ))}
          </nav>
        )}
        <div className="filterBar">
          {filters.map((filter) => {
            const isActive =
              (!selectedService && !filter.value) ||
              selectedService === filter.value;

            return (
              <a
                href={filter.href}
                className={
                  isActive ? "activeFilter" : ""
                }
                key={filter.label}
              >
                {filter.label}
              </a>
            );
          })}
        </div>

        <aside style={{ maxWidth: 1100, margin: "22px auto 28px", padding: "20px 24px", border: "1px solid rgba(37,185,255,.4)", borderRadius: 16, background: "linear-gradient(110deg, #102638, #0b1722)", color: "#fff", display: "flex", flexWrap: "wrap", gap: 18, alignItems: "center", justifyContent: "space-between" }}>
          <div><strong style={{ display: "block", fontSize: "1.15rem" }}>Are you a local {categoryLabel.toLowerCase()} professional?</strong><span style={{ display: "block", marginTop: 5, color: "#d3e5ee" }}>Join the directory. Basic business listings are free.</span></div>
          <a href="/get-listed" style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "13px 20px", borderRadius: 10, background: "#25b9ff", color: "#06131d", fontWeight: 800, textDecoration: "none", minHeight: 46 }}>List Your Business →</a>
        </aside>
        <div className="contractorList">
          {businesses.length === 0 ? (
            <div className="comingSoon">
              <div className="comingSoonIcon">
                {icon}
              </div>

              <div>
                <h2>{emptyTitle}</h2>
                <p>{emptyDescription}</p>
              </div>
            </div>
          ) : (
            businesses.map((business, index) => (
              <article
                className="contractorCard"
                key={business.id}
              >
                <div className="contractorMain">
                  {business.featured && <div style={{ marginBottom: 16 }}><SpotlightCard business={business} category={category} /></div>}
                  <div className="contractorTop">
                    <div className="contractorIdentity">
                      <a href={businessProfilePath(business)} aria-label={`View ${business.name} contractor profile`} style={{ display: "flex", alignItems: "center", gap: 14, color: "inherit", textDecoration: "none" }}>
                        {!business.featured && <ContractorLogo name={business.name} logoUrl={business.logo_url} logoVerified={business.logo_verified} website={business.website} />}
                        <div className="contractorIdentityText">
                          {!business.featured && <div className="businessNameRow"><h2>{business.name}</h2></div>}
                          <p className="contractorLocation">{business.service_area || "Billings, Montana"}</p>
                        </div>
                      </a>
                      {business.claimed && <span className="claimedBadge">✓ Claimed</span>}
                    </div>
                    <ContactStatus business={business} card />
                  </div>

                  <div className="serviceTags">
                    <span>{categoryLabel}</span>

                    {cardServices[index].shown.map((service) => (
                      <span key={service}>{service}</span>
                    ))}
                    {business.emergency_service && (
                      <span>Emergency Service</span>
                    )}
                    {cardServices[index].extra > 0 && (
                      <a
                        className="serviceMoreLink"
                        href={businessProfilePath(business)}
                        aria-label={`View ${cardServices[index].extra} more services for ${business.name}`}
                      >
                        +{cardServices[index].extra} more
                      </a>
                    )}
                  </div>

                  {business.description && (
                    <p className="contractorDescription">
                      {business.description}
                    </p>
                  )}

                  {googleRatings[index] && (
                    <div className="homeProsRating">
                      <strong>Google Reviews</strong>
                      <span>★ {googleRatings[index].rating.toFixed(1)} ({googleRatings[index].count} reviews)</span>
                      {googleRatings[index].mapsUrl && (
                        <a href={googleRatings[index].mapsUrl} target="_blank" rel="noopener noreferrer">
                          View on Google Maps
                        </a>
                      )}
                    </div>
                  )}
                  {(!business.featured || business.website) && <div className="contractorActions">
                    {!business.featured && business.phone && (
                      <TrackedLink
                        className="actionButton callButton"
                        href={`tel:${business.phone}`}
                        eventName="contractor_call_click"
                        businessId={business.id}
                        businessName={business.name}
                        category={category}
                      >
                        Call {business.phone}
                      </TrackedLink>
                    )}

                    {business.website && (
  <TrackedLink
    className="actionButton websiteButton"
    href={business.website}
    eventName="contractor_website_click"
    businessId={business.id}
    businessName={business.name}
    category={category}
    target="_blank"
    rel="noopener noreferrer"
  >
    Visit Website
  </TrackedLink>
)}

                    {!business.featured && <TrackedLink
                      className="actionButton quoteButton"
                      href={`/quote?businessId=${business.id}&businessName=${encodeURIComponent(
                        business.name
                      )}`}
                      eventName="contractor_quote_click"
                      businessId={business.id}
                      businessName={business.name}
                      category={category}
                    >
                      Request a Quote
                    </TrackedLink>}
                  </div>}
                </div>
              </article>
            ))
          )}
        </div>
        {seoLink && (
          <div className="categorySeoLink">
            <a href={seoLink.href}>
              {seoLink.label} →
            </a>
          </div>
        )}

        {localGuide && (
          <section id="homeowner-guide" aria-labelledby="homeowner-guide-heading" style={{ marginTop: "3rem", marginInline: "auto", maxWidth: "850px", lineHeight: 1.7, scrollMarginTop: 24 }}>
            <h2 id="homeowner-guide-heading">{localGuide.title}</h2>
            {localGuide.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {localGuide.faqs?.length > 0 && (
              <div style={{ marginTop: "2rem" }}>
                <h2>Common questions about {categoryLabel.toLowerCase()}</h2>
                {localGuide.faqs.map(([question, answer]) => (
                  <details key={question} style={{ borderTop: "1px solid #466176", padding: "16px 0" }}>
                    <summary style={{ cursor: "pointer", fontWeight: 700, fontSize: "1.1rem" }}>{question}</summary>
                    <p style={{ margin: "12px 0 0" }}>{answer}</p>
                  </details>
                ))}
              </div>
            )}
          </section>
        )}
      </section>

      <section className="proSection">
        <div>
          <div className="eyebrow light">
            {contractorEyebrow}
          </div>

          <h2>{contractorTitle}</h2>
          <p>{contractorDescription}</p>
        </div>

        <a className="lightButton" href="/get-listed">
          List Your Business
        </a>
      </section>

      <footer>
        <strong>Billings Home Pros</strong>
        <p>
          Connecting Billings-area homeowners with
          local home-service professionals.
        </p>
        <small>© 2026 BillingsHomePros.com</small>
      </footer>
    </main>
  );
}
