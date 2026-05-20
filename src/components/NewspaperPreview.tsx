import ilusionLogo from "@/assets/ilusion-logo.jpeg";

interface Props {
  template: number;
  title: string;
  subtitle: string;
  mainText: string;
  secondaryText: string;
  image1: string | null;
  image2: string | null;
  date: string;
  edition: string;
  fontSize?: number;
}

const NewspaperPreview = ({ template, title, subtitle, mainText, secondaryText, image1, image2, date, edition, fontSize = 12 }: Props) => {
  const titleScale = fontSize / 12;

  return (
    <div
      className="newspaper-texture shadow-2xl"
      style={{
        width: "210mm",
        minHeight: "297mm",
        padding: "12mm",
        color: "hsl(0 0% 10%)",
        fontFamily: "'Lora', 'Times New Roman', serif",
        position: "relative",
      }}
    >
      {/* Header */}
      <div style={{ textAlign: "center", marginBottom: "6mm", borderBottom: "3px double hsl(0 0% 30%)", paddingBottom: "4mm" }}>
        <img
          src={ilusionLogo}
          alt="Ilusion Logo"
          style={{ width: "50px", height: "50px", margin: "0 auto 4px", display: "block", objectFit: "contain", borderRadius: "6px" }}
        />
        <h1
          style={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontSize: "36px",
            fontWeight: 900,
            letterSpacing: "3px",
            margin: "0",
            color: "hsl(160 100% 36%)",
          }}
        >
          ILUSION NEWS
        </h1>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "4px", fontSize: "10px", color: "hsl(0 0% 40%)" }}>
          <span>{date}</span>
          <span style={{ fontFamily: "'Playfair Display', serif", fontStyle: "italic" }}>A Voz da Cidade</span>
          <span>Edição Nº {edition}</span>
        </div>
      </div>

      {/* Content by template */}
      {template === 1 && <Template1 title={title} subtitle={subtitle} mainText={mainText} image1={image1} fontSize={fontSize} titleScale={titleScale} />}
      {template === 2 && <Template2 title={title} subtitle={subtitle} mainText={mainText} secondaryText={secondaryText} image1={image1} fontSize={fontSize} titleScale={titleScale} />}
      {template === 3 && <Template3 title={title} subtitle={subtitle} mainText={mainText} image1={image1} image2={image2} fontSize={fontSize} titleScale={titleScale} />}

      {/* Footer */}
      <div style={{ position: "absolute", bottom: "8mm", left: "12mm", right: "12mm", borderTop: "1px solid hsl(0 0% 60%)", paddingTop: "3mm", textAlign: "center", fontSize: "8px", color: "hsl(0 0% 50%)" }}>
        ILUSION NEWS © {new Date().getFullYear()} — Cidade de Ilusion — Todos os direitos reservados
      </div>
    </div>
  );
};

const imgStyle: React.CSSProperties = {
  width: "100%",
  maxHeight: "250px",
  objectFit: "contain",
  display: "block",
  backgroundColor: "hsl(0 0% 95%)",
};

function Template1({ title, subtitle, mainText, image1, fontSize, titleScale }: { title: string; subtitle: string; mainText: string; image1: string | null; fontSize: number; titleScale: number }) {
  return (
    <div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: `${28 * titleScale}px`, fontWeight: 900, lineHeight: 1.15, marginBottom: "4px", textAlign: "center" }}>
        {title || "Manchete Principal"}
      </h2>
      {subtitle && (
        <p style={{ textAlign: "center", fontSize: `${14 * titleScale}px`, fontStyle: "italic", color: "hsl(0 0% 35%)", marginBottom: "6mm" }}>
          {subtitle}
        </p>
      )}
      <div style={{ borderTop: "1px solid hsl(0 0% 70%)", borderBottom: "1px solid hsl(0 0% 70%)", padding: "1mm 0", margin: "3mm 0" }}>
        <div style={{ borderTop: "1px solid hsl(0 0% 70%)", marginTop: "1px" }} />
      </div>
      {image1 && (
        <div style={{ marginBottom: "5mm" }}>
          <img src={image1} alt="Imagem principal" style={imgStyle} />
          <p style={{ fontSize: "9px", fontStyle: "italic", color: "hsl(0 0% 45%)", marginTop: "2px" }}>Foto: Ilusion News</p>
        </div>
      )}
      <p style={{ fontSize: `${fontSize}px`, lineHeight: 1.7, textAlign: "justify", whiteSpace: "pre-wrap" }}>
        {mainText || "Escreva o conteúdo principal da matéria no editor ao lado..."}
      </p>
    </div>
  );
}

