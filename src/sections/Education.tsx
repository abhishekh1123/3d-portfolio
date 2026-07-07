import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import TitleHeader from "../components/TitleHeader";
import { educationItems } from "../constants";

gsap.registerPlugin(ScrollTrigger);

const Education = () => {
  useGSAP(() => {
    gsap.fromTo(
      ".edu-card",
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
        ease: "power2.inOut",
        scrollTrigger: {
          trigger: "#education",
          start: "top 80%",
        },
      }
    );
  }, []);

  return (
    <section id="education" className="flex-center section-padding">
      <div className="w-full h-full md:px-10 px-5">
        <TitleHeader
          title="Education"
          sub="🎓 Academic Background"
        />
        <div className="mt-16 max-w-4xl mx-auto">
          {educationItems.map((item, index) => (
            <div
              key={index}
              className="edu-card card-border rounded-xl p-8 md:p-12"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="text-white text-2xl md:text-3xl font-semibold">
                    {item.degree}
                  </h3>
                  <p className="text-white-50 text-lg mt-1">{item.field}</p>
                  <p className="text-blue-50 mt-3">{item.institution}</p>
                </div>
                <div className="flex flex-col items-start md:items-end gap-2">
                  <span className="text-white-50">🗓️&nbsp;{item.period}</span>
                  <div className="bg-black-200 px-4 py-2 rounded-full">
                    <span className="text-white font-semibold">
                      CGPA: {item.cgpa}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
