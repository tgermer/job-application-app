import type { ReactNode } from "react";

interface PrintLayoutProps {
  children: ReactNode;
}

export function PrintLayout({ children }: PrintLayoutProps) {
  return (
    <div className="mx-auto max-w-[210mm] bg-white text-black print:mx-0 print:max-w-none print:shadow-none"
      style={{ fontFamily: '"IBM Plex Sans", ui-sans-serif, system-ui, sans-serif' }}
    >
      {children}
    </div>
  );
}
