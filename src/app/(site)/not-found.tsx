import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mk-missing">
      <title>Page not found — Finlio</title>
      <h1>Page not found</h1>
      <p>It may have moved, or the link has a typo.</p>
      <Link className="mk-btn mk-btn-dark" href="/">Go to the home page</Link>
    </section>
  );
}
