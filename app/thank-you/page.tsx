import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Message sent",
  description: "Your message has been sent.",
  robots: { index: false },
};

export default function ThankYouPage() {
  return (
    <section className="notice">
      <div className="wrap">
        <h1>Thank you, your message is on its way</h1>
        <p className="lead">I will get back to you soon.</p>
        <Link className="button" href="/">
          Back to the portfolio
        </Link>
      </div>
    </section>
  );
}
