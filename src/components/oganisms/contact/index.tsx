import { FaWhatsapp } from "react-icons/fa";
import { FiArrowUpRight, FiMail, FiPhoneCall } from "react-icons/fi";
import { URL_ENUM } from "../../../enums/UrlEnum";
import { useTheme } from "../../../ThemeContext";
import "./contact.css";

const contactMethods = [
  {
    name: "Email",
    icon: FiMail,
    address: "tiarroelprida11@gmail.com",
    href: URL_ENUM.EMAIL,
  },
  {
    name: "WhatsApp",
    icon: FaWhatsapp,
    address: "+62 878-9840-1241",
    href: URL_ENUM.WHATSAPP,
    external: true,
  },
];

export default function Contact() {
  const { theme } = useTheme();

  return (
    <section id="contact" className="portfolio-contact" data-theme={theme} aria-labelledby="contact-heading">
      <div className="portfolio-contact__panel">
        <div className="portfolio-contact__intro">
          <h2 id="contact-heading">
            <span className="portfolio-contact__heading-icon"><FiPhoneCall aria-hidden="true" /></span>
            Let&apos;s get in touch.
          </h2>
          <p>I&apos;m open to frontend roles and project collaborations.</p>
        </div>

        <div className="portfolio-contact__links">
          {contactMethods.map(({ name, icon: Icon, address, href, external }) => (
            <a
              key={name}
              className="portfolio-contact__link"
              data-channel={name.toLowerCase()}
              href={href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <span className="portfolio-contact__icon"><Icon aria-hidden="true" /></span>
              <span className="portfolio-contact__label">{name}</span>
              <span className="portfolio-contact__address">{address}</span>
              <FiArrowUpRight className="portfolio-contact__arrow" aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
