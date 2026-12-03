import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    number: "01",
    title: "Escolha os serviços",
    description: "Combine lavagem, higienização ou correção de pintura conforme a necessidade do carro.",
  },
  {
    number: "02",
    title: "Defina dia e período",
    description: "Selecione um dia disponível nos próximos 14 dias e informe o modelo do veículo.",
  },
  {
    number: "03",
    title: "Confirme no WhatsApp",
    description: "A mensagem já vai pronta e nossa equipe confirma o horário exato do box.",
  },
] as const;

export function ProcessSection() {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-heading"
      className="dark-grain bg-dark text-on-dark py-16 md:py-20 border-b border-border-dark"
    >
      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-8">
        <Reveal>
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-10">
            <p className="font-mono text-xs uppercase tracking-[0.12em] text-on-dark-muted">
              Como funciona
            </p>
            <h2 id="como-funciona-heading" className="sr-only">
              Como funciona o agendamento
            </h2>
            <p className="text-xs text-on-dark-muted">
              Sem cadastro, sem pagamento antecipado.
            </p>
          </div>

          <ol className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-border-dark border-y border-border-dark">
            {STEPS.map((step, idx) => (
              <li
                key={step.number}
                className={`py-6 md:py-7 ${
                  idx === 0
                    ? "md:pr-8"
                    : idx === 1
                      ? "md:px-8"
                      : "md:pl-8"
                }`}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs font-semibold tabular-nums text-accent">
                    {step.number}
                  </span>
                  <h3 className="font-display font-semibold text-lg tracking-[-0.02em] text-on-dark">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm text-on-dark-muted leading-relaxed pl-7">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
