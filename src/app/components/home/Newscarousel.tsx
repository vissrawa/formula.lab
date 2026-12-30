"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";

// Placeholder data - replace with real articles later
const articles = [
  { title: "Sub-team presentations", date: "03 Nov 2026", href: "/newsletter" },
  { title: "Article title two", date: "16 Sep 2026", href: "/newsletter" },
  { title: "Article title three", date: "09 Sep 2026", href: "/newsletter" },
  { title: "Article title four", date: "02 Sep 2026", href: "/newsletter" },
];

export default function NewsCarousel() {
  const [i, setI] = useState(0);
  const n = articles.length;
  const a = articles[i];

  return (
    <div>
      <div className="mb-3 flex items-center justify-center gap-4">
        <button aria-label="Previous article" onClick={() => setI((i - 1 + n) % n)}>
          <ArrowLeft size={20} />
        </button>
        <span className="text-xs text-[var(--color-gray)]">
          {i + 1} / {n}
        </span>
        <button aria-label="Next article" onClick={() => setI((i + 1) % n)}>
          <ArrowRight size={20} />
        </button>
      </div>
      <div className="relative flex aspect-[4/3] flex-col items-center justify-center rounded-lg border border-[var(--color-teal)]/30 bg-[color-mix(in_srgb,var(--color-teal)_20%,var(--color-navy))] text-center">
        <Image src='/home/Scientist.jpg' alt='The work picture' fill={true} sizes="(max-width: 960px) 200vw, 45vw"/>
        <span className="absolute bottom-2 left-3 text-[10px] font-bold uppercase text-[var(--color-teal-soft)]">
          Main article photo here
        </span>
        <h3 className="font-heading text-2xl font-bold uppercase">{a.title}</h3>
        <p className="text-xs text-[var(--color-gray)]">{a.date}</p>
        <Link
          href={a.href}
          className="task-primary-btn mt-4 rounded-full px-5 py-1.5 text-sm font-semibold"
        >
          Read more…
        </Link>
      </div>
    </div>
  );
}
