import Image from "next/image";

import styles from "./Hero.module.css";

export default function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 w-full overflow-hidden bg-[#07132f]"
    >
      <div
        className={`${styles["hero-bg-ambient"]} absolute -inset-[10%] sm:-inset-[15%] lg:-inset-[20%]`}
      />

      <svg
        viewBox="0 0 1440 680"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-60 sm:opacity-70"
      >
        <defs>
          <linearGradient id="hero-bg-blue">
            <stop offset="0%" stopColor="#3987ff" stopOpacity="0" />
            <stop offset="50%" stopColor="#3987ff" />
            <stop offset="100%" stopColor="#36d8f4" stopOpacity=".3" />
          </linearGradient>
        </defs>
        <path
          className={styles["hero-bg-wave"]}
          stroke="url(#hero-bg-blue)"
          d="M-80 240 C180 40 240 500 520 330 S920 150 1100 320 S1320 480 1520 210"
        />
        <path
          className={`${styles["hero-bg-wave"]} ${styles["hero-bg-wave-2"]}`}
          stroke="#625cff"
          d="M-80 440 C200 620 350 280 580 450 S900 610 1100 420 S1330 260 1520 470"
        />
        <path
          className={`${styles["hero-bg-wave"]} ${styles["hero-bg-wave-3"]}`}
          stroke="#34d4ef"
          d="M-80 110 C180 240 300 60 520 190 S900 350 1120 170 S1360 90 1520 160"
        />
      </svg>

      <div
        className={`${styles["hero-bg-float"]} absolute left-3 top-4 w-[155px] -rotate-6 sm:left-[4%] sm:top-[14%] sm:w-[210px] lg:left-[6%] lg:top-[5%] lg:w-[210px]`}
      >
        <Image
          src="/images/hero-shield.png"
          alt=""
          width={370}
          height={335}
          className="h-auto w-full object-contain"
          unoptimized
        />
      </div>

      <div
        className={`${styles["hero-bg-float"]} ${styles["hero-bg-delay-2"]} absolute right-3 top-6 w-[155px] rotate-3 sm:right-[5%] sm:top-[12%] sm:w-[210px] lg:right-[8%] lg:top-[5%] lg:w-[210px]`}
      >
        <Image
          src="/images/hero-robot.png"
          alt=""
          width={355}
          height={335}
          className="h-auto w-full object-contain"
          unoptimized
        />
      </div>

      <div
        className={`${styles["hero-bg-float"]} ${styles["hero-bg-delay-4"]} absolute right-[2%] bottom-8 w-[90px] sm:right-[4%] sm:bottom-[12%] sm:w-[145px] lg:right-[6%] lg:bottom-[4%] lg:w-[180px]`}
      >
        <Image
          src="/images/hero-chip.png"
          alt=""
          width={295}
          height={335}
          className="h-auto w-full object-contain"
          unoptimized
        />
      </div>

      <div
        className={`${styles["hero-bg-float"]} ${styles["hero-bg-delay-1"]} absolute bottom-8 left-[2%] w-[90px] sm:bottom-[12%] sm:left-[4%] sm:w-[145px] lg:bottom-[4%] lg:left-[6%] lg:w-[180px]`}
      >
        <Image
          src="/images/hero-hackathon.png"
          alt=""
          width={420}
          height={340}
          className="h-auto w-full object-contain"
          unoptimized
        />
      </div>

      <div
        className={`${styles["hero-bg-float"]} ${styles["hero-bg-delay-2"]} absolute bottom-8 left-[calc(50%-45px)] w-[90px] sm:bottom-[12%] sm:left-[calc(50%-72.5px)] sm:w-[145px] lg:bottom-[4%] lg:left-[calc(50%-90px)] lg:w-[180px]`}
      >
        <Image
          src="/images/hero-laptop.png"
          alt=""
          width={410}
          height={340}
          className="h-auto w-full object-contain"
          unoptimized
        />
      </div>

      <span
        className={`${styles["hero-bg-pulse"]} absolute left-[27%] top-[37%] h-1.5 w-1.5 rounded-full bg-blue-400 shadow-[0_0_20px_#3987ff] sm:h-2 sm:w-2`}
      />
      <span
        className={`${styles["hero-bg-pulse"]} ${styles["hero-bg-delay-2"]} absolute right-[28%] top-[25%] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_18px_#36d8f4]`}
      />
      <span
        className={`${styles["hero-bg-pulse"]} absolute bottom-[28%] right-[30%] h-1.5 w-1.5 rounded-full bg-violet-400 shadow-[0_0_20px_#8b68ff] sm:h-2 sm:w-2`}
      />
    </div>
  );
}
