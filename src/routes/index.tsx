import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InfectadoZ | VIP Operador" },
      { name: "description", content: "Conheça o VIP Operador do InfectadoZ: pacote de apoio de 30 dias com equilíbrio vanilla." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/store.html"
      title="Mercado InfectadoZ DayZ"
      style={{ position: "fixed", inset: 0, width: "100%", height: "100dvh", border: 0 }}
    />
  );
}
