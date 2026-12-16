import express from "express";
import crypto from "node:crypto";

const app = express();
app.use(express.json({ limit: "32kb" }));

const PORT = Number(process.env.PORT || 3000);
const ADMIN_TOKEN = process.env.SOVA_ADMIN_TOKEN || "";

let device = {
  id: "sova-device-01",
  status: "unavailable",
  runtime: "redroid",
  androidVersion: null,
  screenStream: null,
  message: "Chưa kết nối máy chủ Android."
};

app.get("/health", (_req, res) => {
  res.json({ ok: true, service: "Sova Cloud Phone API", version: "0.3.0" });
});

app.get("/api/device", (_req, res) => {
  res.json(device);
});

// This endpoint is intentionally protected. Set SOVA_ADMIN_TOKEN before exposing it.
app.post("/api/device/status", (req, res) => {
  if (!ADMIN_TOKEN) {
    return res.status(503).json({
      error: "Backend chưa được cấu hình SOVA_ADMIN_TOKEN."
    });
  }
  const supplied = req.get("x-sova-token") || "";
  const a = Buffer.from(supplied);
  const b = Buffer.from(ADMIN_TOKEN);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return res.status(401).json({ error: "Không được phép." });
  }

  const { status, androidVersion, message } = req.body || {};
  const allowed = ["unavailable", "starting", "running", "stopped", "error"];
  if (!allowed.includes(status)) {
    return res.status(400).json({ error: "Trạng thái không hợp lệ." });
  }

  device = {
    ...device,
    status,
    androidVersion: typeof androidVersion === "string" ? androidVersion.slice(0, 32) : device.androidVersion,
    message: typeof message === "string" ? message.slice(0, 240) : device.message
  };
  res.json({ ok: true, device });
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Sova API listening on port ${PORT}`);
});
