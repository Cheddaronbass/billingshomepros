import CategoryPage from "../components/CategoryPage";
import { withPageSocial } from "../lib/seoMetadata";

export const metadata = withPageSocial({
  title: "Cabinet Installers in Billings, MT",
  description: "Find Billings cabinet installers for kitchen remodels and new homes. Review local services and request a cabinet installation estimate.",
  alternates: { canonical: "/cabinet-installation" },
});

export const dynamic = "force-dynamic";

export default function CabinetInstallationPage({ searchParams }) {
  return (
    <CategoryPage
      searchParams={searchParams}
      category="cabinet-installation"
      categoryLabel="Cabinet Installation"
      filters={[]}
      serviceNames={{}}
      heroTitle="Cabinet Installers in Billings, MT"
      heroDescription="Find local help installing kitchen cabinets in Billings, Laurel and the surrounding area."
      eyebrow="LOCAL CABINET INSTALLATION"
      introTitle="Find an installer for your kitchen project"
      introDescription={<>Rimrock Cabinet Co lists <a style={{color:"#73d4ff"}} href="https://www.rimrockcabinetandflooring.com/kitchen-cabinet-installation">kitchen installation in Billings and Laurel</a>. Compare the Cherry and Farmhouse kitchens in <a style={{color:"#73d4ff"}} href="https://www.rimrockcabinetandflooring.com/cabinets-gallery">its project gallery</a>. Check the installer’s services and service area below. When you request an estimate, mention whether you already have cabinets or need help choosing and ordering them.</>}
      emptyTitle="No cabinet installers listed yet."
      emptyDescription="Local cabinet installers can apply for a free business listing."
      localGuide={{
        title: "What to ask before booking cabinet installation",
        paragraphs: [
          "Already bought your cabinets? Ask whether the installer takes labor-only jobs with customer-supplied cabinets. Include the brand, layout and delivery date, and mention whether the boxes arrive assembled or flat-packed.",
          "For a replacement kitchen, ask who removes the old cabinets, checks wall and floor levels, and fits filler strips, trim and hardware. A written estimate with those items makes it easier to compare bids.",
        ],
      }}
      icon="🛠️"
      contractorEyebrow="BILLINGS CABINET INSTALLERS"
      contractorTitle="Install cabinets in the Billings area?"
      contractorDescription="Add your business and tell homeowners which cabinet installation jobs you take."
    />
  );
}
