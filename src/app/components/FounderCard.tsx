"use client";

import { useState } from "react";
import { twMerge } from "tailwind-merge";
import { Founder } from "@/data/founders";
import Image from "next/image";
import Link from "next/link";
import { GrLinkedin } from "react-icons/gr";

export default function FounderCard({
  founder,
  className = "",
}: {
  founder: Founder;
  className?: string;
}) {
  const [isFlipped, setIsFlipped] = useState(false);
  const cardStyles = twMerge(
    "relative h-full w-58 [perspective:1000px] shadow-[0_0_12px_rgb(96,165,250,0.6),0_0_48px_rgb(37,99,235,0.45)]",
    className,
  );

  const faceStyles =
    "col-start-1 row-start-1 flex min-w-0 flex-col items-center justify-between gap-5 rounded-xl bg-slate-900 p-6 pb-16 [backface-visibility:hidden]";

  return (
    <li className={cardStyles}>
      <div
        className={`grid h-full [transform-style:preserve-3d] transition-transform duration-700 motion-reduce:transition-none ${
          isFlipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        <div className={faceStyles} aria-hidden={isFlipped} inert={isFlipped}>
          {founder.fotoUrl && (
            <Image
              src={founder.fotoUrl}
              alt={founder.title}
              width={96}
              height={96}
              className="block h-30 w-30 self-center rounded-full object-cover ring-2 ring-sky-100/70 shadow-[0_0_10px_rgba(186,230,253,0.65),0_0_24px_rgba(96,165,250,0.4)] sm:shrink-0"
              style={{
                objectPosition: founder.fotoObjectPosition ?? "center 50%",
              }}
            />
          )}
          <div className="flex grow flex-col justify-between gap-3 text-center">
            <h4 className="wrap-anywhere">{founder.title}</h4>
            <div className="flex justify-center">
              {founder.link ? (
                <Link
                  href={founder.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${founder.title} on LinkedIn`}
                  className="mt-4 inline-flex items-center justify-center rounded hover:text-[#0a66c2] focus-visible:ring-2 focus-visible:ring-amber-500 focus:outline-none"
                >
                  <GrLinkedin size={32} color="#0077B5" />
                </Link>
              ) : (
                <GrLinkedin size={32} color="#d4d4d4" />
              )}
            </div>
          </div>
        </div>

        <div
          className={`${faceStyles} [transform:rotateY(180deg)]`}
          aria-hidden={!isFlipped}
          inert={!isFlipped}
        >
          <div className="flex grow flex-col justify-center gap-4 text-center">
            <p className="text-sm font-semibold text-sky-200">
              {founder.position}
            </p>
            <p className="text-sm leading-relaxed text-slate-200">
              {founder.description}
            </p>
          </div>
        </div>
      </div>

      <button
        type="button"
        aria-label={
          isFlipped
            ? `Zurück zum Profil von ${founder.title}`
            : `Mehr über ${founder.title}`
        }
        onClick={() => setIsFlipped((flipped) => !flipped)}
        className="absolute bottom-3 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded px-2 py-1 text-base font-semibold text-sky-300 underline underline-offset-4 hover:text-white focus-visible:ring-2 focus-visible:ring-amber-500 focus:outline-none"
      >
        {isFlipped ? "Zurück" : "Mehr erfahren"}
      </button>
    </li>
  );
}