function Template2({ title, subtitle, mainText, secondaryText, image1, fontSize, titleScale }: { title: string; subtitle: string; mainText: string; secondaryText: string; image1: string | null; fontSize: number; titleScale: number }) {
  return (
    <div>
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: `${26 * titleScale}px`, fontWeight: 900, lineHeight: 1.15, marginBottom: "4px", textAlign: "center" }}>
        {title || "Manchete Principal"}
      </h2>
      {subtitle && (
        <p style={{ textAlign: "center", fontSize: `${13 * titleScale}px`, fontStyle: "italic", color: "hsl(0 0% 35%)", marginBottom: "4mm" }}>
          {subtitle}
        </p>
      )}
      <div style={{ borderTop: "2px solid hsl(0 0% 20%)", margin: "3mm 0 5mm" }} />
      {image1 && (
        <div style={{ marginBottom: "5mm" }}>
          <img src={image1} alt="Imagem" style={imgStyle} />
          <p style={{ fontSize: "9px", fontStyle: "italic", color: "hsl(0 0% 45%)", marginTop: "2px" }}>Foto: Ilusion News</p>
        </div>
      )}
      <div style={{ display: "flex", gap: "6mm" }}>
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: `${fontSize - 1}px`, lineHeight: 1.7, textAlign: "justify", whiteSpace: "pre-wrap" }}>
            {mainText || "Texto da coluna esquerda..."}
          </p>
        </div>
        <div style={{ width: "1px", background: "hsl(0 0% 60%)" }} />
        <div style={{ flex: 1 }}>
          <p style={{ fontSize: `${fontSize - 1}px`, lineHeight: 1.7, textAlign: "justify", whiteSpace: "pre-wrap" }}>
            {secondaryText || "Texto da coluna direita..."}
          </p>
        </div>
      </div>
    </div>
  );
}

function Template3({ title, subtitle, mainText, image1, image2, fontSize, titleScale }: { title: string; subtitle: string; mainText: string; image1: string | null; image2: string | null; fontSize: number; titleScale: number }) {
  return (
    <div>
      {(image1 || image2) && (
        <div style={{ display: "flex", gap: "4mm", marginBottom: "5mm" }}>
          {image1 && <img src={image1} alt="Imagem 1" style={{ ...imgStyle, flex: 1, maxHeight: "180px" }} />}
          {image2 && <img src={image2} alt="Imagem 2" style={{ ...imgStyle, flex: 1, maxHeight: "180px" }} />}
        </div>
      )}
      <div style={{ borderTop: "3px solid hsl(160 100% 36%)", marginBottom: "4mm" }} />
      <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: `${30 * titleScale}px`, fontWeight: 900, lineHeight: 1.15, marginBottom: "4px", textAlign: "center" }}>
        {title || "Manchete Central"}
      </h2>
      {subtitle && (
        <p style={{ textAlign: "center", fontSize: `${14 * titleScale}px`, fontStyle: "italic", color: "hsl(0 0% 35%)", marginBottom: "5mm" }}>
          {subtitle}
        </p>
      )}
      <div style={{ borderTop: "1px solid hsl(0 0% 70%)", margin: "3mm 0 5mm" }} />
      <p style={{ fontSize: `${fontSize}px`, lineHeight: 1.7, textAlign: "justify", whiteSpace: "pre-wrap" }}>
        {mainText || "Escreva o conteúdo principal da matéria no editor ao lado..."}
      </p>
    </div>
  );
}

export default NewspaperPreview;
