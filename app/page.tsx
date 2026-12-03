import { StudioExperience } from "@/components/StudioExperience";

export default function HomePage() {
  return (
    <>
      <a
        href="#conteudo-principal"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:text-dark focus:px-3 focus:py-2 focus:rounded-[6px] focus:text-sm focus:font-semibold"
      >
        Pular para o conteúdo principal
      </a>

      <StudioExperience />
    </>
  );
}
