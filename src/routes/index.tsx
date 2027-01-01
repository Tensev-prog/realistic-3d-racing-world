import { createFileRoute } from "@tanstack/react-router";

// The game is a self-contained WebGL engine served from public/game; this
// route only frames it full-screen. No og:image here: hosting injects one.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "HORIZON VI — Apex Japan" },
      {
        name: "description",
        content:
          "Open-world racing through Japan with real scanned trees, rocks, buildings and skies.",
      },
      { property: "og:title", content: "HORIZON VI — Apex Japan" },
      {
        property: "og:description",
        content:
          "Open-world racing through Japan with real scanned trees, rocks, buildings and skies.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      src="/game/index.html"
      title="HORIZON VI — Apex Japan"
      allow="fullscreen; gamepad; autoplay"
      onLoad={(e) => e.currentTarget.contentWindow?.focus()}
      style={{ position: "fixed", inset: 0, width: "100%", height: "100%", border: 0 }}
    />
  );
}
