import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'How to play matters: spatial, social, and kinematic aspects of play in rat development',
  description:
    'Sample recordings from a study of spatial, social, and kinematic aspects of play in rat development.',
  openGraph: {
    title: 'How to play matters: spatial, social, and kinematic aspects of play in rat development',
    description: 'Sample experiment recordings from a study of play in rat development.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'How to play matters: spatial, social, and kinematic aspects of play in rat development',
    description: 'Sample experiment recordings from a study of play in rat development.',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
