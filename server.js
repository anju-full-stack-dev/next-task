import express from "express";
import next from "next";

const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    const server = express();

    // Example custom route
    server.get("/", (req, res) => {
      res.send("Hello from Express server!");
    });

    // ✅ Catch-all route for Next.js pages & API
    server.all("/", (req, res) => {
      return handle(req, res);
    });

    // Start server
    server.listen(3000, () => {
      console.log("🚀 Server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("Error starting server:", err);
  });
