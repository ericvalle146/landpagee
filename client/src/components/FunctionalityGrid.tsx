import { ClipboardList, Printer, Bot, BarChart3, Users, Menu } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const functionalities = [
  {
    icon: ClipboardList,
    title: "Gestão Automática de Pedidos",
    description: "Todos os pedidos do WhatsApp aparecem organizados na sua tela. Nunca mais perca um pedido.",
  },
  {
    icon: Printer,
    title: "Impressão Inteligente",
    description: "Imprima automaticamente na cozinha sem duplicatas. Configure do seu jeito.",
  },
  {
    icon: Bot,
    title: "Assistente IA para Relatórios",
    description: "Pergunte qualquer coisa: faturamento, produtos mais vendidos, clientes novos. O assistente responde na hora.",
  },
  {
    icon: BarChart3,
    title: "Análise Visual com Gráficos",
    description: "Acompanhe suas vendas, produtos e períodos em gráficos simples e atualizados em tempo real.",
  },
  {
    icon: Users,
    title: "Histórico de Clientes",
    description: "Dados salvos automaticamente: nome, telefone, endereço e histórico completo de pedidos.",
  },
  {
    icon: Menu,
    title: "Cardápio Digital Integrado",
    description: "Cadastro fácil e importe de sites ou PDFs. Organize tudo em categorias.",
  },
];

export default function FunctionalityGrid() {
  return (
    <section className="py-20 bg-card">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Tudo que você precisa para <span className="text-primary">decolar</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Funcionalidades poderosas, mas simples de usar
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {functionalities.map((func, index) => (
            <Card 
              key={index}
              data-testid={`card-functionality-${index}`}
            >
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                  <func.icon className="w-6 h-6 text-primary" />
                </div>
                <CardTitle className="text-lg">{func.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-sm">{func.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
