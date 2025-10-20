import { Pizza, Beef, IceCream, UtensilsCrossed, Coffee, Truck, Cake, Croissant, Fish, Grape } from "lucide-react";

const businessTypes = [
  { icon: Pizza, label: "Pizzaria" },
  { icon: Beef, label: "Hamburgueria" },
  { icon: IceCream, label: "Açaiteria" },
  { icon: UtensilsCrossed, label: "Restaurante" },
  { icon: Coffee, label: "Lanchonete" },
  { icon: Truck, label: "Food Truck" },
  { icon: Cake, label: "Confeitaria" },
  { icon: Croissant, label: "Padaria" },
  { icon: Fish, label: "Peixaria" },
  { icon: Grape, label: "Bar e Petiscaria" },
];

const moreBusinessTypes = [
  "Sorveteria", "Churrascaria", "Pastelaria", "Cafeteria", "Esfiharia", 
  "Cervejaria Artesanal", "Doceria", "Salgaderia", "Rotisseria", "Dark Kitchen"
];

export default function BusinessTypesSection() {
  const handleKnowMoreClick = () => {
    window.location.href = '/conhecer-produto';
  };

  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Perfeito para o seu <span className="text-primary">tipo de negócio</span>
        </h2>
        <p className="text-center text-muted-foreground mb-12 text-lg">
          Se você tem um negócio no ramo alimentício, este sistema foi feito pensando em você
        </p>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-8">
          {businessTypes.map((business, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-4 p-6 rounded-lg bg-card hover:shadow-lg transition-all duration-300 hover:scale-105 cursor-pointer"
              data-testid={`business-type-${index}`}
            >
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <business.icon className="w-8 h-8 text-primary" />
              </div>
              <span className="text-sm font-medium text-center">{business.label}</span>
            </div>
          ))}
        </div>

        <div className="text-center mb-8">
          <p className="text-muted-foreground mb-4">E também funciona perfeitamente para:</p>
          <div className="flex flex-wrap justify-center gap-3">
            {moreBusinessTypes.map((type, index) => (
              <span
                key={index}
                className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        <div className="text-center">
          <p className="text-lg text-muted-foreground mb-6">
            Não importa o tamanho do seu negócio. Seja você um empreendedor iniciante ou já consolidado, 
            o sistema se adapta perfeitamente às suas necessidades.
          </p>
          <button
            onClick={handleKnowMoreClick}
            className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-primary rounded-full hover:bg-primary/90 transition-all duration-300 hover:scale-105 hover:shadow-lg"
          >
            Ver Como Funciona no Meu Negócio
          </button>
        </div>
      </div>
    </section>
  );
}
