import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiMail } from "react-icons/fi";
import { URL_ENUM } from "../../../enums/UrlEnum";
import { useTheme } from "../../../ThemeContext";
import "./footer.css";

const footerLinks = [
  { name: "Email", icon: FiMail, href: URL_ENUM.EMAIL, primary: true },
  { name: "LinkedIn", icon: FaLinkedinIn, href: URL_ENUM.LINKEDIN, external: true },
  { name: "GitHub", icon: FaGithub, href: URL_ENUM.GITHUB, external: true },
];

export default function Footer() {
  const { theme } = useTheme();

  return (
    <footer id="about" className="portfolio-footer" data-theme={theme} aria-labelledby="footer-heading">
      <div className="portfolio-footer__inner">
        <div className="portfolio-footer__main">
          <div className="portfolio-footer__intro">
            <h2 id="footer-heading">Let&apos;s work together.</h2>
            <p>Open to front-end opportunities and collaborations.</p>
          </div>

          <ul className="portfolio-footer__links" role="list">
            {footerLinks.map(({ name, icon: Icon, href, primary, external }) => (
              <li key={name}>
                <a
                  href={href}
                  data-primary={primary || undefined}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  <Icon aria-hidden="true" />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="portfolio-footer__copyright">&copy; 2026 Tiarro Elprida Tamba</p>
      </div>
    </footer>
  );
}
