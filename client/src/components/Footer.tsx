import logoImage from "@assets/logo_1759403461060.png";
import { MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-border py-12 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <img 
              src={logoImage} 
              alt="JYZE.AI Symbol" 
              className="h-10"
              data-testid="img-footer-logo"
            />
            <div className="text-sm text-muted-foreground">
              por <span className="font-semibold text-foreground">Eric Rodrigues</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <MessageCircle className="w-4 h-4" />
            <span>WhatsApp</span>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t border-border text-center text-sm text-muted-foreground">
          © 2025 JYZE.AI. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}
