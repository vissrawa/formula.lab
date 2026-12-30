"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";

type Item = { label: string; href: string };
type Group = { label: string; href?: string; children?: Item[] };

const groups: Group[] = [
  { label: "Home", href: "/" },
  {
    label: "About Us",
    children: [
      { label: "The Team", href: "/about" },
      { label: "Meet Our Members", href: "/team" },
    ],
  },
  { label: "Our Sponsors", href: "/sponsors" },
  {
    label: "Other",
    children: [
      { label: "Our Newsletter", href: "/newsletter" },
      { label: "Join the Team", href: "/join" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

export default function SiteMenu() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const close = () => setOpen(false);

  return (
    <>
      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-white/10 bg-[var(--color-navy-deep)]/90 px-4 py-3 backdrop-blur">
        <button aria-label="Open menu" onClick={() => setOpen(true)} className="p-1">
          <Menu size={24} />
        </button>
        <Link
          href="/"
          className="font-heading text-lg font-bold uppercase tracking-widest text-[var(--color-teal)]"
        >
          SETU Formula Racing
        </Link>
        <span className="w-8" />
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70"
            onClick={close}
          >
            <motion.nav
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="h-full w-72 max-w-[85%] bg-[var(--color-navy)] p-5"
            >
              <button aria-label="Close menu" onClick={close} className="mb-6 ml-auto block">
                <X size={24} />
              </button>
              <ul className="space-y-1">
                {groups.map((g) => (
                  <li key={g.label}>
                    {g.href ? (
                      <Link
                        href={g.href}
                        onClick={close}
                        className="block py-2 font-heading text-xl font-semibold uppercase tracking-wide"
                      >
                        {g.label}
                      </Link>
                    ) : (
                      <>
                        <button
                          onClick={() => setExpanded(expanded === g.label ? null : g.label)}
                          className="flex w-full items-center justify-between py-2 font-heading text-xl font-semibold uppercase tracking-wide"
                        >
                          {g.label}
                          <ChevronDown
                            size={18}
                            className={`transition-transform ${expanded === g.label ? "rotate-180" : ""}`}
                          />
                        </button>
                        {expanded === g.label && (
                          <ul className="mb-2 ml-3 border-l border-[var(--color-teal)]/50 pl-3">
                            {g.children!.map((c) => (
                              <li key={c.href}>
                                <Link
                                  href={c.href}
                                  onClick={close}
                                  className="block py-1.5 text-sm text-[var(--color-gray)]"
                                >
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}
                  </li>
                ))}
              </ul>
              <div className="mt-6 border-t border-white/10 pt-4">
                <p className="text-xs uppercase tracking-widest text-[var(--color-gray)]">Account Hub</p>
                <Link
                  href="/login"
                  onClick={close}
                  className="mt-2 block text-sm font-semibold text-[var(--color-teal-soft)]"
                >
                  Team Portal
                </Link>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
