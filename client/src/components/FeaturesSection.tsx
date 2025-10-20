import { Bot, Printer, BarChart3, FileText, Settings, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Bot,
    title: "IA Treinada em Segundos",
    description: "Basta um clique em 'adicionar produto' e a IA já reconhece seu produto para atender seus clientes. Alem de poder Configurar nome, frete, tempo de entrega e muito mais.",
  },
  {
    icon: FileText,
    title: "Extração de Cardápios",
    description: "Você pode importar seus cardapios, nosso agente extrai todos os produtos presente nele. Alem disso, quando seu cliente pedir o cardapio ela vai enviar.",
  },
  {
    icon: Printer,
    title: "Impressão Automática Inteligente",
    description: "Plugin para impressoras térmicas com impressão automática. Após a IA confirmar o pedido, ele já imprime o pedido.",
  },
  {
    icon: TrendingUp,
    title: "40% Menos Custo Operacional",
    description: "Reduza drasticamente os custos operacionais. A IA trabalha 24h por dia sem parar, podendo atender 1 pessoa ou 100 pessoas em paralelo. Sem folgas ou atestados.",
  },
  {
    icon: BarChart3,
    title: "Análise de Dados Inteligente",
    description: "Presente em nossa plataforma temos um chat que reconhece seu negócio. Faça perguntas, ex: 'quanto vendi hoje?' ou 'qual produto mais vendeu nesse mês?' e tenha respostas na hora.",
  },
  {
    icon: Settings,
    title: "3 Tipos de Dashboard",
    description: "Dashboards completos para acompanhar numeros de vendas, clientes e produtos. Gráficos visuais e relatórios para você tomar decisões mais assertivas.",
  },
];

export default function FeaturesSection() {
  const handleKnowMoreClick = () => {
    window.location.href = '/conhecer-produto';
  };

  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-primary">JYZE.AI:</span> A Solução Completa
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Nosso sistema transforma a bagunça de pedidos em um processo organizado, automático e lucrativo
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="hover:shadow-lg transition-all duration-300 hover:scale-105"
              data-testid={`card-feature-${index}`}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={handleKnowMoreClick}
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-primary rounded-full hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Ver Sistema Funcionando
          </button>
        </div>
      </div>
    </section>
  );
}
