import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "InfectadoZ | Apoie o InfectadoZ" },
      { name: "description", content: "Apoie o servidor InfectadoZ. Experiência DayZ vanilla e equilíbrio em primeiro lugar." },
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
