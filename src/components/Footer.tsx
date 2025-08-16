const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between">
          <div className="text-muted-foreground mb-4 md:mb-0">
            © 2025 Portfolio. Todos os direitos reservados.
            <br />
            <span className="text-sm">Email: contatoigorallencsta@gmail.com</span>
          </div>
          
          <div className="flex space-x-6">
            <a 
              href="https://www.instagram.com/igorallencstaa/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-smooth"
              aria-label="Instagram"
            >
              Instagram
            </a>
            <a 
              href="https://www.behance.net/igoraloliveir" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-smooth"
              aria-label="Behance"
            >
              Behance
            </a>
            <a 
              href="https://www.linkedin.com/in/igor-allen-8872a5267/" 
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-smooth"
              aria-label="LinkedIn"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;