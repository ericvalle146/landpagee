import { MessageSquareX, AlertCircle, UserX } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const problems = [
  {
    icon: MessageSquareX,
    title: "Pedidos Perdidos",
    description: "Mensagens importantes se perdem no meio da confusão do WhatsApp",
  },
  {
    icon: AlertCircle,
    title: "Erros na Cozinha",
    description: "Pedidos mal anotados geram retrabalho e clientes insatisfeitos",
  },
  {
    icon: UserX,
    title: "Clientes sem Resposta",
    description: "Você não consegue acompanhar todos e perde vendas",
  },
];

export default function ProblemsSection() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Chega de bagunça no seu <span className="text-destructive">WhatsApp</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Você conhece bem esses problemas que atrapalham seu dia a dia
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {problems.map((problem, index) => (
            <Card 
              key={index} 
              className="border-destructive/20"
              data-testid={`card-problem-${index}`}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-destructive/10 flex items-center justify-center mb-4">
                  <problem.icon className="w-6 h-6 text-destructive" />
                </div>
                <CardTitle className="text-xl">{problem.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">{problem.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
