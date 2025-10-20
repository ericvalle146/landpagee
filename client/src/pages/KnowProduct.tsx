import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

// Importando as imagens da pasta imagens
import inicio from "../../../imagens/inicio_1.png";
import dashboardPedidos from "../../../imagens/dashboard_numero_de_pedidos_2.png";
import dashboardMensagens from "../../../imagens/dashboard_numero_de_mensgens_3.png";
import dashboardVendas from "../../../imagens/dashboard_analise_de_vendas_4.png";
import gestaoPedidos from "../../../imagens/gestão_de_pedidos_5.png";
import integracaoWhatsapp from "../../../imagens/integração_com_whatzap_6.png";
import chatAnalise from "../../../imagens/chat_analise_7.png";
import configuracaoAgente from "../../../imagens/configuração_do_agente_8.png";
import cadastroProdutos from "../../../imagens/cadastro_de_produtos_9.png";
import extracaoCardapio from "../../../imagens/extração_indexação_cardapio_10.png";
import listaCardapios from "../../../imagens/lista_de_cardapios_11.png";

const productImages = [
  {
    id: 1,
    src: inicio,
    title: "HOME",
    description: ""
  },
  {
    id: 2,
    src: dashboardPedidos,
    title: "Dashboard de Pedidos",
    description: "Acompanhe o número total de pedidos recebidos. Visualize estatísticas detalhadas e tendências de crescimento."
  },
  {
    id: 3,
    src: dashboardMensagens,
    title: "Análise de Mensagens",
    description: "Monitore quantas mensagens você recebe por dia, semana ou mês. Entenda melhor o volume de atendimento do seu negócio."
  },
  {
    id: 4,
    src: dashboardVendas,
    title: "Dashboard de Vendas",
    description: "Gráficos detalhados e relatórios que mostram o desempenho do seu negócio. Tome decisões baseadas em dados reais."
  },
  {
    id: 5,
    src: gestaoPedidos,
    title: "Gestão Completa de Pedidos",
    description: "Organize e acompanhe todos os pedidos, com funcionalidades de impressão automática. Quando a AI acaba de atender um cliente, ela imprime automaticamento o pedido."
  },
  {
    id: 6,
    src: integracaoWhatsapp,
    title: "Integração com WhatsApp",
    description: "Integração automatica da ia em seu whatsapp, via QRcode."
  },
  {
    id: 7,
    src: chatAnalise,
    title: "Chat de Análise Inteligente",
    description: "Chat que reconhece seu negócio. Pergunte 'quanto vendi hoje?' ou 'qual produto mais vendeu?' e tenha respostas na hora."
  },
  {
    id: 8,
    src: configuracaoAgente,
    title: "Configuração da IA",
    description: "Configure sua inteligência artificial em poucos cliques. Personalize o atendimento de acordo com seu negócio."
  },
  {
    id: 9,
    src: cadastroProdutos,
    title: "Cadastro de Produtos",
    description: "Adicione seus produtos com nome, preço, categoria e descrição, que a AI ja reconheçe para atender seus clientes."
  },
  {
    id: 10,
    src: extracaoCardapio,
    title: "Extração de Cardápios",
    description: "A IA le seus cardápios, e extrai todos os produtos automaticamente e ainda faz o atendimento de acordo os produtos extraidos."
  },
  {
    id: 11,
    src: listaCardapios,
    title: "Lista de Cardápios",
    description: "Gerenciamento do seus cardapios, após a extração, o cardapio fica disponivel nessa pagina, como de costume, a AI ja tem o conhecimento desses cardapios e faz o atendimento conforme eles."
  }
];

export default function KnowProduct() {
  const handleWhatsAppClick = () => {
    const message = encodeURIComponent('Olá! Quero conhecer mais sobre o JYZE.AI e ver uma demonstração');
    const whatsappUrl = `https://wa.me/5533997001663?text=${message}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-br from-background to-muted/30">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black mb-6 text-foreground">
            Conheça o <span className="text-primary">JYZE.AI</span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto">
            Veja como nosso sistema funciona na prática e descubra por que somos o melhor.
          </p>
          <button
            onClick={handleWhatsAppClick}
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-primary rounded-full hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-xl animate-pulse-slow"
          >
            Solicitar Demonstração
          </button>
        </div>
      </section>

      {/* Product Images Section */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          {productImages.map((image, index) => (
            <div key={image.id} className="mb-20">
              {/* Título */}
              <div className="text-center mb-8">
                <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
                  {image.title}
                </h2>
                <div className="w-24 h-1 bg-primary mx-auto rounded-full"></div>
              </div>

              {/* Imagem */}
              <div className="relative mb-8 group bg-white p-8 rounded-2xl shadow-2xl border border-white">
                <div className="absolute inset-0 bg-white rounded-2xl"></div>
                <img
                  src={image.src}
                  alt={image.title}
                  className="crisp-image relative w-full h-auto rounded-xl transition-all duration-300"
                  style={{
                    maxWidth: '100%',
                    height: 'auto',
                    backgroundColor: '#ffffff',
                    padding: '4px'
                  }}
                />
              </div>

              {/* Descrição */}
              <div className="text-center mb-12">
                <p className="text-lg md:text-xl text-muted-foreground max-w-4xl mx-auto leading-relaxed">
                  {image.description}
                </p>
              </div>

              {/* Divisor criativo - não mostrar no último item */}
              {index < productImages.length - 1 && (
                <div className="flex items-center justify-center my-16">
                  <div className="flex items-center space-x-4">
                    <div className="w-16 h-px bg-gradient-to-r from-transparent to-primary"></div>
                    <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
                    <div className="w-24 h-px bg-gradient-to-r from-primary via-blue-500 to-primary"></div>
                    <div className="w-3 h-3 bg-blue-500 rounded-full animate-pulse delay-300"></div>
                    <div className="w-16 h-px bg-gradient-to-r from-primary to-transparent"></div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            Pronto para Automatizar seu Delivery?
          </h2>
          <p className="text-xl text-muted-foreground mb-8">
            Não perca mais tempo com processos manuais. Deixe a tecnologia trabalhar para você!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={handleWhatsAppClick}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-white bg-primary rounded-full hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-xl"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="w-6 h-6 mr-3"
              >
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
              </svg>
              Falar no WhatsApp
            </button>
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-primary bg-transparent border-2 border-primary rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:scale-105"
            >
              Ver Mais Funcionalidades
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
