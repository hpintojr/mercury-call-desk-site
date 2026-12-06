import Image from "next/image";
import Link from "next/link";
import { site } from "@/config/site";

// Mercury CRM white wordmark — the single logo asset for every surface.
// The header, footer and landing heroes all sit on navy, so the white
// wordmark renders directly. On a light background it sits on a navy chip
// so the white wordmark stays legible.
export default function Logo({ variant = "dark", className = "h-16 w-auto sm:h-20 lg:h-24" }: { variant?: "dark" | "light"; className?: string }) {
  const img = (
    <Image src="/brand/mercury-crm-logo-white.png" alt={`${site.name} - ${site.tagline}`} width={3194} height={961} priority unoptimized className={className} />
  );
  return (
    <Link href="/" aria-label={`${site.name} home`} className="inline-flex items-center">
      {variant === "light" ? <span className="inline-flex items-center rounded-lg bg-mcd-navy px-3 py-2">{img}</span> : img}
    </Link>
  );
}
