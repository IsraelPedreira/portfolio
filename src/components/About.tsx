import { Code2, Server, Shield } from "lucide-react";

const About = () => {
  return (
    <section id="sobre" className="section-container">
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="section-title mb-8">
            <span className="section-number">01.</span>
            Sobre mim
            <div className="h-px flex-1 bg-border ml-4" />
          </h2>

          <div className="space-y-4 text-muted-foreground leading-relaxed">
            <p>
              Sou um desenvolvedor backend apaixonado por construir sistemas robustos
              e escaláveis. Atualmente cursando{" "}
              <span className="text-primary">Ciência da Computação na UFBA</span>,
              com previsão de conclusão em 2026.
            </p>
            <p>
              Minha jornada começou em 2022 como estagiário full-stack, onde descobri
              minha paixão pelo backend. Desde então, venho me especializando em
              tecnologias como Node.js, Python e mais recentemente Go.
            </p>
            <p>
              Tenho forte interesse em{" "}
              <span className="text-terminal-cyan">cibersegurança</span> e{" "}
              <span className="text-code-purple">blockchain</span>, áreas que venho
              explorando através de projetos acadêmicos e iniciações científicas.
            </p>
          </div>

          <div className="mt-8 font-mono text-sm">
            <p className="text-muted-foreground mb-3">
              Tecnologias que trabalho atualmente:
            </p>
            <div className="grid grid-cols-2 gap-2">
              {[
                "Node.js / NestJS",
                "Python",
                "TypeScript",
                "PostgreSQL",
                "Docker",
                "AWS / GCP",
              ].map((tech) => (
                <div key={tech} className="flex items-center gap-2 text-muted-foreground">
                  <span className="text-primary">▹</span>
                  {tech}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Cards */}
        <div className="grid gap-4">
          <div className="card-gradient p-6 rounded-lg border border-border hover:border-primary/50 transition-colors duration-300 group">
            <Server className="text-primary mb-4 group-hover:scale-110 transition-transform duration-300" size={32} />
            <h3 className="text-lg font-semibold text-foreground mb-2">Backend Development</h3>
            <p className="text-muted-foreground text-sm">
              APIs RESTful, microserviços, otimização de queries e implementação
              de sistemas de pagamento.
            </p>
          </div>

          <div className="card-gradient p-6 rounded-lg border border-border hover:border-terminal-cyan/50 transition-colors duration-300 group">
            <Code2 className="text-terminal-cyan mb-4 group-hover:scale-110 transition-transform duration-300" size={32} />
            <h3 className="text-lg font-semibold text-foreground mb-2">Clean Code</h3>
            <p className="text-muted-foreground text-sm">
              Código limpo, bem documentado e testável. Boas práticas de
              desenvolvimento e padrões de projeto.
            </p>
          </div>

          <div className="card-gradient p-6 rounded-lg border border-border hover:border-code-purple/50 transition-colors duration-300 group">
            <Shield className="text-code-purple mb-4 group-hover:scale-110 transition-transform duration-300" size={32} />
            <h3 className="text-lg font-semibold text-foreground mb-2">Cibersegurança</h3>
            <p className="text-muted-foreground text-sm">
              Desenvolvimento de plataformas educacionais e pesquisa em
              identidade digital descentralizada.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
