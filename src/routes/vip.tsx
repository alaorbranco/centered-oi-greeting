import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/vip")({
  head: () => ({
    meta: [
      { title: "VIP Operador | InfectadoZ" },
      { name: "description", content: "Veja o que inclui o VIP Operador do InfectadoZ: 30 dias de apoio à comunidade, com equilíbrio vanilla em primeiro lugar." },
    ],
  }),
  component: VipPage,
});

function VipPage() {
  return (
    <iframe
      src="/vip.html"
      title="Detalhes do VIP Operador InfectadoZ"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100dvh", border: 0 }}
    />
  );
}
