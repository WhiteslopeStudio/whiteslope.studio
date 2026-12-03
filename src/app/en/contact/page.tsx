import type { Metadata } from 'next';
import { StronaKontaktu } from '@/domeny/kontakt/StronaKontaktu';

export const metadata: Metadata = {
  title: 'Contact | Whiteslope Studio',
  description: 'Write to us or book a free 30-minute consultation with our team.',
  alternates: { canonical: '/en/contact', languages: { 'pl-PL': '/contact', en: '/en/contact' } },
};

export default function EnglishContactPage() {
  return (
    <div lang="en">
      <StronaKontaktu />
    </div>
  );
}
