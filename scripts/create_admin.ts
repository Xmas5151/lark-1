import "dotenv/config";
import bcrypt from "bcryptjs";
import { drizzle } from "drizzle-orm/mysql2";
import mysql from "mysql2/promise";
import { adminAccounts } from "../drizzle/schema";
import { eq } from "drizzle-orm";

async function main() {
  const connection = await mysql.createConnection(process.env.DATABASE_URL!);
  const db = drizzle(connection);

  const username = "gos_admin";
  const password = "GOS@2026!";
  const displayName = "GOS管理员";

  const hash = await bcrypt.hash(password, 10);
  const now = new Date();

  const existing = await db.select().from(adminAccounts).where(eq(adminAccounts.username, username)).limit(1);

  if (existing.length > 0) {
    await db.update(adminAccounts)
      .set({ passwordHash: hash, updatedAt: now })
      .where(eq(adminAccounts.username, username));
    console.log("✅ 管理员密码已更新");
  } else {
    await db.insert(adminAccounts).values({
      username,
      passwordHash: hash,
      displayName,
      createdAt: now,
      updatedAt: now,
    });
    console.log("✅ 管理员账号创建成功！");
  }

  console.log("用户名:", username);
  console.log("密码:", password);

  await connection.end();
}

main().catch(e => {
  console.error("❌ 错误:", e.message);
  process.exit(1);
});
