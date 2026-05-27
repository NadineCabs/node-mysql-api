import mysql from "mysql2/promise";
import { Sequelize } from "sequelize";
import accountModel from "../accounts/account.model";
import refreshTokenModel from "../accounts/refresh-token.model";

const db: any = {};
export default db;

initialize().catch((error) => {
  console.error("Database initialization failed:", error);
  process.exit(1);
});

async function initialize() {
  const host = process.env.DB_HOST;
  const port = process.env.DB_PORT
    ? parseInt(process.env.DB_PORT, 10)
    : undefined;
  const user = process.env.DB_USER;
  const password = process.env.DB_PASSWORD;
  const database = process.env.DB_NAME;
  const useSsl = process.env.DB_SSL !== "false";

  const sslCaRaw = process.env.DB_SSL_CA;
  const sslCaBase64 = process.env.DB_SSL_CA_BASE64;
  const sslCa = sslCaBase64
    ? Buffer.from(sslCaBase64, "base64").toString("utf8")
    : sslCaRaw
      ? sslCaRaw.replace(/\\n/g, "\n")
      : undefined;

  const sslOptions = useSsl
    ? sslCa
      ? { ca: sslCa, rejectUnauthorized: true }
      : { rejectUnauthorized: true }
    : undefined;

  const missing = [
    !host && "DB_HOST",
    !port && "DB_PORT",
    !user && "DB_USER",
    !password && "DB_PASSWORD",
    !database && "DB_NAME",
  ].filter(Boolean) as string[];

  if (missing.length) {
    console.error("Missing required DB env vars:", missing.join(", "));
    throw new Error("Database configuration is incomplete");
  }

  console.log("DB config:", {
    host,
    port,
    userSet: Boolean(user),
    passwordSet: Boolean(password),
    database,
    useSsl,
    sslCaSet: Boolean(sslCa),
    sslCaSource: sslCaBase64 ? "base64" : sslCaRaw ? "raw" : "none",
  });

  const connection = await mysql.createConnection({
    host,
    port,
    user,
    password,
    ...(sslOptions ? { ssl: sslOptions } : {}),
  });

  // Create DB if it doesn't exist
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${database}\`;`);

  // Connect to DB
  const sequelize = new Sequelize(database, user, password, {
    host,
    port,
    dialect: "mysql",
    ...(sslOptions ? { dialectOptions: { ssl: sslOptions } } : {}),
  });

  // Init models
  db.Account = accountModel(sequelize);
  db.RefreshToken = refreshTokenModel(sequelize);

  // Define relationships
  db.Account.hasMany(db.RefreshToken, { onDelete: "CASCADE" });

  // Sync models with database
  await sequelize.sync();
}
