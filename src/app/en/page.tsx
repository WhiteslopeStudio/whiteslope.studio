import type { Metadata } from 'next';
import HomePage from '../page';

export const metadata: Metadata = {
  title: 'Websites for Companies | WhiteSlope Studio',
  description: 'We build websites, web software, automation and marketing for companies.',
  alternates: { canonical: '/en', languages: { 'pl-PL': '/', en: '/en' } },
};

export default function EnglishHomePage() {
  return (
    <div lang="en">
      <HomePage />
    </div>
  );
}
