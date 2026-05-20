import { useState, useRef, useCallback } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, Download, Trash2, Eye, Plus, Minus, Menu } from "lucide-react";
import NewspaperPreview from "@/components/NewspaperPreview";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";

const Editor = () => {
  const { templateId } = useParams<{ templateId: string }>();
  const navigate = useNavigate();
  const previewRef = useRef<HTMLDivElement>(null);
  const template = Number(templateId) || 1;

  const [title, setTitle] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [mainText, setMainText] = useState("");
  const [secondaryText, setSecondaryText] = useState("");
  const [image1, setImage1] = useState<string | null>(null);
  const [image2, setImage2] = useState<string | null>(null);
  const [isPreview, setIsPreview] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [fontSize, setFontSize] = useState(12);

  const today = new Date();
  const dateStr = today.toLocaleDateString("pt-BR", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  const editionNumber = `${today.getFullYear()}${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (v: string | null) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => setter(ev.target?.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleDownloadPDF = useCallback(async () => {
    if (!previewRef.current) return;
    setIsGenerating(true);
    try {
      const html2pdf = (await import("html2pdf.js")).default;
      const opt = {
        margin: 0,
        filename: `ilusion-news-${today.toISOString().split("T")[0]}.pdf`,
        image: { type: "jpeg" as const, quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, allowTaint: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" as const },
      };
      await html2pdf().set(opt).from(previewRef.current).save();
    } catch (err) {
      console.error("Erro ao gerar PDF:", err);
    } finally {
      setIsGenerating(false);
    }
  }, [today]);

  const handleClear = () => {
    setTitle("");
    setSubtitle("");
    setMainText("");
    setSecondaryText("");
    setImage1(null);
    setImage2(null);
    setIsPreview(false);
    setFontSize(12);
  };

  const editorFields = (
    <div className="space-y-4">
      <Field label="Título Principal" value={title} onChange={setTitle} placeholder="Ex: Grande Evento na Cidade" />
      <Field label="Subtítulo (opcional)" value={subtitle} onChange={setSubtitle} placeholder="Ex: Moradores celebram..." />
      <FieldArea label="Texto Principal" value={mainText} onChange={setMainText} placeholder="Escreva o conteúdo principal da matéria..." rows={6} />
      {template === 2 && (
        <FieldArea label="Texto Secundário" value={secondaryText} onChange={setSecondaryText} placeholder="Conteúdo da segunda coluna..." rows={6} />
      )}
      <ImageUpload label="Imagem Principal" preview={image1} onUpload={(e) => handleImageUpload(e, setImage1)} onClear={() => setImage1(null)} />
      {template === 3 && (
        <ImageUpload label="Segunda Imagem" preview={image2} onUpload={(e) => handleImageUpload(e, setImage2)} onClear={() => setImage2(null)} />
      )}

      {/* Font size control */}
      <div>
        <label className="block text-sm font-ui font-medium text-foreground mb-2">Tamanho da Fonte: {fontSize}px</label>
        <div className="flex items-center gap-3">
          <button onClick={() => setFontSize(Math.max(8, fontSize - 1))} className="w-8 h-8 rounded-md border border-input flex items-center justify-center hover:bg-secondary transition-colors">
            <Minus className="w-3.5 h-3.5" />
          </button>
          <Slider
            value={[fontSize]}
            onValueChange={([v]) => setFontSize(v)}
            min={8}
            max={20}
            step={1}
            className="flex-1"
          />
          <button onClick={() => setFontSize(Math.min(20, fontSize + 1))} className="w-8 h-8 rounded-md border border-input flex items-center justify-center hover:bg-secondary transition-colors">
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col">
      {/* Top bar */}
      <header className="border-b border-border px-3 md:px-4 py-3 flex items-center justify-between bg-card gap-2">
        <button onClick={() => navigate("/")} className="flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors font-ui text-sm flex-shrink-0">
          <ArrowLeft className="w-4 h-4" /> <span className="hidden sm:inline">Voltar</span>
        </button>
        <span className="font-display text-base md:text-lg font-bold text-primary hidden sm:block">ILUSION NEWS</span>
        <div className="flex gap-1.5 md:gap-2 flex-shrink-0">
          {/* Mobile editor toggle */}
          <Sheet>
            <SheetTrigger asChild>
              <button className="flex md:hidden items-center gap-1.5 px-3 py-1.5 text-sm rounded-md border border-border text-foreground hover:bg-secondary transition-colors font-ui">
                <Menu className="w-4 h-4" />
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[85vw] sm:max-w-sm overflow-y-auto">
              <SheetHeader>
                <SheetTitle className="font-display text-xl">Modelo {template}</SheetTitle>
              </SheetHeader>
              <div className="mt-4">
                {editorFields}
              </div>
            </SheetContent>
          </Sheet>

          <button
            onClick={() => setIsPreview(!isPreview)}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-md border border-border text-foreground hover:bg-secondary transition-colors font-ui"
          >
            <Eye className="w-4 h-4" /> {isPreview ? "Editar" : "Preview"}
          </button>
          <button
            onClick={handleClear}
            className="flex items-center gap-1.5 px-2 md:px-3 py-1.5 text-sm rounded-md border border-border text-muted-foreground hover:text-destructive hover:border-destructive transition-colors font-ui"
          >
            <Trash2 className="w-4 h-4" /> <span className="hidden sm:inline">Limpar</span>
          </button>
          <button
            onClick={handleDownloadPDF}
            disabled={isGenerating}
            className="flex items-center gap-1.5 px-3 md:px-4 py-1.5 text-sm rounded-md bg-primary text-primary-foreground font-ui font-semibold hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            <Download className="w-4 h-4" /> <span className="hidden sm:inline">{isGenerating ? "Gerando..." : "Baixar PDF"}</span>
          </button>
        </div>
      </header>

      <div className="flex-1 flex">
        {/* Editor Panel - Desktop */}
        {!isPreview && (
          <aside className="hidden md:block w-96 border-r border-border p-6 overflow-y-auto bg-card flex-shrink-0">
            <h2 className="font-display text-xl font-bold text-foreground mb-1">Modelo {template}</h2>
            <p className="text-muted-foreground text-sm font-ui mb-6">Preencha os campos para criar sua edição</p>
            {editorFields}
          </aside>
        )}

        {/* Preview */}
        <main className="flex-1 overflow-auto p-4 md:p-8 flex justify-center bg-background">
          <div ref={previewRef} className="transform origin-top scale-[0.45] sm:scale-[0.55] md:scale-75 lg:scale-90 xl:scale-100" style={{ width: "210mm" }}>
            <NewspaperPreview
              template={template}
              title={title}
              subtitle={subtitle}
              mainText={mainText}
              secondaryText={secondaryText}
              image1={image1}
              image2={image2}
              date={dateStr}
              edition={editionNumber}
              fontSize={fontSize}
            />
          </div>
        </main>
      </div>
    </div>
  );
};

function Field({ label, value, onChange, placeholder }: { label: string; value: string; onChange: (v: string) => void; placeholder: string }) {
  return (
    <div>
      <label className="block text-sm font-ui font-medium text-foreground mb-1.5">{label}</label>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm font-ui placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
      />
    </div>
  );
}

function FieldArea({ label, value, onChange, placeholder, rows }: { label: string; value: string; onChange: (v: string) => void; placeholder: string; rows: number }) {
  return (
    <div>
      <label className="block text-sm font-ui font-medium text-foreground mb-1.5">{label}</label>
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-3 py-2 rounded-md border border-input bg-background text-foreground text-sm font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
      />
    </div>
  );
}

function ImageUpload({ label, preview, onUpload, onClear }: { label: string; preview: string | null; onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void; onClear: () => void }) {
  return (
    <div>
      <label className="block text-sm font-ui font-medium text-foreground mb-1.5">{label}</label>
      {preview ? (
        <div className="relative rounded-md overflow-hidden border border-input">
          <img src={preview} alt="Preview" className="w-full max-h-40 object-contain bg-muted" />
          <button onClick={onClear} className="absolute top-2 right-2 w-7 h-7 rounded-full bg-background/80 flex items-center justify-center hover:bg-destructive hover:text-destructive-foreground transition-colors">
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <label className="flex flex-col items-center justify-center h-32 rounded-md border-2 border-dashed border-input hover:border-primary/50 cursor-pointer transition-colors">
          <span className="text-muted-foreground text-sm font-ui">Clique para enviar imagem</span>
          <input type="file" accept="image/*" onChange={onUpload} className="hidden" />
        </label>
      )}
    </div>
  );
}

export default Editor;
