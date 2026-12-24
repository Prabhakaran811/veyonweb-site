"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, projectsNavLink } from "@/data/navigation";

export default function Header({ showProjects }: { showProjects: boolean }) {
  const links = showProjects ? [...navLinks, projectsNavLink] : navLinks;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [menuPath, setMenuPath] = useState(pathname);
  if (pathname !== menuPath) {
    setMenuPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(href + "/"));

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-primary text-white shadow-sm">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex shrink-0 items-center" aria-label="VEYON Automation & IIoT home">
          <Image src="/images/veyon_logo_white_text.png" alt="VEYON Automation & IIoT" width={300} height={135} preload className="h-16 w-auto object-contain" />
        </Link>
        <nav className="hidden items-center gap-4 lg:flex xl:gap-7" aria-label="Main">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} className={`relative whitespace-nowrap py-3 text-sm font-medium transition-colors hover:text-accent ${isActive(href) ? "text-accent after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:bg-accent" : "text-white/85"}`}>
              {label}
            </Link>
          ))}
          <Link href="/contact" className="flex shrink-0 items-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-sm font-bold text-primary hover:bg-white">
            Get a Quote <ArrowUpRight aria-hidden size={16} />
          </Link>
        </nav>
        <button className="grid size-11 place-items-center rounded-lg border border-white/25 text-white lg:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="mobile-menu">
          {open ? <X aria-hidden size={23} /> : <Menu aria-hidden size={23} />}
        </button>
      </div>
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-white/10 bg-primary px-4 pb-5 lg:hidden">
          {links.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={isActive(href) ? "page" : undefined} onClick={() => setOpen(false)} className={`block border-b border-white/10 px-2 py-3 font-medium ${isActive(href) ? "text-accent" : "text-white/90"}`}>{label}</Link>
          ))}
          <Link href="/contact" onClick={() => setOpen(false)} className="mt-4 flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 font-bold text-primary">Get a Quote <ArrowUpRight aria-hidden size={17} /></Link>
        </nav>
      )}
    </header>
  );
}
