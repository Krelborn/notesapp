import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/api/hello")({
  server: {
    handlers: {
      GET: async () => {
        return new Response("Yolo this is working!", {
          headers: {
            "Content-Type": "text/plain",
          },
        });
      },
    },
  },
});
