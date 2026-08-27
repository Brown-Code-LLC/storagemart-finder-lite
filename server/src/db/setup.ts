import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";
import pool from "../config/db.js";

const dir = path.dirname(fileURLToPath(import.meta.url));

const run = async () => {
  const schema = readFileSync(path.join(dir, "schema.sql"), "utf-8");
  const seed = readFileSync(path.join(dir, "seed.sql"), "utf-8");

  await pool.query(schema);
  console.log("Tables created");

  await pool.query(seed);
  console.log("Seed data inserted");

  await pool.end();
};

run().catch((err) => {
  console.error("Setup failed:", err);
  process.exit(1);
});
