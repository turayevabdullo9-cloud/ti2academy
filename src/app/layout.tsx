import React from 'react';
import '../index.css';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'TI academy IT education CRM',
  description: 'Pro Student & Finance Management CRM Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uz">
      <body className="antialiased">{children}</body>
    </html>
  );
}
