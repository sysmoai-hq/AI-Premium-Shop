import { Link, useLocation } from "wouter";
import { banglaVersionOf } from "@/lib/hreflang";

/** "Read in Bangla". The prerendered page uses the same words (scripts/inject-nojs-actions.mjs). */
export const BANGLA_VERSION_LABEL = "বাংলায় পড়ুন";

/**
 * Under the header of an English page that has a Bangla version
 * (src/lib/hreflang-pairs.json): one link to that version. Bangla pages and
 * pages without a Bangla version render nothing.
 */
export function BanglaVersionLink() {
  const [location] = useLocation();
  const href = banglaVersionOf(location);
  if (!href) return null;
  return (
    <div data-testid="bangla-version-link" className="border-b border-white/10">
      <div className="mx-auto flex max-w-7xl justify-end px-4 md:px-8">
        <Link href={href} hrefLang="bn-BD" lang="bn" className="inline-flex min-h-11 items-center text-sm font-semibold text-[#f4b942] hover:text-white">
          {BANGLA_VERSION_LABEL}
        </Link>
      </div>
    </div>
  );
}
