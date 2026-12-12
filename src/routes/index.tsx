import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Oi" }] }),
  component: Index,
});

function Index() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-black">
      <h1 className="text-6xl font-bold text-white">oi</h1>
    </div>
  );
}
