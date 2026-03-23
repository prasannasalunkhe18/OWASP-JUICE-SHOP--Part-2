const http = require("http");
const express = require("express");
const path = require("path");

const app = express();
const preferredPort = Number(process.env.PORT) || 3000;
const portLocked = Boolean(process.env.PORT);
const MAX_PORT_TRIES = 40;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

function validateLoginBody(body) {
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const password = typeof body.password === "string" ? body.password : "";

  if (!email || !password) {
    return { ok: false, message: "Email and password are required." };
  }
  if (!email.includes("@")) {
    return { ok: false, message: "Email must contain '@'." };
  }
  if (password.length < 8) {
    return { ok: false, message: "Password must be at least 8 characters." };
  }
  return { ok: true, message: "Validation passed (demo only — not real authentication)." };
}

app.post("/api/login", (req, res) => {
  const result = validateLoginBody(req.body);
  if (!result.ok) {
    return res.status(400).json({ success: false, message: result.message });
  }
  res.json({ success: true, message: result.message });
});

function listenWithFallback(port, attempt) {
  if (attempt >= MAX_PORT_TRIES) {
    console.error(
      "Could not find a free port. Close other apps using these ports or set PORT, e.g. $env:PORT=4000; npm start"
    );
    process.exit(1);
  }

  const server = http.createServer(app);

  server.on("error", (err) => {
    if (err.code !== "EADDRINUSE") {
      console.error(err);
      process.exit(1);
    }
    if (portLocked) {
      console.error(
        `Port ${port} is already in use.\n` +
          "  Stop the other process, or use a different port, e.g. $env:PORT=3001; npm start"
      );
      process.exit(1);
    }
    console.warn(`Port ${port} is in use, trying ${port + 1}...`);
    listenWithFallback(port + 1, attempt + 1);
  });

  server.listen(port, () => {
    const addr = server.address();
    const actual = typeof addr === "object" && addr ? addr.port : port;
    console.log(`Server at http://localhost:${actual}`);
  });
}

listenWithFallback(preferredPort, 0);
