import Reveal from "./Reveal";

type Props = {
  index: string;
  title: string;
  intro?: string;
  accent?: "blue" | "white" | "ocean";
  jp?: string;
};

/** Título de seção: número discreto + traço na cor de destaque + título. */
export default function SectionHeading({ index, title, intro, accent = "blue", jp }: Props) {
  return (
    <Reveal className="mb-12 grid gap-6 sm:mb-16 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <div className="mb-5 flex items-center gap-3 text-sm font-medium text-mute">
          <span className={`h-[2px] w-10 ${accent === "blue" ? "bg-blue" : accent === "ocean" ? "bg-[#1675D1]" : "bg-paper"}`} aria-hidden />
          <span>{index}</span>
          {jp && (
            <span className="font-jp text-[13px] text-cyan/70" aria-hidden>
              {jp}
            </span>
          )}
        </div>
        <h2 className="text-[clamp(34px,5vw,56px)] font-semibold leading-[1.02]">{title}</h2>
      </div>
      {intro && <p className="max-w-[46ch] text-[17px] leading-relaxed text-mute lg:col-span-5 lg:justify-self-end">{intro}</p>}
    </Reveal>
  );
}
