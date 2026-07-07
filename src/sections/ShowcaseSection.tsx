import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import { projectsData } from "../constants";
import TitleHeader from "../components/TitleHeader";

gsap.registerPlugin(ScrollTrigger);

const AppShowcase = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    gsap.fromTo(
      sectionRef.current,
      { opacity: 0 },
      { opacity: 1, duration: 1.5 }
    );

    gsap.utils.toArray(".project-card").forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          delay: 0.2 * (index + 1),
          scrollTrigger: {
            trigger: card,
            start: "top bottom-=100",
          },
        }
      );
    });
  }, []);

  const featuredProject = projectsData.find((p) => p.featured);
  const otherProjects = projectsData.filter((p) => !p.featured);

  return (
    <div id="work" ref={sectionRef} className="app-showcase">
      <div className="w-full">
        <TitleHeader
          title="Featured Projects"
          sub="🚀 What I've Built"
        />

        <div className="showcaselayout mt-16">
          {/* Featured Project — large card */}
          {featuredProject && (
            <div className="project-card first-project-wrapper">
              <div className="image-wrapper">
                <img
                  src={featuredProject.imgPath}
                  alt={featuredProject.title}
                />
              </div>
              <div className="text-content">
                <div className="flex items-center gap-3 mb-3">
                  <h2>{featuredProject.title}</h2>
                  <span className="bg-white text-black text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                    Featured
                  </span>
                </div>
                <p className="text-white-50 md:text-xl">
                  {featuredProject.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {featuredProject.tags.map((tag) => (
                    <span
                      key={tag}
                      className="bg-black-200 text-white-50 text-sm px-3 py-1 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4 mt-5">
                  {featuredProject.github && (
                    <a
                      href={featuredProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white-50 hover:text-white transition-colors duration-300 flex items-center gap-2"
                    >
                      <img
                        src="/images/github.svg"
                        alt="GitHub"
                        className="size-5 invert"
                      />
                      GitHub
                    </a>
                  )}
                  {featuredProject.live && (
                    <a
                      href={featuredProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white-50 hover:text-white transition-colors duration-300 flex items-center gap-2"
                    >
                      <img
                        src="/images/arrow-right.svg"
                        alt="live"
                        className="size-4"
                      />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* Other projects — grid */}
          <div className="project-list-wrapper overflow-hidden">
            {otherProjects.map((project) => (
              <div key={project.title} className="project project-card">
                <div className="image-wrapper bg-black-200">
                  <img src={project.imgPath} alt={project.title} />
                </div>
                <h2>{project.title}</h2>
                <p className="text-white-50 text-sm mt-2 line-clamp-2">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {project.tags.slice(0, 4).map((tag) => (
                    <span
                      key={tag}
                      className="bg-black-200 text-white-50 text-xs px-2 py-0.5 rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 mt-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white-50 hover:text-white transition-colors duration-300 text-sm flex items-center gap-1"
                    >
                      GitHub →
                    </a>
                  )}
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white-50 hover:text-white transition-colors duration-300 text-sm flex items-center gap-1"
                    >
                      Live Demo →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AppShowcase;
