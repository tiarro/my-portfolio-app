import { type CSSProperties, useEffect, useId, useRef, useState } from "react";
import { MyImage } from "../../../assets/img";
import { useTheme } from "../../../ThemeContext";
import { FaGithub, FaReact, FaSass, FaEye } from "react-icons/fa";
import { RiNextjsFill } from "react-icons/ri";
import { SiJavascript, SiNuxtdotjs, SiTailwindcss, SiTypescript, SiVuedotjs } from "react-icons/si";
import { RESUME_PDF_URL, URL_ENUM } from "../../../enums/UrlEnum";
import { Button } from "primereact/button";
import "./tech-stack.css";

const actionButtonClass = "inline-flex min-h-11 min-w-28 items-center justify-center !gap-2 !rounded-lg !border !border-transparent !px-4 !py-2.5 bg-gradient-to-r text-sm font-semibold text-white shadow-lg transition-colors duration-200";

const technologies = [
  { name: "React", icon: FaReact, light: "#087e9c", dark: "#62d9fa" },
  { name: "Next.js", icon: RiNextjsFill, light: "#1a263b", dark: "#edf3ff" },
  { name: "Vue", icon: SiVuedotjs, light: "#137b58", dark: "#65d6a4" },
  { name: "Nuxt", icon: SiNuxtdotjs, light: "#00764a", dark: "#25e5a0" },
  { name: "JavaScript", icon: SiJavascript, light: "#906600", dark: "#f8d34e" },
  { name: "TypeScript", icon: SiTypescript, light: "#1767b3", dark: "#69adff" },
  { name: "Sass", icon: FaSass, light: "#ac3f79", dark: "#f292c8" },
  { name: "Tailwind CSS", icon: SiTailwindcss, light: "#087c91", dark: "#51d6e7" },
];

