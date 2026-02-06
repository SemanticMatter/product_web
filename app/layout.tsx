import React from "react";

// In this client-side environment, we bypass Next.js server-side font optimization and metadata
// Fonts and CSS are loaded in index.html

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="font-sans text-slate-200 antialiased selection:bg-primary-500/30 selection:text-primary-200">
      {children}
    </div>
  );
}