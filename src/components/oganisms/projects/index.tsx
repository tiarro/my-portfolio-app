import { FiArrowDown, FiArrowUpRight, FiBarChart2, FiBriefcase, FiCamera, FiCreditCard, FiFolder, FiPieChart, FiRefreshCw } from "react-icons/fi";
import { URL_ENUM } from "../../../enums/UrlEnum";
import { useTheme } from "../../../ThemeContext";
import "./projects.css";

const projects = [
  {
    title: "Teknologi Peentar App",
    category: "Company website",
    icon: FiBriefcase,
    tone: "blue",
    description:
      "Company Profile - Built a professional company profile website for Teknologi Peentar to enhance its digital presence. Focused on scalable component architecture and responsive design to ensure a seamless user experience across all devices while strengthening corporate branding.",
    technologies: ["React", "TypeScript", "Tailwind CSS"],
    link: URL_ENUM.PEENTAR,
  },
  {
    title: "Hemat Kuy",
    category: "Expense & budget tracker",
    icon: FiCreditCard,
    tone: "violet",
    description:
      "Hemat Kuy is a user-friendly app designed to help students and young adults manage their money better. It simplifies daily expense tracking, helps users set monthly budget limits, and provides clear reports to prevent overspending. The goal is to make financial management simple, accessible, and stress-free.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase"],
    link: URL_ENUM.HEMAT_KUY,
  },
  {
    id: "dompet-santai",
    title: "Dompet Santai",
    category: "Personal finance app",
    icon: FiPieChart,
    tone: "green",
    fullWidth: true,
    description:
      "Built a responsive personal finance app that helps users track income and expenses across cash, bank, and e-wallet accounts, set monthly budgets by category, and monitor progress toward savings goals.",
    highlights: [
      {
        title: "Dashboard & Reports",
        icon: FiBarChart2,
        description: "Developed a dashboard with six-month cash-flow charts, budget summaries, and upcoming bill reminders. Added searchable transaction history with CSV export.",
      },
      {
        title: "Receipt Scanning",
        icon: FiCamera,
        description: "Implemented browser-based receipt scanning with Tesseract.js to suggest transaction amounts that users can review and edit before saving.",
      },
      {
        title: "Offline Sync",
        icon: FiRefreshCw,
        description: "Built an offline transaction queue with IndexedDB so users can record expenses without a connection. Transactions sync to Supabase when the connection returns and are available on other devices using the same account.",
      },
    ],
    technologies: ["Nuxt 4", "Vue 3", "TypeScript", "Supabase", "IndexedDB", "Tesseract.js", "Vitest", "Playwright"],
    link: URL_ENUM.DOMPET_SANTAI,
  },
];

export default function Projects() {
  const { theme } = useTheme();

  return (
    <section id="projects" className="portfolio-projects" data-theme={theme} aria-labelledby="projects-heading">
      <div className="portfolio-projects__inner">
        <div className="portfolio-projects__header">
          <div>
            <h2 id="projects-heading" className="portfolio-projects__heading">
              <span className="portfolio-projects__icon"><FiFolder aria-hidden="true" /></span>
              Beyond My Day Job
            </h2>
            <p className="portfolio-projects__intro">
              Much of my professional work lives behind company walls, so I build personal projects to
              show how I think and work. Each one explores a familiar challenge, from handling
              data-heavy interfaces to delivering real-time updates.
            </p>
          </div>
          <a className="portfolio-projects__jump" href="#dompet-santai">
            Jump to Dompet Santai <FiArrowDown aria-hidden="true" />
          </a>
        </div>

        <div className="portfolio-projects__grid">
          {projects.map(({ id, title, category, icon: ProjectIcon, tone, description, highlights, technologies, link, fullWidth }) => (
            <article
              id={id}
              tabIndex={id ? -1 : undefined}
              key={title}
              className="portfolio-projects__card"
              data-tone={tone}
              data-full-width={fullWidth || undefined}
            >
              <div className="portfolio-projects__card-heading">
                <span className="portfolio-projects__card-icon"><ProjectIcon aria-hidden="true" /></span>
                <div>
                  <p className="portfolio-projects__category">{category}</p>
                  <h3>{title}</h3>
                </div>
              </div>
              <p>{description}</p>
              {highlights && (
                <ul className="portfolio-projects__highlights" role="list" aria-label="Project highlights">
                  {highlights.map(({ title: featureTitle, description: featureDescription, icon: Icon }) => (
                    <li key={featureTitle} className="portfolio-projects__feature">
                      <span className="portfolio-projects__feature-icon"><Icon aria-hidden="true" /></span>
                      <h4>{featureTitle}</h4>
                      <p>{featureDescription}</p>
                    </li>
                  ))}
                </ul>
              )}
              <div className="portfolio-projects__card-footer">
                <ul className="portfolio-projects__technologies" role="list" aria-label="Technologies">
                  {technologies.map((technology) => <li key={technology}>{technology}</li>)}
                </ul>
                <a
                  className="portfolio-projects__action"
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View project: ${title} (opens in a new tab)`}
                >
                  View Project <FiArrowUpRight aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
