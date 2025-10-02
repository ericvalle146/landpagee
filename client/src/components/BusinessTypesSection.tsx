import { Pizza, Beef, IceCream, UtensilsCrossed, Coffee, Truck } from "lucide-react";

const businessTypes = [
  { icon: Pizza, label: "Pizzaria" },
  { icon: Beef, label: "Hamburgueria" },
  { icon: IceCream, label: "Açaiteria" },
  { icon: UtensilsCrossed, label: "Restaurante" },
  { icon: Coffee, label: "Lanchonete" },
  { icon: Truck, label: "Delivery em Geral" },
];

export default function BusinessTypesSection() {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Perfeito para o seu <span className="text-primary">tipo de negócio</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Funciona para qualquer estabelecimento de alimentação
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {businessTypes.map((business, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-4 p-6 rounded-lg bg-card hover-elevate active-elevate-2 cursor-pointer transition-all"
              data-testid={`business-type-${index}`}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <business.icon className="w-8 h-8 text-primary" />
              </div>
              <span className="text-sm font-medium text-center">{business.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
