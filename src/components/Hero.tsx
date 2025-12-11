import { Github, Linkedin, Mail, ChevronDown } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,hsl(160_84%_45%/0.08),transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,hsl(185_80%_50%/0.05),transparent_50%)]" />
      
      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(hsl(var(--border)/0.3)_1px,transparent_1px),linear-gradient(90deg,hsl(var(--border)/0.3)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <div className="section-container relative z-10 pt-20">
        <div className="max-w-3xl">
          {/* Greeting */}
          <p className="font-mono text-primary mb-4 animate-fade-in-up opacity-0" style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}>
            Olá, meu nome é
          </p>

          {/* Name */}
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 animate-fade-in-up opacity-0" style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}>
            Israel Pedreira
            <span className="terminal-cursor"></span>
          </h1>

          {/* Title */}
          <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold text-muted-foreground mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}>
            Desenvolvedor Backend
          </h2>

          {/* Description */}
          <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mb-8 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}>
            Bacharelando em Ciência da Computação pela{" "}
            <span className="text-primary">UFBA</span>. Especializado em criar
            soluções robustas e escaláveis com{" "}
            <span className="text-terminal-cyan">Node.js</span>,{" "}
            <span className="text-code-purple">Python</span> e{" "}
            <span className="text-code-orange">Go</span>. Apaixonado por{" "}
            cibersegurança e blockchain.
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-6 mb-12 animate-fade-in-up opacity-0" style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}>
            <a
              href="https://github.com/IsraelPedreira"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/israel-pedreira"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
          </div>

          {/* CTA */}
          <div className="flex flex-wrap gap-4 animate-fade-in-up opacity-0" style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}>
            <a
              href="#contato"
              className="px-6 py-3 bg-primary text-primary-foreground rounded-md font-medium
                         hover:bg-primary/90 transition-all duration-300 glow-effect"
            >
              Entre em contato
            </a>
            <a
              href="#projetos"
              className="px-6 py-3 border border-primary text-primary rounded-md font-medium
                         hover:bg-primary/10 transition-all duration-300"
            >
              Ver projetos
            </a>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="text-muted-foreground" size={28} />
      </div>
    </section>
  );
};

export default Hero;
