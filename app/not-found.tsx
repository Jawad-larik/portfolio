import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <p className="text-6xl font-bold text-acc">404</p>
        <h1 className="mt-3 text-2xl font-semibold">This page doesn’t exist</h1>
        <p className="mt-2 text-mut">The link may be broken or the page may have moved.</p>
        <Link href="/" className="btn btn-solid mt-6">Back to home</Link>
      </div>
    </main>
  );
}
