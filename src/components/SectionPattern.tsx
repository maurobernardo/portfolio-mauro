const mask = "url('/patterns/tech-grid.svg')";

/** Mapa-múndi em marca-d'água neutra. Mobile: tamanho fixo (não amplia em secções altas); desktop: cobre a secção. */
/** Agora é desenhado uma só vez, fixo, por PagePattern; as secções já não o pintam. */
export default function SectionPattern() {
  return null;
}

/** Mapa-múndi em marca-d'água fixo atrás de toda a página: uma camada, sem repintar ao fazer scroll. */
export function PagePattern() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-0 bg-foreground opacity-[0.07] [-webkit-mask-size:1100px_auto] [mask-size:1100px_auto] [transform:translateZ(0)] lg:[-webkit-mask-size:cover] lg:[mask-size:cover] dark:opacity-[0.1]"
      style={{
        WebkitMaskImage: mask,
        maskImage: mask,
        WebkitMaskRepeat: 'no-repeat',
        maskRepeat: 'no-repeat',
        WebkitMaskPosition: 'center',
        maskPosition: 'center',
      }}
    />
  );
}
