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
  const cardStyles = twMerge(
    "flex flex-col gap-3 h-full w-58 justify-between relative bg-[#111] rounded-xl p-6",
    className,
  );

  const cardFrontContent = (
    <>
      {founder.fotoUrl && (
        <Image
          src={founder.fotoUrl}
          alt={founder.title}
          width={96}
          height={96}
          className="block h-24 w-24 self-center rounded-full object-cover sm:shrink-0"
          style={{ objectPosition: founder.fotoObjectPosition ?? "center 50%" }}
        />
      )}
      <div className="text-center h-8/10 flex flex-col gap-3 justify-between">
        <p className="wrap-anywhere text-gray-950 font-bold">{founder.title}</p>
        <p className="text-amber-400">{founder.position}</p>
        <div className="flex justify-center">
          {founder.link ? (
            <Link
              href={founder.link}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${founder.title} on LinkedIn`}
              className="mt-4 inline-flex items-center justify-center rounded hover:text-[#0a66c2] focus-visible:ring-2 focus-visible:ring-amber-500 focus:outline-none"
            >
              <GrLinkedin size={32} color="#141414" />
            </Link>
          ) : (
            <GrLinkedin size={32} color="#d4d4d4" />
          )}
        </div>
      </div>
    </>
  );
  return <li className={cardStyles}>{cardFrontContent}</li>;
}
