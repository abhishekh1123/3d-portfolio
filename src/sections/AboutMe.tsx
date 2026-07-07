import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import TitleHeader from "../components/TitleHeader";
import { aboutContent } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const AboutMe = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".about-text",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.15,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "#about",
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section id="about" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="About Me"
          sub="🧑‍💻 Who I Am"
        />
        <div className="mt-16 max-w-4xl mx-auto flex flex-col gap-6">
          {aboutContent.paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="about-text text-white-50 text-lg md:text-xl leading-relaxed"
            >
              {paragraph}
            </p>
          ))}
          <div className="about-text mt-4">
            <a
              href="/images/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cta-wrapper md:w-80 md:h-16 w-60 h-12 inline-block"
            >
              <div className="cta-button group">
                <div className="bg-circle" />
                <p className="text">Download Resume</p>
                <div className="arrow-wrapper">
                  <img src="/images/arrow-down.svg" alt="download" />
                </div>
              </div>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMe;
