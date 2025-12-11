import { useState } from "react";
import { MapPin, Calendar } from "lucide-react";

const experiences = [
  {
    company: "Automind",
    role: "Estagiário em C#",
    period: "Jun 2025 - Set 2025",
    location: "Salvador, BA",
    description: [
      "Introdução prática à linguagem C#, com foco em estruturas de programação e ambiente de desenvolvimento .NET",
      "Auxiliei na implementação de novas funcionalidades, correções de bugs e refatoração de códigos",
    ],
    techs: ["C#", ".NET", "Visual Studio"],
  },
  {
    company: "RNP - Projeto HackInSDN",
    role: "Graduando Bolsista",
    period: "Jan 2025 - Jul 2025",
    location: "Salvador, BA",
    description: [
      "Colaborei no desenvolvimento da plataforma educacional vinculada ao programa Hackers do Bem, focado em capacitação em cibersegurança",
      "Responsável pela implementação e manutenção de funcionalidades da infraestrutura da plataforma",
    ],
    techs: ["Python", "Cibersegurança", "Infraestrutura", "Flask"],
  },
  {
    company: "Reis Softwares",
    role: "Desenvolvedor Node.js I",
    period: "Set 2024 - Jun 2025",
    location: "Salvador, BA",
    description: [
      "Destaque para desenvolvimento com Node.js no back-end, incluindo implementação de pagamentos via PIX e Bitcoin",
      "Otimizei consultas SQL e implementei cache em endpoints, reduzindo tempo de resposta das aplicações",
    ],
    techs: ["Node.js", "MySQL", "Cache", "PIX", "Bitcoin"],
  },
  {
    company: "Reis Softwares",
    role: "Estagiário Full-Stack",
    period: "Ago 2022 - Ago 2024",
    location: "Salvador, BA",
    description: [
      "Colaborei com a equipe em soluções de front-end, back-end e banco de dados usando JavaScript, Express, HTML, CSS, MySQL, React.js e Handlebars",
    ],
    techs: ["JavaScript", "Express", "React.js", "MySQL", "Handlebars"],
  },
];

const Experience = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <section id="experiencia" className="section-container">
      <h2 className="section-title mb-12">
        <span className="section-number">02.</span>
        Experiência
        <div className="h-px flex-1 bg-border ml-4" />
      </h2>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Company Tabs */}
        <div className="flex md:flex-col overflow-x-auto md:overflow-visible border-b md:border-b-0 md:border-l border-border">
          {experiences.map((exp, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`px-4 py-3 text-left font-mono text-sm whitespace-nowrap transition-all duration-300
                ${
                  activeIndex === index
                    ? "text-primary bg-primary/10 border-b-2 md:border-b-0 md:border-l-2 border-primary md:-ml-px"
                    : "text-muted-foreground hover:text-primary hover:bg-primary/5"
                }`}
            >
              {exp.company}
            </button>
          ))}
        </div>

        {/* Experience Details */}
        <div className="flex-1 min-h-[300px]">
          <div className="animate-fade-in-up" key={activeIndex}>
            <h3 className="text-xl font-semibold text-foreground">
              {experiences[activeIndex].role}{" "}
              <span className="text-primary">@ {experiences[activeIndex].company}</span>
            </h3>

            <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
              <span className="flex items-center gap-1">
                <Calendar size={14} />
                {experiences[activeIndex].period}
              </span>
              <span className="flex items-center gap-1">
                <MapPin size={14} />
                {experiences[activeIndex].location}
              </span>
            </div>

            <ul className="mt-6 space-y-4">
              {experiences[activeIndex].description.map((item, i) => (
                <li key={i} className="flex gap-3 text-muted-foreground">
                  <span className="text-primary mt-1.5">▹</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap gap-2">
              {experiences[activeIndex].techs.map((tech) => (
                <span key={tech} className="skill-tag">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
