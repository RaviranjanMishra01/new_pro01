import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'CreatorFlow — Instagram DM Automation Engine & SaaS',
  description: 'More clicks, leads, and sales from Instagram on autopilot. Modern event-driven DM automation platform.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="bg-creator-dark text-white antialiased selection:bg-creator-lime selection:text-black">
        {children}
      </body>
    </html>
  );
}
