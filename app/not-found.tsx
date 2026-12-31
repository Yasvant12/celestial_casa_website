import Link from "next/link";

export default function NotFound() {
  return (
    <main className="not-found">
      <p className="eyebrow">HOTEL CELESTIAL CASA</p>
      <h1 className="display-heading">This page isn’t here.</h1>
      <Link href="/" className="button button-dark">Return home</Link>
    </main>
  );
}
