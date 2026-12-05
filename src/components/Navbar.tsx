"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navigation } from "@/data/himasif";
import { Logos } from "./Logos";

export function Navbar({ detailSection }: { detailSection?: "tentang" | "pengurus" | "kegiatan" }) {
  const SectionLink = detailSection ? Link : "a";
  const [active, setActive] = useState("beranda");
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (detailSection) return;
    const sections = navigation.flatMap(({ id }) => {
      const section = document.getElementById(id);
      return section ? [section] : [];
    });
    const update = () => {
      const marker = Math.max(112, window.innerHeight * 0.28);
      const atBottom = window.scrollY > 0 && window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
      const visible = atBottom ? sections.at(-1) : sections.findLast((section) => section.getBoundingClientRect().top <= marker);
      setActive(visible?.id ?? "beranda");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [detailSection]);

  useEffect(() => {
    if (!open) return;
    const dismiss = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 961px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [open]);

  return (
    <div className="site-header-slot">
      <header className="site-header" ref={header}>
        <div className="shell header-inner">
          <SectionLink className="brand" href={detailSection ? "/#beranda" : "#beranda"} onClick={() => setOpen(false)}>
            <Logos decorative />
            <span className="brand-word">HIMASIF<small>Universitas Bengkulu</small></span>
          </SectionLink>
          <button
            ref={toggle}
            type="button"
            className="menu-toggle icon-button"
            aria-expanded={open}
            aria-controls="primary-navigation"
            aria-label={open ? "Tutup menu" : "Buka menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
          <nav
            id="primary-navigation"
            className="primary-nav"
            aria-label="Navigasi utama"
            data-open={open}
          >
            {navigation.map(({ id, label }) => (
              <SectionLink
                key={id}
                href={`${detailSection ? "/" : ""}#${id}`}
                aria-current={(detailSection ?? active) === id ? "location" : undefined}
                onClick={() => setOpen(false)}
              >
                {label}
              </SectionLink>
            ))}
          </nav>
        </div>
      </header>
    </div>
  );
}
