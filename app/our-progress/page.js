import { withPageSocial } from "../lib/seoMetadata";
export const metadata = withPageSocial( {
  title: "Our Progress & Partnership Promise | Billings Home Pros",
  description: "See the improvements we're making to help homeowners discover local Billings service professionals.",
  alternates: { canonical: "/our-progress" },
});

const groups = [
  {
    title: "What we've improved",
    items: [
      "December 30, 2026 — Searches for roof leaks, painting contractors and fencing contractors now lead to the right trade. The furnace replacement cost guide also links to local repair options.",
      "December 27, 2026 — Added a Featured Contractors shortcut below the homepage search box and made contact buttons easier to find on Spotlight cards.",
      "December 17, 2026 — Reviewed logos across 166 contractor listings and prepared 104 updated images. We added darker backgrounds where light lettering was hard to read.",
      "December 17, 2026 — Contractor profiles now show larger logos and put contact buttons above service details, with the free listing invitation below.",
      "December 7, 2026 — Made contractor logos larger in the directory on phones and computers, without cropping the original artwork.",
      "December 7, 2026 — Updated the Absolute Fence listing in Fencing with the contractor’s confirmed service area, more fence options and the company logo. The listing now shows the Claimed badge.",
      "December 7, 2026 — After you submit a quote request, a confirmation page explains that Billings Home Pros will review it and follow up using the contact details you provided.",
      "December 7, 2026 — You can now find local furnace repair directly from Heating & Cooling, the furnace troubleshooting guide, and the winter checklist.",
      "December 6, 2026 — Added a House Cleaning filter under Property Maintenance so you can go straight to local cleaning services.",
      "December 5, 2026 — Homepage searches for snow removal and driveway plowing now open the snow-removal listings.",
      "December 3, 2026 — Claimed businesses now show one Claimed badge on their profile and category card. BHP Spotlight cards link directly to the featured business’s profile.",
      "December 1, 2026 — Added a Cabinet Installation directory that homeowners can reach through the homepage search.",
      "November 19, 2026 — The roof replacement, furnace replacement, and bathroom remodeling cost guides now open a quote form with the relevant trade already selected.",
      "November 12, 2026 — Updated our homepage branding with the mountain-and-roof BHP logo to match our Facebook cover.",
      "November 12, 2026 — Enriched four unclaimed listings (Houser Plumbing, G&T Plumbing & Mechanical, Homewerx Services, and The Patch Guys) with specific services and service areas from the businesses’ own websites. Clarified G&T’s published night/weekend emergency availability. Licensing status, ratings, reviews, and customer outcomes were not added or implied.",
      "October 27, 2026 — Expanded direct outreach to Billings community organizations, neighborhood groups and homeowners' associations, asking permission to share useful homeowner resources. Emails sent do not mean the organizations have endorsed or shared the site.",
      "October 26–27, 2026 — Verified live Featured subscription payment, webhook behavior and cancellation/reversal handling. No customer results or ongoing subscriber count are claimed.",
      "October 23–24, 2026 — Added server-side Cloudflare Turnstile verification to key submission flows and improved phone-number formatting.",
      "October 22–24, 2026 — Expanded and refined the Windows & Doors category, with an emphasis on businesses that actually perform installations.",
      "October 13, 2026 — Improved canonical URLs, expanded the XML sitemap and published a public site map.",
    ],
  },
  {
    title: "What we're monitoring",
    items: [
      "Which local searches bring homeowners to the directory and which pages they find in search results.",
      "Homeowner traffic sources and the usefulness of local service listings.",
      "Community outreach replies and opportunities to share homeowner resources with permission.",
    ],
  },
  {
    title: "Our next priorities",
    items: [
      "Improve visibility for relevant Billings home-service searches without making unsupported ranking or lead promises.",
      "Help more area homeowners discover the winter home-preparation checklist and local contractors.",
      "Keep business information accurate and continue adding relevant local professionals.",
    ],
  },
];

export default function OurProgressPage() {
  return (
    <main style={{ minHeight: "100vh", background: "#f7f9fb", color: "#203247", padding: "28px 18px 44px" }}>
      <div style={{ maxWidth: 800, margin: "0 auto" }}>
        <a href="/" style={{ color: "#245b72", fontSize: 16 }}>← Billings Home Pros</a>
        <header style={{ margin: "24px 0 20px" }}>
          <p style={{ color: "#527080", fontWeight: 700, fontSize: 15, letterSpacing: 1, textTransform: "uppercase", marginBottom: 8 }}>Weekly Progress &amp; Transparency Report</p>
          <h1 style={{ fontSize: "clamp(30px, 6vw, 44px)", lineHeight: 1.12, margin: "0 0 12px" }}>Our Progress &amp; Partnership Promise</h1>
          <p style={{ fontSize: "clamp(18px, 3vw, 21px)", lineHeight: 1.45, margin: 0 }}>Our promise is to report what we actually improve, distinguish completed work from plans, and never guarantee rankings or leads. We review search performance weekly and keep looking for practical ways to help more homeowners discover local professionals.</p>
          <p style={{ fontSize: 15, color: "#526575", margin: "12px 0 0" }}>Last published: December 30, 2026</p>
        </header>
        <div style={{ display: "grid", gap: 14 }}>
          {groups.map((group) => (
            <section key={group.title} style={{ background: "#fff", border: "1px solid #e0e7eb", borderRadius: 14, padding: "18px 22px" }}>
              <h2 style={{ fontSize: "clamp(21px, 4vw, 25px)", margin: "0 0 8px" }}>{group.title}</h2>
              <ul style={{ fontSize: "clamp(17px, 2.6vw, 19px)", lineHeight: 1.45, paddingLeft: 24, margin: 0 }}>
                {group.items.map((item) => <li key={item} style={{ marginBottom: 8 }}>{item}</li>)}
              </ul>
            </section>
          ))}
        </div>
        <p style={{ fontSize: 15, lineHeight: 1.5, color: "#526575", marginTop: 18 }}>We report work completed and planned separately. Search rankings, traffic, and customer inquiries are not guaranteed.</p>
        <footer style={{ borderTop: "1px solid #d7e0e5", marginTop: 24, paddingTop: 22, textAlign: "center" }}>
          <p style={{ fontSize: "clamp(19px, 3vw, 24px)", fontWeight: 750, lineHeight: 1.3, margin: "0 0 8px" }}>Committed to growing together, right here in Billings.</p>
          <p style={{ fontSize: 16, lineHeight: 1.5, color: "#526575", margin: 0 }}>Supporting local contractors. Connecting homeowners. Building a stronger community.</p>
        </footer>
      </div>
    </main>
  );
}