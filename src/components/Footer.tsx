import { Github, Linkedin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="max-w-5xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/IsraelPedreira"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github size={18} />
            </a>
            <a
              href="https://linkedin.com/in/israel-pedreira"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin size={18} />
            </a>
          </div>

          <p className="text-muted-foreground text-sm font-mono">
            Desenvolvido por{" "}
            <a
              href="https://github.com/IsraelPedreira"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Israel Pedreira
            </a>
          </p>

          <p className="text-muted-foreground text-xs font-mono">
            © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