export default function Home() {
  const { theme } = useTheme();
  const isDarkTheme = theme === "dark";
  const [activeTechnology, setActiveTechnology] = useState<string | null>(null);
  const techStackRef = useRef<HTMLDivElement>(null);
  const techStackId = useId();

  useEffect(() => {
    if (activeTechnology === null) return;

    const dismissOnOutsidePress = (event: PointerEvent) => {
      if (event.target instanceof Node && !techStackRef.current?.contains(event.target)) {
        setActiveTechnology(null);
      }
    };

    document.addEventListener("pointerdown", dismissOnOutsidePress);
    return () => document.removeEventListener("pointerdown", dismissOnOutsidePress);
  }, [activeTechnology]);

  return (
    <section
      id="home"
      className={`flex min-h-screen w-full flex-col items-center justify-center gap-[clamp(1.5rem,4vw,3.25rem)] border-b !px-5 !pb-10 !pt-[calc(6.125rem+1px)] sm:!px-8 md:!pt-28 lg:!px-12 lg:!pb-14
        ${isDarkTheme ? "border-white/50" : "border-black/50"}`}
    >
      <div className="mx-auto !grid w-full max-w-6xl items-center gap-[clamp(1.75rem,4vw,3.5rem)] py-2 lg:grid-cols-[minmax(15rem,2fr)_minmax(0,3fr)] lg:py-4">
        <div className="group relative justify-self-center">
          <div
            className={`absolute -inset-5 rounded-full blur opacity-75 group-hover:opacity-100 transition duration-300 scale-110 ${
              isDarkTheme
                ? "bg-gradient-to-r from-purple-600 to-pink-600"
                : "bg-gradient-to-r from-blue-600 to-purple-600"
            }`}
          ></div>
          <img
            src={MyImage}
            alt="Tiarro Elprida Tamba"
            width={1086}
            height={1448}
            className={`relative size-[clamp(8.5rem,30vw,13rem)] rounded-full border-4 object-cover object-[center_30%] shadow-xl transition-colors duration-300 lg:size-[clamp(15rem,23vw,19rem)] ${
              isDarkTheme ? "border-white/50" : "border-black/50"
            }`}
          />
        </div>

        <div className="w-full max-w-[42rem] justify-self-center text-center lg:justify-self-start lg:text-left">
          <p className={`!mb-2 text-sm font-medium sm:text-base ${isDarkTheme ? "text-gray-300" : "text-gray-700"}`}>
            Hi, I&apos;m
          </p>
          <h1
            className={`text-balance text-[clamp(2rem,8vw,3.5rem)] font-extrabold leading-[1.05] tracking-tight transition-colors duration-300 lg:text-[clamp(2.75rem,4.35vw,4.25rem)] ${
              isDarkTheme ? "text-white" : "text-black"
            }`}
          >
            Tiarro Elprida Tamba
          </h1>
          <p className={`!mt-3 text-[clamp(1.125rem,2.4vw,1.625rem)] font-semibold ${isDarkTheme ? "text-blue-300" : "text-blue-700"}`}>
            Frontend Developer
          </p>
          <p className={`!mt-2 text-balance text-[clamp(1rem,2vw,1.25rem)] font-medium ${isDarkTheme ? "text-gray-100" : "text-gray-900"}`}>
            I build fast, scalable web experiences.
          </p>
          <p
            className={`mx-auto !mt-3 max-w-[60ch] text-pretty text-[clamp(0.9375rem,1.65vw,1.125rem)] leading-[1.65] transition-colors duration-300 lg:mx-0 ${
              isDarkTheme ? "text-gray-300" : "text-gray-700"
            }`}
          >
            I speak <strong>TypeScript</strong>, switch comfortably between <strong>React</strong> and{" "}
            <strong>Vue</strong>, style it all with <strong>Tailwind</strong>, team up with AI coding agents like{" "}
            <strong className="whitespace-nowrap">OpenAI Codex</strong>, and ship it with{" "}
            <strong className="whitespace-nowrap">GitLab CI/CD</strong>.
          </p>

          <div className="!mt-6 flex items-center justify-center !gap-4 lg:justify-start">
            <Button
              className={`${actionButtonClass} from-blue-600 to-sky-600 hover:from-blue-700 hover:to-sky-700`}
              onClick={() => window.open(URL_ENUM.GITHUB, "_blank", "noopener,noreferrer")}
            >
              <FaGithub aria-hidden="true" className="text-base" />
              GitHub
            </Button>
            <Button
              className={`${actionButtonClass} ${isDarkTheme
                ? "from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                : "from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800"
              }`}
              onClick={() => window.open(RESUME_PDF_URL, "_blank")}
            >
              <FaEye aria-hidden="true" className="text-base" />
              View CV
            </Button>
          </div>
        </div>
      </div>

      <section className="home-tech-stack" data-theme={theme} aria-labelledby={`${techStackId}-heading`}>
        <h2 className="home-tech-stack__heading" id={`${techStackId}-heading`}>Tech Stack</h2>
        <div ref={techStackRef} className="home-tech-stack__grid">
          {technologies.map(({ name, icon: Icon, light, dark }, index) => {
            const isActive = activeTechnology === name;
            const tooltipId = `${techStackId}-${index}`;
            const accent = isDarkTheme ? dark : light;

            return (
              <div key={name} className="home-tech-stack__item" style={{ "--tech-accent": accent } as CSSProperties}>
                <button
                  type="button"
                  className="home-tech-stack__card"
                  aria-describedby={isActive ? tooltipId : undefined}
                  onClick={() => setActiveTechnology(isActive ? null : name)}
                  onBlur={() => setActiveTechnology(null)}
                  onKeyDown={(event) => {
                    if (event.key === "Escape") setActiveTechnology(null);
                  }}
                >
                  <span className="home-tech-stack__icon"><Icon aria-hidden="true" /></span>
                  <span className="home-tech-stack__label">{name}</span>
                </button>
                {isActive && (
                  <span id={tooltipId} role="tooltip" className="home-tech-stack__tooltip">
                    {name}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </section>
  );
}
