import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Satchel Fashion | Premium Leather Goods Manufacturer India',
  description: 'OEM, ODM and private-label leather goods manufacturing in Kolkata, India for European brands, retailers and importers.',
  keywords: ['Leather Goods Manufacturer India','Private Label Leather Goods','OEM Leather Manufacturer','Leather Bag Supplier Europe'],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
