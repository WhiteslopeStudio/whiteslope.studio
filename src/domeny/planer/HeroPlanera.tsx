"use client";

import Image from "next/image";

// Bardzo niskie hero planera na całą szerokość: pasek ze zdjęciem i napisem, żeby aplikacja była od razu widoczna.
export function HeroPlanera() {
  return (
    <section className="relative isolate overflow-hidden bg-marka-czern pt-[70px] md:pt-[72px]">
      <div className="relative h-[110px] w-full md:h-[170px]">
        <Image
          src="/_resources/planer/hero-planera-pasek.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>
    </section>
  );
}
