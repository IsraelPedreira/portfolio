const skillCategories = [
  {
    title: "Linguagens",
    skills: ["Python", "JavaScript", "TypeScript", "Java", "C#", "Go", "HTML+CSS"],
    color: "primary",
  },
  {
    title: "Frameworks",
    skills: ["Node.js", "NestJS", "Spring Boot", "React.js", "Express"],
    color: "terminal-cyan",
  },
  {
    title: "Databases",
    skills: ["PostgreSQL", "MySQL", "MongoDB"],
    color: "code-purple",
  },
  {
    title: "DevOps & Cloud",
    skills: ["Docker", "AWS", "GCP", "Git", "GitHub"],
    color: "code-orange",
  },
  {
    title: "Ferramentas",
    skills: ["VS Code", "Linux", "Postman", "Insomnia"],
    color: "primary",
  },
  {
    title: "Soft Skills",
    skills: ["Pensamento Analítico", "Comunicação", "Liderança", "Aprendizado Independente"],
    color: "terminal-cyan",
  },
];

const Skills = () => {
  return (
    <section id="skills" className="section-container">
      <h2 className="section-title mb-12">
        <span className="section-number">03.</span>
        Competências
        <div className="h-px flex-1 bg-border ml-4" />
      </h2>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {skillCategories.map((category) => (
          <div
            key={category.title}
            className="card-gradient p-6 rounded-lg border border-border hover:border-primary/30 transition-all duration-300 group"
          >
            <h3 className={`font-mono text-${category.color} text-sm mb-4 uppercase tracking-wider`}>
              {`// ${category.title}`}
            </h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill}
                  className="skill-tag"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Languages */}
      <div className="mt-12 card-gradient p-6 rounded-lg border border-border">
        <h3 className="font-mono text-primary text-sm mb-4 uppercase tracking-wider">
          {"// Idiomas"}
        </h3>
        <div className="flex flex-wrap gap-8">
          <div>
            <p className="text-foreground font-medium">Português</p>
            <p className="text-muted-foreground text-sm">Nativo</p>
          </div>
          <div>
            <p className="text-foreground font-medium">Inglês</p>
            <p className="text-muted-foreground text-sm">Intermediário</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
