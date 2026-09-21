import { useEffect, useRef, useState } from "preact/hooks";

export interface MobileNavProps {
  navLinks: { label: string; href: string; isActive: boolean }[];
  hrefDe: string;
  hrefEn: string;
  currentLang: "de" | "en";
  ariaLabelMenu: string;
}

export default function MobileNav({
  navLinks,
  hrefDe,
  hrefEn,
  currentLang,
  ariaLabelMenu,
}: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  useEffect(() => {
    if (open && panelRef.current) {
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled])",
      );
      const first = focusables[0];
      if (first) first.focus();
    } else if (!open && buttonRef.current) {
      buttonRef.current.focus();
    }
  }, [open]);

  return (
    <div class="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        class="flex size-10 items-center justify-center rounded text-black hover:bg-black/5"
        aria-label={ariaLabelMenu}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        data-umami-event="mobile-nav-toggle"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <span class="text-2xl" aria-hidden="true">
            ×
          </span>
        ) : (
          <svg
            class="size-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        )}
      </button>
      {open && (
        <div
          id="mobile-nav-panel"
          ref={panelRef}
          class="absolute left-0 right-0 top-full z-50 border-b border-black/10 bg-white shadow-lg"
          role="dialog"
          aria-label={ariaLabelMenu}
        >
          <nav class="flex flex-col gap-0 py-2" aria-label={ariaLabelMenu}>
            {navLinks.map((item) => (
              <a
                href={item.href}
                class={`block rounded px-4 py-3 text-left font-bold no-underline ${item.isActive ? "text-[#F5B619]" : "text-black/70 hover:text-black"}`}
                aria-current={item.isActive ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {item.label}
              </a>
            ))}
            <div class="mt-2 flex gap-2 border-t border-black/10 px-4 pt-3">
              <a
                href={hrefDe}
                class={`rounded px-3 py-2 text-sm font-bold no-underline ${currentLang === "de" ? "text-[#F5B619]" : "text-black/70 hover:text-black"}`}
                onClick={() => setOpen(false)}
              >
                de
              </a>
              <a
                href={hrefEn}
                class={`rounded px-3 py-2 text-sm font-bold no-underline ${currentLang === "en" ? "text-[#F5B619]" : "text-black/70 hover:text-black"}`}
                onClick={() => setOpen(false)}
              >
                en
              </a>
            </div>
          </nav>
        </div>
      )}
    </div>
  );
}
