import Image from "next/image";
import Link from "next/link";
import { logos } from "@/data/partnersLogos";

export default function Partners() {
  return (
    <section className="bg-white" aria-labelledby="logos-heading">
      <h2 id="logos-heading" className="sr-only">
        Our partners
      </h2>
      <div className="mx-auto max-w-6xl px-4 bg-white">
        <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-8">
          {logos.map((logo) => (
            <li key={logo.src} className="mx-auto h-12 w-32 sm:h-14 sm:w-36">
              <Link
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block h-full w-full transition duration-300 ease-in-out hover:scale-130 active:scale-130 focus-visible:scale-130
                focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-400"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  fill
                  sizes="(min-width: 640px) 144px, 128px"
                  className="object-contain"
                />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
