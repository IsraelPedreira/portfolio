import { ExternalLink, Github, Users, Award, FlaskConical, Calendar } from "lucide-react";

const projects = [
  {
    title: "Projeto Carbon ID",
    subtitle: "Iniciação Científica RNP - UFBA",
    period: "Jun 2025 - Dez 2025",
    description:
      "Pesquisa aplicada focada em identidade digital e rastreabilidade de carbono utilizando tecnologias descentralizadas. Contribuição na modelagem de dados, estruturação de APIs e integração com soluções blockchain.",
    techs: ["Blockchain", "APIs", "Identidade Digital"],
    icon: FlaskConical,
    featured: true,
  },
  {
    title: "Coordenador de Projetos",
    subtitle: "InfoJr UFBA",
    period: "Abr 2024 - Jun 2025",
    description:
      "Gerenciamento de equipe técnica de desenvolvedores em múltiplos projetos. Liderança de planejamento, divisão de tarefas e resolução de impedimentos. Facilitação da comunicação entre equipe e clientes.",
    techs: ["Gestão de Projetos", "Liderança", "Scrum"],
    icon: Users,
    featured: true,
  },
  {
    title: "SEMCOMP 2024",
    subtitle: "Semana da Computação de Salvador",
    period: "Abr 2024 - Set 2025",
    description:
      "Integrante do eixo de Experiência na organização do evento, contribuindo na concepção de vivências interativas para os participantes e palestrantes.",
    techs: ["Organização de Eventos", "UX"],
    icon: Calendar,
  },
  {
    title: "Hacktoberfest 2024",
    subtitle: "Globo",
    period: "Outubro 2024",
    description:
      "Contribuição com projetos open source durante o Hacktoberfest promovido pela Globo, alcançando a meta de pull requests e recebendo premiação pela participação.",
    techs: ["Open Source", "Git", "Colaboração"],
    icon: Award,
    link: "https://github.com/IsraelPedreira",
  },
];

const certifications = [
  { title: "Capacitação em Redes 5G", institution: "Instituto Tomorrow - UFBA" },
  { title: "Capacitação em Engenharia de Dados", institution: "Instituto Tomorrow - UFBA" },
  { title: "Back End Development and APIs", institution: "freeCodeCamp" },
];

const Projects = () => {
  return (
    <section id="projetos" className="section-container">
      <h2 className="section-title mb-12">
        <span className="section-number">04.</span>
        Projetos & Atividades
        <div className="h-px flex-1 bg-border ml-4" />
      </h2>

      {/* Featured Projects */}
      <div className="grid md:grid-cols-2 gap-6 mb-12">
        {projects.filter((p) => p.featured).map((project) => (
          <div
            key={project.title}
            className="card-gradient p-6 rounded-lg border border-border hover:border-primary/50 transition-all duration-300 group relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            
            <div className="relative">
              <div className="flex items-start justify-between mb-4">
                <project.icon className="text-primary" size={28} />
                <span className="text-xs font-mono text-muted-foreground">{project.period}</span>
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
                {project.title}
              </h3>
              <p className="text-sm text-primary mb-4">{project.subtitle}</p>

              <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.techs.map((tech) => (
                  <span key={tech} className="skill-tag text-xs">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Other Projects */}
      <div className="grid md:grid-cols-2 gap-4 mb-12">
        {projects.filter((p) => !p.featured).map((project) => (
          <div
            key={project.title}
            className="card-gradient p-5 rounded-lg border border-border hover:border-primary/30 transition-all duration-300 group"
          >
            <div className="flex items-start justify-between mb-3">
              <project.icon className="text-muted-foreground group-hover:text-primary transition-colors" size={20} />
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-muted-foreground">{project.period}</span>
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
              </div>
            </div>

            <h3 className="font-semibold text-foreground mb-1 group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-xs text-primary mb-2">{project.subtitle}</p>
            <p className="text-muted-foreground text-sm mb-3">{project.description}</p>

            <div className="flex flex-wrap gap-1.5">
              {project.techs.map((tech) => (
                <span key={tech} className="text-xs font-mono text-muted-foreground">
                  {tech}
                  {project.techs.indexOf(tech) < project.techs.length - 1 && " · "}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Certifications */}
      <div className="card-gradient p-6 rounded-lg border border-border">
        <h3 className="font-mono text-primary text-sm mb-6 uppercase tracking-wider">
          {"// Formações Complementares"}
        </h3>
        <div className="grid md:grid-cols-3 gap-4">
          {certifications.map((cert) => (
            <div key={cert.title} className="p-4 bg-secondary/50 rounded-md">
              <p className="text-foreground font-medium text-sm">{cert.title}</p>
              <p className="text-muted-foreground text-xs mt-1">{cert.institution}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
