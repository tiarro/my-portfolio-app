import { FiBriefcase } from "react-icons/fi";
import { useTheme } from "../../../ThemeContext";
import "./experience.css";

const experiences = [
  {
    name: "AthinAI",
    context: "Hospital analytics platform",
    role: "Full Stack Developer",
    start: { date: "2026-11", label: "Nov 2026" },
    end: null,
    highlights: [
      "Optimized PostgreSQL queries for a hospital length-of-stay report. In repeated development benchmarks, average SQL latency fell from 703 ms to 13 ms (98%) and render time from 1.43 s to 0.37 s (74%).",
      "Developed performance test scenarios with OpenAI Codex and verified five analytics features with Elastic APM, RUM, and Kibana across 50 backend requests and 51 browser interactions.",
      "Deployed releases to a Kubernetes development environment using GitLab CI/CD and Argo CD.",
    ],
  },
  {
    name: "Manufaktur AORI",
    context: "Manufacturing dashboard",
    role: "Frontend Developer",
    start: { date: "2026-06", label: "Jun 2026" },
    end: { date: "2026-08", label: "Aug 2026" },
    highlights: [
      "Built a dashboard and reusable master data interfaces for inventory and production with Nuxt 4, Vue 3, TypeScript, and Tailwind CSS.",
      "Integrated seven master data modules with REST APIs through Nuxt server routes, including CRUD for five modules and API-backed customer and item listings.",
      "Added Vitest and Playwright coverage for sessions, catalog filters, and CRUD workflows, and ran the tests in GitLab CI/CD.",
    ],
  },
  {
    name: "Mercubuana Back Office",
    context: "Accounting platform",
    role: "Frontend Developer",
    start: { date: "2025-11", label: "Nov 2025" },
    end: { date: "2026-02", label: "Feb 2026" },
    highlights: [
      "Built four General Ledger workflows in Next.js 16 and TypeScript with real-time validation, including bulk journal entries, balance sheets, trial balances, and profit and loss reports.",
      "Integrated with 8+ microservices and added PDF and Excel exports.",
      "Used virtual scrolling, lazy loading, and debounced search to handle thousands of transactions per period.",
    ],
  },
  {
    name: "ILK – Hutang Dagang",
    context: "Back-office management",
    role: "Frontend Developer",
    start: { date: "2025-04", label: "Apr 2025" },
    end: { date: "2025-10", label: "Oct 2025" },
    highlights: [
      "Built a back-office management system with Next.js 14 and Zustand for accounting, organization management, partner relations, and governance.",
      "Designed a modular frontend and standardized reusable components across business domains.",
      "Established code quality standards and automated workflows, and built responsive interfaces for desktop and mobile.",
    ],
  },
  {
    name: "Shopfloor HMI",
    context: "Machine monitoring",
    role: "Frontend Developer",
    start: { date: "2024-09", label: "Sep 2024" },
    end: { date: "2024-11", label: "Nov 2024" },
    highlights: [
      "Built a React 18 and TypeScript interface for real-time machine monitoring and job management.",
      "Delivered live updates over WebSockets with STOMP.js and SockJS, visualized job progress with Chart.js, and managed workflow state with MobX.",
    ],
  },
];

export default function Experience() {
  const { theme } = useTheme();

  return (
    <section id="experience" className="experience" data-theme={theme} aria-labelledby="experience-heading">
      <div className="experience__layout">
        <div className="experience__intro">
          <h2 id="experience-heading">
            <span className="experience__icon"><FiBriefcase aria-hidden="true" /></span>
            Experience
          </h2>
          <p>Professional projects across healthcare analytics, manufacturing, and finance.</p>
        </div>

        <ol className="experience__timeline" role="list">
          {experiences.map(({ name, context, role, start, end, highlights }) => (
            <li key={name} className="experience__entry">
              <p className="experience__period">
                <time dateTime={start.date}>{start.label}</time>
                {" – "}
                {end ? <time dateTime={end.date}>{end.label}</time> : "Present"}
              </p>
              <h3>{name}</h3>
              <p className="experience__role">{role} · {context}</p>
              <ul className="experience__highlights">
                {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
