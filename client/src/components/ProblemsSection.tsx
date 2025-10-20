import { MessageSquareX, AlertCircle, UserX, TrendingDown } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const problems = [
  {
    icon: MessageSquareX,
    title: "Pedidos Perdidos",
    description: "Mensagens importantes se perdem no meio da confusão do WhatsApp",
  },
  {
    icon: AlertCircle,
    title: "Confusão Total",
    description: "Pedidos duplicados, informações erradas e clientes insatisfeitos",
  },
  {
    icon: UserX,
    title: "Tempo Desperdiçado",
    description: "Horas organizando pedidos manualmente quando deveria estar vendendo",
  },
  {
    icon: TrendingDown,
    title: "Dinheiro Perdido",
    description: "Clientes desistem quando o atendimento demora ou fica desorganizado",
  },
];

export default function ProblemsSection() {
  const handleKnowMoreClick = () => {
    window.location.href = '/conhecer-produto';
  };

  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Chega de bagunça no seu <span className="text-destructive">WhatsApp</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Sabemos como é difícil gerenciar pedidos pelo WhatsApp. A bagunça acaba com seu tempo, sua paciência e principalmente com seu faturamento.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {problems.map((problem, index) => (
            <Card 
              key={index} 
              className="border-destructive/20 text-center"
              data-testid={`card-problem-${index}`}
            >
              <CardHeader>
                <div className="w-16 h-16 rounded-full bg-destructive/10 flex items-center justify-center mx-auto mb-4">
                  <problem.icon className="w-8 h-8 text-destructive" />
                </div>
                <CardTitle className="text-xl">{problem.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{problem.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={handleKnowMoreClick}
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-primary rounded-full hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Veja Como Resolver Isso
          </button>
        </div>
      </div>
    </section>
  );
}
