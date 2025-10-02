import { Sparkles, Zap, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: Sparkles,
    title: "Organização Total dos Pedidos",
    description: "Todos os pedidos do WhatsApp aparecem organizados na sua tela. Nunca mais perca um pedido.",
  },
  {
    icon: Zap,
    title: "Automação Inteligente",
    description: "O sistema imprime na cozinha, gera relatórios inteligentes e você economiza horas de trabalho manual todo dia.",
  },
  {
    icon: TrendingUp,
    title: "Mais Lucro e Menos Estresse",
    description: "Com JYZE.AI, todos os seus pedidos ficam organizados automaticamente. O sistema imprime da cozinha, gera relatórios e você economiza horas de trabalho.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          <span className="text-primary">JYZE.AI:</span> A Ordem Chegou
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Transforme o caos em organização com inteligência artificial
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index}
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
      </div>
    </section>
  );
}
