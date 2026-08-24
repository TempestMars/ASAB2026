import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'How rats play matters · Sample recordings',
  description:
    'Sample recordings from a study of spatial, social, and kinematic aspects of play in rat development.',
  openGraph: {
    title: 'How rats play matters',
    description: 'Sample experiment recordings from a study of play in rat development.',
    images: [{ url: '/og.png', width: 1731, height: 909, alt: 'How rats play matters — sample experiment recordings' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How rats play matters',
    description: 'Sample experiment recordings from a study of play in rat development.',
    images: ['/og.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
