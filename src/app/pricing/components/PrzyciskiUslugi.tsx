import Link from 'next/link';

export default function PrzyciskiUslugi({ href, napis = 'Sprawdź' }: { href: string; napis?: string }) {
  return (
    <div className="relative z-10 flex gap-2">
      <Link href={href} className="rounded-full bg-white px-6 py-2.5 text-[14px] font-medium text-black transition-colors hover:bg-white/85">
        {napis}
      </Link>
      <Link href="/contact" prefetch={false} className="rounded-full bg-white/10 px-6 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-white/20">
        Kontakt
      </Link>
    </div>
  );
}
