import { useNavigate } from "react-router-dom";
import ilusionLogo from "@/assets/ilusion-logo.jpeg";
import { Newspaper, Columns2, Images } from "lucide-react";

const templates = [
  {
    id: 1,
    title: "Capa com Manchete",
    description: "Capa única com imagem grande e manchete principal em destaque",
    icon: Newspaper,
  },
  {
    id: 2,
    title: "Estilo Colunas",
    description: "Layout clássico de jornal com texto em múltiplas colunas",
    icon: Columns2,
  },
  {
    id: 3,
    title: "Duas Imagens",
    description: "Duas imagens no topo com manchete central em destaque",
    icon: Images,
  },
];

const Index = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-16">
      {/* Header */}
      <div className="flex flex-col items-center mb-16 animate-fade-in">
        <img
          src={ilusionLogo}
          alt="Ilusion Logo"
          className="w-24 h-24 rounded-xl mb-6 object-contain"
        />
        <h1 className="font-display text-5xl font-black tracking-tight text-primary mb-2">
          ILUSION NEWS
        </h1>
        <p className="text-muted-foreground font-ui text-lg">
          Gerador de Jornal em PDF
        </p>
      </div>

      {/* Template Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl w-full">
        {templates.map((template, i) => (
          <div
            key={template.id}
            className="group flex flex-col bg-card border border-border rounded-lg p-6 hover:border-primary/50 transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${i * 100 + 200}ms` }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-md bg-primary/10 flex items-center justify-center">
                <template.icon className="w-5 h-5 text-primary" />
              </div>
              <h2 className="font-display text-xl font-bold text-foreground">
                Modelo {template.id}
              </h2>
            </div>
            <h3 className="font-ui font-semibold text-foreground mb-2">
              {template.title}
            </h3>
            <p className="text-muted-foreground text-sm font-ui mb-6 flex-1">
              {template.description}
            </p>
            <button
              onClick={() => navigate(`/editor/${template.id}`)}
              className="w-full py-2.5 rounded-md bg-primary text-primary-foreground font-ui font-semibold text-sm hover:opacity-90 transition-opacity"
            >
              Usar Modelo
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Index;
