// Fotos do Unsplash (licença Unsplash: uso comercial gratuito, sem atribuição obrigatória).
// Para produção, o ideal é descarregá-las para /public/fotos e trocar `src` aqui.
export type Photo = { id: string; alt: { pt: string; en: string } };

export const photos = {
  hero: { id: "1757389328589-2b931278fe33", alt: { pt: "Corgi sentado, feliz, em fundo branco", en: "Happy corgi sitting on a white background" } },
  golden: { id: "1730677769210-7b5a39d0635e", alt: { pt: "Cão boieiro de Berna feliz na relva", en: "Happy Bernese mountain dog on the grass" } },
  vaccine: { id: "1770836037275-38b44e4b101f", alt: { pt: "Veterinária a dar uma vacina a um cão pequeno", en: "Vet giving a small dog a vaccine" } },
  exam: { id: "1770836037793-95bdbf190f71", alt: { pt: "Veterinário a observar um teckel", en: "Vet examining a dachshund" } },
  groom: { id: "1629740067905-bd3f515aa739", alt: { pt: "Cão pequeno de pêlo comprido em fundo verde", en: "Small long-haired dog on a green background" } },
  cat: { id: "1597838816882-4435b1977fbe", alt: { pt: "Gato tigrado a olhar para cima", en: "Tabby cat looking up" } },
} satisfies Record<string, Photo>;

export function src(p: Photo, w: number) {
  return `https://images.unsplash.com/photo-${p.id}?w=${w}&q=75&auto=format&fit=crop`;
}

export function srcSet(p: Photo) {
  return [480, 800, 1200, 1800].map((w) => `${src(p, w)} ${w}w`).join(", ");
}
