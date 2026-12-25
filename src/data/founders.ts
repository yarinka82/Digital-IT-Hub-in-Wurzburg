export type Founder = {
  id: string;
  title: string;
  position: string;
  description: string;
  link?: string;
  fotoUrl: string;
  fotoObjectPosition?: `center ${number}%`;
};

export const founders: Founder[] = [
  {
    id: "1",
    title: "Iryna Velchenko – Gründerin und Vorsitzende des Vereins",
    position:
      "Softwareentwicklerin | Qualitätssicherung und Testing | Robotik und Engineering | Product Owner",
    description:
      "Verantwortlich für die strategische Weiterentwicklung des Digital IT Hub, die technologische Ausrichtung, die Produkte sowie die Koordination des Teams.",
    link: "https://www.linkedin.com/in/iryna-velchenko-698020292?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    fotoUrl: "/images/founderPhotos/Yarina.jpg",
  },
  {
    id: "2",
    title:
      "Illia Rohalskyi – Gründungsmitglied und stellvertretender Vorsitzender",
    position:
      "M.Sc. Künstliche Intelligenz | Ingenieur für KI- und LLM-Systeme",
    description:
      "Spezialisiert auf Künstliche Intelligenz, Large Language Models und die Entwicklung von KI-Systemen.",
    link: "https://www.linkedin.com/in/illiar?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    fotoUrl: "/images/founderPhotos/Illia.jpeg",
  },
  {
    id: "3",
    title: "Inna Vinnyk – Gründungsmitglied",
    position: "Frontend-Entwicklerin | Social Media und Kommunikation",
    description:
      "Verbindet technische Expertise mit Social-Media-Kommunikation.",
    link: "https://www.linkedin.com/in/inna-vinnyk-fullstack-dev?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    fotoUrl: "/images/founderPhotos/Inna.jpg",
    fotoObjectPosition: "center 20%",
  },
  {
    id: "4",
    title: "Sofia Bondarenko – Gründungsmitglied",
    position: "Java-Entwicklerin",
    description:
      "Tätig in der Softwareentwicklung und in Java-basierten Projekten.",
    link: "https://www.linkedin.com/in/sofia-bondarenko-585b88120?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    fotoUrl: "/images/founderPhotos/Sofia.jpg",
  },
  {
    id: "5",
    title: "Celine Anderlik – Gründungsmitglied",
    position: "Softwareentwicklerin",
    description:
      "Schwerpunkt auf der Java-Entwicklung und der Realisierung von Softwarelösungen.",
    link: "https://www.linkedin.com/in/celine-anderlik?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    fotoUrl: "/images/founderPhotos/Celine.jpg",
    fotoObjectPosition: "center 0%",
  },
  {
    id: "6",
    title: "Oleh Melnyk – Gründungsmitglied",
    position: "DevOps | Systemadministrator",
    description:
      "Verantwortlich für die Infrastruktur, DevOps, die Systemadministration sowie den Betrieb der Server.",
    link: "https://www.linkedin.com/in/melnyk-oleh?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    fotoUrl: "/images/founderPhotos/Oleh.jpg",
  },
  {
    id: "7",
    title: "Denys Samsonov – Gründungsmitglied",
    position: "Cybersicherheit",
    description:
      "Tätig im Bereich FPV-Technologien und Cybersicherheit; verbindet ingenieurtechnische Expertise mit Technologie und Sicherheit.",
    link: "https://www.linkedin.com/in/denys-samsonov-384198142?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    fotoUrl: "/images/founderPhotos/Denys.jpg",
  },
  {
    id: "8",
    title: "Dana Saudek – Ehrenmitglied des Vereins",
    position: "Scrum Master | Projektmanagerin",
    description:
      "Unterstützt die Strukturierung von Prozessen, die Teamentwicklung sowie die Projektorganisation.",
    link: "https://www.linkedin.com/in/dana-saudek?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    fotoUrl: "/images/founderPhotos/Dana.jpg",
  },
];
