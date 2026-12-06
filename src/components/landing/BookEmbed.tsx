"use client";

import { useEffect, useRef } from "react";
import BookingWidget from "@/components/booking/BookingWidget";
import { track } from "@/lib/track";

/**
 * Native booking widget (Mercury CRM calendar via /api/booking), inline on the page so the
 * conversion happens here. Fires book_open once when it scrolls into view.
 */
export default function BookEmbed({ slug, cal = "demo" }: { slug: string; cal?: "demo" | "partner" }) {
  const ref = useRef<HTMLDivElement>(null);
  const fired = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting) && !fired.current) {
        fired.current = true;
        track("book_open", { placement: slug });
      }
    });
    io.observe(el);
    return () => io.disconnect();
  }, [slug]);

  return (
    <div ref={ref}>
      <BookingWidget cal={cal} placement={slug} />
    </div>
  );
}
