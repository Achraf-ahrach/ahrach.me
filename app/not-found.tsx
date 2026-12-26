import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="notice">
      <div className="wrap">
        <h1>There is no page at this address</h1>
        <p className="lead">The link may be old, or mistyped.</p>
        <Link className="button" href="/">
          Go to the portfolio
        </Link>
      </div>
    </section>
  );
}
