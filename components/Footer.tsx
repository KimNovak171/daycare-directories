import Link from "next/link";
import { US_STATES, stateToSlug } from "@/lib/states";

export default function Footer() {
  return (
    <footer className="border-t border-teal-200/60 bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <Link href="/" className="font-heading text-lg font-bold text-teal-800">
            Daycare Directories
          </Link>
          <p className="text-sm text-slate-600">
            Find the Perfect Childcare for Your Family — City by City
          </p>
        </div>
        <nav className="flex flex-col flex-wrap gap-y-4 text-sm">
          <h3 className="font-heading font-semibold text-slate-800">USA — States</h3>
          <ul className="flex flex-col gap-1">
            {US_STATES.map((stateName) => {
              const slug = stateToSlug(stateName);
              return (
                <li key={slug} className="flex flex-col gap-0.5">
                  <Link
                    href={`/${slug}`}
                    className="font-medium text-teal-700 hover:underline"
                  >
                    {stateName}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 pt-4 border-t border-slate-200">
            <Link
              href="/claim"
              className="font-medium text-teal-700 hover:underline"
            >
              Add or Edit Your Listing
            </Link>
            <Link
              href="/advertise"
              className="font-medium text-teal-700 hover:underline"
            >
              Advertise
            </Link>
            <Link
              href="/contact"
              className="font-medium text-teal-700 hover:underline"
            >
              Contact
            </Link>
            <Link
              href="/privacy"
              className="font-medium text-teal-700 hover:underline"
            >
              Privacy Policy
            </Link>
          </div>
        </nav>
        <p className="mt-8 text-xs text-slate-500">
          © {new Date().getFullYear()} Daycare Directories. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
