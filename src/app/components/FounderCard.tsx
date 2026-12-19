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
    "flex flex-col gap-5 h-full w-58 justify-between relative bg-slate-900 rounded-xl p-6 shadow-[0_0_12px_rgb(96,165,250,0.6),0_0_48px_rgb(37,99,235,0.45)]",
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
          className="block h-32 w-32 self-center rounded-full object-cover sm:shrink-0"
          style={{ objectPosition: founder.fotoObjectPosition ?? "center 50%" }}
        />
      )}
      <div className="text-center flex flex-col gap-3 grow justify-between">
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
    </>
  );
  return <li className={cardStyles}>{cardFrontContent}</li>;
}
