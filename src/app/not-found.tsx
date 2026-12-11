import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center px-8">
        <p className="section-label mb-4">404</p>
        <h1 className="font-serif text-5xl md:text-6xl text-brown-900 mb-4">
          Page not found
        </h1>
        <p className="text-brown-600 mb-10 max-w-sm mx-auto">
          This page doesn&apos;t exist. You may have followed an old link or mistyped the URL.
        </p>
        <Link
          href="/"
          className="btn-primary inline-flex focus-ring"
          aria-label="Return to homepage"
        >
          <ArrowLeft size={14} aria-hidden="true" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
