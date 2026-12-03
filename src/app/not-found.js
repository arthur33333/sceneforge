import Link from "next/link";
import Footer from "@/components/Footer";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="flex-1 w-full flex flex-col overflow-y-auto">
      <main className="flex-1 flex flex-col items-center justify-center gap-4 px-6 py-20 text-center">
        <p className="text-sm font-bold text-primary">404</p>
        <h1 className="text-3xl font-bold text-primary-text">Page not found</h1>
        <p className="text-sm text-secondary-text max-w-md">
          The page you are looking for doesn&rsquo;t exist or has been moved.
        </p>
        <Link href="/" className="rounded-full bg-primary px-6 py-2.5 text-xs font-bold text-white hover:bg-primary-hover">
          Back to the studio
        </Link>
      </main>
      <Footer />
    </div>
  );
}
