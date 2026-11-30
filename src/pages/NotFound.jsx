import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-5 py-16 text-center">
      <h1 className="text-4xl font-extrabold">We couldn&rsquo;t find that page</h1>
      <p className="mt-3 text-muted">The link may be old or mistyped. The shop is one click away.</p>
      <Link to="/" className="btn-copper mt-7 inline-block rounded-full px-7 py-3 font-bold">
        Go to the shop
      </Link>
    </div>
  );
}
