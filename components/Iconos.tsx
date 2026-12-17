/* Iconos de trazo del canvas (24 × 24, currentColor). El de WhatsApp es LogoWhatsApp de core. */

export function IconoTelefono({ tamano = 22 }: { tamano?: number }) {
  return (
    <svg width={tamano} height={tamano} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2" />
    </svg>
  );
}

export function IconoMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  );
}

export function IconoBici() {
  return (
    <svg width="26" height="18" viewBox="0 0 26 18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="5" cy="12" r="4.5" />
      <circle cx="21" cy="12" r="4.5" />
      <path d="M5 12l5-7h7l4 7M10 5l3 7h-3M15 2h3" />
    </svg>
  );
}

export function IconoEscudo() {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 1l7 3v5c0 5-3 8.5-7 10-4-1.5-7-5-7-10V4z" />
      <path d="M5.5 10l2.5 2.5 4.5-5" strokeLinecap="round" />
    </svg>
  );
}
