import Link from "next/link";

export const metadata = {
  title: "Quote request received | Billings Home Pros",
  robots: { index: false, follow: true },
};

export default function QuoteThankYouPage() {
  return (
    <main className="quotePage">
      <section className="quoteFormCard">
        <div className="eyebrow">QUOTE REQUEST RECEIVED</div>
        <h1>Thank you for requesting a quote through Billings Home Pros.</h1>
        <p className="quoteBusiness">
          We’ll review your request and follow up with you as soon as possible
          using the contact information you provided.
        </p>
        <Link href="/">Back to Billings Home Pros</Link>
      </section>
    </main>
  );
}
