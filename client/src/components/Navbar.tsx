import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import logoInvisivel from "@assets/logo_fundo_invisivel.png";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (menuOpen && !target.closest('.relative')) {
        setMenuOpen(false);
      }
    };

    if (menuOpen) {
      document.addEventListener('click', handleClickOutside);
    }

    return () => {
      document.removeEventListener('click', handleClickOutside);
    };
  }, [menuOpen]);

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('WhatsApp clicked');
    const message = encodeURIComponent('Olá! Gostaria de saber mais sobre o JYZE.AI');
    const whatsappUrl = `https://wa.me/5533997001663?text=${message}`;
    console.log('Opening WhatsApp URL:', whatsappUrl);
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setMenuOpen(false);
  };

  const handleInstagramClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Instagram clicked');
    const instagramUrl = 'https://www.instagram.com/jyze.ai/';
    console.log('Opening Instagram URL:', instagramUrl);
    window.open(instagramUrl, '_blank', 'noopener,noreferrer');
    setMenuOpen(false);
  };

  const handleHomeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Home clicked');
    
    // Se já estiver na página inicial, apenas rola para o topo
    if (location === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      // Se estiver em outra página, navega para a inicial
      window.location.href = '/';
    }
    setMenuOpen(false);
  };

  const handleKnowProductClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('Conhecer Produto clicked');
    window.location.href = '/conhecer-produto';
    setMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? "bg-background/95 backdrop-blur-md shadow-lg border-b border-border" 
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-18">
          {/* Logo JYZE.AI + Logo */}
          <div className="flex items-center gap-4 cursor-pointer" onClick={handleHomeClick}>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-black text-foreground tracking-tight">
              JYZE.AI
            </h2>
            <img 
              src={logoInvisivel} 
              alt="Logo JYZE.AI" 
              className="h-10 md:h-12 lg:h-14 animate-float"
            />
          </div>

          {/* Menu Dropdown */}
          <div className="relative">
            {/* Menu Button */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex items-center justify-center px-4 md:px-6 py-2 md:py-2.5 text-sm md:text-base font-semibold text-white bg-primary hover:bg-primary/90 rounded-full transition-all duration-300 hover:scale-105 hover:shadow-lg"
              aria-label="Menu"
            >
              <span className="hidden sm:inline">Menu</span>
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                viewBox="0 0 24 24" 
                fill="currentColor" 
                className="w-5 h-5 sm:hidden"
              >
                <path fillRule="evenodd" d="M3 6.75A.75.75 0 013.75 6h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 6.75zM3 12a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75A.75.75 0 013 12zm0 5.25a.75.75 0 01.75-.75h16.5a.75.75 0 010 1.5H3.75a.75.75 0 01-.75-.75z" clipRule="evenodd" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {menuOpen && (
              <div className="absolute right-0 mt-2 w-56 bg-background/95 backdrop-blur-md rounded-lg shadow-lg border border-border animate-scale-in z-50">
                <div className="py-2">
                  {/* Home */}
                  <button
                    onClick={handleHomeClick}
                    className="flex items-center w-full px-4 py-3 text-sm text-foreground hover:bg-primary/10 transition-colors duration-200 cursor-pointer"
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24" 
                      fill="currentColor" 
                      className="w-5 h-5 mr-3 text-primary"
                    >
                      <path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" />
                      <path d="M12 5.432l8.159 8.159c.03.03.06.058.091.086v6.198c0 1.035-.84 1.875-1.875 1.875H15a.75.75 0 01-.75-.75v-4.5a.75.75 0 00-.75-.75h-3a.75.75 0 00-.75.75V21a.75.75 0 01-.75.75H5.625a1.875 1.875 0 01-1.875-1.875v-6.198a2.29 2.29 0 00.091-.086L12 5.43z" />
                    </svg>
                    Home
                  </button>

                  {/* Conhecer Produto */}
                  <button
                    onClick={handleKnowProductClick}
                    className="flex items-center w-full px-4 py-3 text-sm text-foreground hover:bg-primary/10 transition-colors duration-200 cursor-pointer"
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24" 
                      fill="currentColor" 
                      className="w-5 h-5 mr-3 text-blue-500"
                    >
                      <path d="M11.25 4.533A9.707 9.707 0 006 3a9.735 9.735 0 00-3.25.555.75.75 0 00-.5.707v14.25a.75.75 0 001 .707A8.237 8.237 0 016 18.75c1.995 0 3.823.707 5.25 1.886V4.533zM12.75 20.636A8.214 8.214 0 0118 18.75c.966 0 1.89.166 2.75.47a.75.75 0 001-.708V4.262a.75.75 0 00-.5-.707A9.735 9.735 0 0018 3a9.707 9.707 0 00-5.25 1.533v16.103z" />
                    </svg>
                    Conhecer Produto
                  </button>

                  {/* Instagram */}
                  <button
                    onClick={handleInstagramClick}
                    className="flex items-center w-full px-4 py-3 text-sm text-foreground hover:bg-primary/10 transition-colors duration-200 cursor-pointer"
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24" 
                      fill="currentColor" 
                      className="w-5 h-5 mr-3 text-pink-500"
                    >
                      <path d="M12.017 0C8.396 0 7.989.013 7.041.048 6.094.082 5.52.204 5.02.43a5.105 5.105 0 00-1.84 1.196A5.105 5.105 0 00.43 5.019c-.226.5-.348 1.074-.382 2.021C.013 7.989 0 8.396 0 12.017s.013 4.028.048 4.976c.034.947.156 1.521.382 2.021a5.105 5.105 0 001.196 1.84 5.105 5.105 0 003.394 1.626c.5.226 1.074.348 2.021.382.947.035 1.354.048 4.975.048s4.028-.013 4.976-.048c.947-.034 1.521-.156 2.021-.382a5.105 5.105 0 001.84-1.196 5.105 5.105 0 001.626-3.394c.226-.5.348-1.074.382-2.021.035-.947.048-1.354.048-4.975s-.013-4.028-.048-4.976c-.034-.947-.156-1.521-.382-2.021a5.105 5.105 0 00-1.196-1.84A5.105 5.105 0 0019.021.43c-.5-.226-1.074-.348-2.021-.382C16.053.013 15.646 0 12.017 0zM12.017 2.162c3.584 0 4.01.014 5.425.048.847.034 1.308.158 1.614.263.405.158.694.346.998.65.304.304.492.593.65.998.105.306.229.767.263 1.614.034 1.415.048 1.841.048 5.425s-.014 4.01-.048 5.425c-.034.847-.158 1.308-.263 1.614-.158.405-.346.694-.65.998-.304.304-.593.492-.998.65-.306.105-.767.229-1.614.263-1.415.034-1.841.048-5.425.048s-4.01-.014-5.425-.048c-.847-.034-1.308-.158-1.614-.263a2.678 2.678 0 01-.998-.65 2.678 2.678 0 01-.65-.998c-.105-.306-.229-.767-.263-1.614-.034-1.415-.048-1.841-.048-5.425s.014-4.01.048-5.425c.034-.847.158-1.308.263-1.614.158-.405.346-.694.65-.998.304-.304.593-.492.998-.65.306-.105.767-.229 1.614-.263 1.415-.034 1.841-.048 5.425-.048z"/>
                      <path d="M12.017 5.838a6.179 6.179 0 100 12.358 6.179 6.179 0 000-12.358zM12.017 16a4 4 0 110-8 4 4 0 010 8z"/>
                      <path d="M19.846 5.595a1.441 1.441 0 11-2.883 0 1.441 1.441 0 012.883 0z"/>
                    </svg>
                    Instagram
                  </button>

                  {/* WhatsApp */}
                  <button
                    onClick={handleWhatsAppClick}
                    className="flex items-center w-full px-4 py-3 text-sm text-foreground hover:bg-primary/10 transition-colors duration-200 cursor-pointer"
                  >
                    <svg 
                      xmlns="http://www.w3.org/2000/svg" 
                      viewBox="0 0 24 24" 
                      fill="currentColor" 
                      className="w-5 h-5 mr-3 text-green-500"
                    >
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    Falar no WhatsApp
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

    </nav>
  );
}

