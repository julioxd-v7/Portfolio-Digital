import HeroSurf from "./HeroSurf";

/** Faixa de mar com o Sunny navegando, entre Formação e Contato (antes ficava no fim do topo). */
export default function SeaBand() {
  return (
    <div className="sea-band relative isolate" aria-hidden>
      <HeroSurf />
      <div data-julie-slot="mar" />
    </div>
  );
}
