import { Mail, Github, Linkedin, Phone, MapPin } from "lucide-react";

const Contact = () => {
  return (
    <section id="contato" className="section-container">
      <h2 className="section-title mb-8">
        <span className="section-number">05.</span>
        Contato
        <div className="h-px flex-1 bg-border ml-4" />
      </h2>

      <div className="max-w-2xl mx-auto text-center">
        <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
          Estou sempre aberto a novas oportunidades e conexões. Seja para discutir
          um projeto, uma vaga de trabalho ou apenas trocar ideias sobre tecnologia,
          sinta-se à vontade para entrar em contato!
        </p>


        <div className="flex justify-center gap-6">
          <a
            href="https://github.com/IsraelPedreira"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-secondary text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com/in/israel-pedreira"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-secondary text-muted-foreground hover:text-primary hover:bg-primary/10 transition-all duration-300"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-muted-foreground text-sm">
          <MapPin size={14} />
          Salvador, Bahia - Brasil
        </div>
      </div>
    </section>
  );
};

export default Contact;
