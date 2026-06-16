import "dotenv/config";
import express from "express";
import { createServer } from "http";
import net from "net";
import { createExpressMiddleware } from "@trpc/server/adapters/express";
import { registerOAuthRoutes } from "./oauth";
import multer from "multer";
import { registerStorageProxy } from "./storageProxy";
import { appRouter } from "../routers";
import { createContext } from "./context";
import { serveStatic, setupVite } from "./vite";

function isPortAvailable(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const server = net.createServer();
    server.listen(port, () => {
      server.close(() => resolve(true));
    });
    server.on("error", () => resolve(false));
  });
}

async function findAvailablePort(startPort: number = 3000): Promise<number> {
  for (let port = startPort; port < startPort + 20; port++) {
    if (await isPortAvailable(port)) {
      return port;
    }
  }
  throw new Error(`No available port found starting from ${startPort}`);
}

async function startServer() {
  const app = express();
  const server = createServer(app);

  // Configure body parser with larger size limit for file uploads
  app.use(express.json({ limit: "50mb" }));
  app.use(express.urlencoded({ limit: "50mb", extended: true }));

  registerStorageProxy(app);
  registerOAuthRoutes(app);

  // 加急修改缴费截图上传接口
  const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 10 * 1024 * 1024 } });
  app.post("/api/upload-payment", upload.single("file"), async (req: express.Request, res: express.Response) => {
    try {
      if (!req.file) { res.status(400).json({ error: "请上传文件" }); return; }
      const { storagePut } = await import("../storage");
      const ext = (req.file.originalname.split(".").pop() ?? "jpg").toLowerCase();
      const key = `payment-screenshots/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
      const { url } = await storagePut(key, req.file.buffer, req.file.mimetype);
      res.json({ success: true, url, key });
    } catch (err) {
      console.error("[upload-payment] error:", err);
      res.status(500).json({ error: "上传失败，请重试" });
    }
  });

  // ─── Lark 自动同步定时回调端点 ────────────────────────────────────────────────
  // 由 Manus Heartbeat 平台定期 POST 触发，无需管理员手动操作
  app.post("/api/scheduled/lark-sync", async (req: express.Request, res: express.Response) => {
    const startedAt = new Date().toISOString();
    try {
      // 验证调用来源（Heartbeat 平台认证）
      const { sdk } = await import("./sdk");
      const user = await sdk.authenticateRequest(req);
      if (!user.isCron) {
        res.status(403).json({ error: "cron-only" });
        return;
      }
    } catch (authErr) {
      // 开发环境允许无认证调用
      if (process.env.NODE_ENV !== "development") {
        res.status(403).json({ error: "Unauthorized" });
        return;
      }
    }
    try {
      const { syncAllFromLark } = await import("../larkSync");
      const result = await syncAllFromLark();
      const uniCount = result.universities.reduce((s, i) => s + i.imported, 0);
      const schCount = result.schedules.reduce((s, i) => s + i.imported, 0);
      const summary = `院校 ${uniCount} 条，日程 ${schCount} 条`;
      console.log(`[Lark AutoSync] ${startedAt} 完成：${summary}`);
      // 记录本次同步时间与结果到数据库
      try {
        const { upsertLarkSyncConfig } = await import("../db");
        await upsertLarkSyncConfig({
          lastAutoSyncedAt: new Date(),
          lastSyncResult: summary,
        });
      } catch (dbErr) {
        console.warn("[Lark AutoSync] 写入同步记录失败:", dbErr);
      }
      res.json({ ok: true, summary, result, syncedAt: startedAt });
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      console.error("[Lark AutoSync] 失败:", message);
      res.status(500).json({ error: message, syncedAt: startedAt, context: { url: req.url, taskUid: (req as any)._taskUid }, timestamp: startedAt });
    }
  });

  // tRPC API
  app.use(
    "/api/trpc",
    createExpressMiddleware({
      router: appRouter,
      createContext,
    })
  );

  // development mode uses Vite, production mode uses static files
  if (process.env.NODE_ENV === "development") {
    await setupVite(app, server);
  } else {
    serveStatic(app);
  }

  const preferredPort = parseInt(process.env.PORT || "3000");
  const port = await findAvailablePort(preferredPort);
  if (port !== preferredPort) {
    console.log(`Port ${preferredPort} is busy, using port ${port} instead`);
  }
  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

startServer().catch(console.error);
