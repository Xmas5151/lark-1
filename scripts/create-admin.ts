import bcrypt from 'bcryptjs';
import { getDb } from '../server/db';
import { adminAccounts } from '../drizzle/schema';
import { eq } from 'drizzle-orm';

const username = 'gos_admin';
const password = 'GOS@2026!';

const db = await getDb();
if (!db) {
  console.error('Database not available');
  process.exit(1);
}

const existing = await db.select().from(adminAccounts).where(eq(adminAccounts.username, username)).limit(1);
if (existing.length > 0) {
  console.log('Admin account already exists:', username);
} else {
  const passwordHash = await bcrypt.hash(password, 10);
  await db.insert(adminAccounts).values({ username, passwordHash });
  console.log('Admin account created:', username);
}

process.exit(0);
