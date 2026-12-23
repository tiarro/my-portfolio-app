import "./App.css";
import Header from "./components/oganisms/header";
import Footer from "./components/oganisms/footer";
import Experience from "./components/oganisms/experience";
import Home from "./components/oganisms/home";
import Projects from "./components/oganisms/projects";
import { Toast } from "primereact/toast";
import { SpeedDial } from "primereact/speeddial";
import { useRef } from "react";
import { FaHome } from "react-icons/fa";
import { FiBriefcase, FiFolder, FiPhoneCall, FiSend } from "react-icons/fi";
import Contact from "./components/oganisms/contact";

function App() {
  const toast = useRef<Toast | null>(null);
  const items = [
    {
      label: "Home",
      icon: <FaHome />,
      command: () => {
        document.getElementById("home")?.scrollIntoView({
        behavior: "smooth",
      });
      }
    },
    {
      label: "Experience",
      icon: <FiBriefcase />,
      command: () => {
        document.getElementById("experience")?.scrollIntoView({
        behavior: "smooth",
      });
      },
    },
    {
      label: "Projects",
      icon: <FiFolder />,
      command: () => {
        document.getElementById("projects")?.scrollIntoView({
        behavior: "smooth",
      });
      },
    },
    {
      label: "Contact",
      icon: <FiPhoneCall />,
      command: () => {
        document.getElementById("contact")?.scrollIntoView({
        behavior: "smooth",
      });
      },
    },
    {
      label: "Work Together",
      icon: <FiSend />,
      command: () => {
        document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
      },
    },
  ];
  return (
    <>
      <main className="flex flex-col items-center min-h-screen w-full overflow-x-hidden">
        <Header />
        <Home />
        <Experience />
        <Projects />
        <Contact />
        <div className="fixed bottom-0 right-0 z-40 w-full h-16 flex items-center justify-center md:z-50">
          <Toast ref={toast} />
          <SpeedDial
            model={items}
            direction="up"
            transitionDelay={80}
            showIcon="pi pi-bars"
            hideIcon="pi pi-times"
            className="speeddial-style right-6 sm:right-8 lg:right-16 bottom-6 sm:bottom-8 lg:bottom-10 gap-2 sm:gap-3"
            buttonClassName="p-button-outlined h-14 w-14 sm:h-14 sm:w-14 lg:h-16 lg:w-16 rounded-full text-sm sm:text-base"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

export default App;
