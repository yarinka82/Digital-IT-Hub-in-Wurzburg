import { founders } from "@/data/founders";
import FounderCard from "./FounderCard";

export default function AboutUs() {
  return (
    <section className="bg-blue-950">
      <h1>Über uns</h1>
      <p className="mx-auto max-w-prose text-center text-xl font-semibold py-4">
        Vorstellung der Gründungsmitglieder und des Teams des Digital IT Hub in
        Würzburg e.V.
      </p>
      <p className="mx-auto max-w-prose text-center py-4">
        Der Digital IT Hub in Würzburg e.V. vereint Fachkräfte mit vielfältigen
        beruflichen Hintergründen, darunter Softwareentwicklung, Künstliche
        Intelligenz und Robotik, DevOps, FPV-Engineering, Cybersicherheit,
        Projektmanagement sowie Community-Management.
      </p>
      <ul className="grid grid-cols-1 justify-items-center gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {founders.map((founder) => (
          <FounderCard key={founder.id} founder={founder} />
        ))}
      </ul>
    </section>
  );
}
