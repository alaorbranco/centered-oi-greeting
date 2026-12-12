import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InfectadoZ | Mercado do sobrevivente" },
      { name: "description", content: "Vantagens VIP, bases e veículos para o servidor InfectadoZ DayZ." },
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
