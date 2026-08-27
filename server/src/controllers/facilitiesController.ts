import type { Request, Response } from "express";
import { query } from "../config/db.js";

export async function getFacilities(
  req: Request,
  res: Response,
): Promise<void> {
  try {
    const { city, state } = req.query;

    const conditions: string[] = [];
    const values: string[] = [];

    if (typeof city === "string" && city.trim() !== "") {
      values.push(city.trim());
      conditions.push(`city ILIKE $${values.length}`);
    }

    if (typeof state === "string" && state.trim() !== "") {
      values.push(state.trim());
      conditions.push(`state ILIKE $${values.length}`);
    }

    const where =
      conditions.length > 0 ? ` WHERE ${conditions.join(" AND ")}` : "";

    const result = await query(
      `SELECT
         f.*,
         COALESCE(
           json_agg(to_jsonb(u) ORDER BY u.id) FILTER (WHERE u.id IS NOT NULL),
           '[]'
         ) AS units
       FROM facilities f
       LEFT JOIN units u ON u.facility_id = f.id${where}
       GROUP BY f.id
       ORDER BY f.id`,
      values,
    );
    res.status(200).json({
      message: "Successfully retrieved all facilities",
      data: result.rows,
    });
  } catch (error) {
    console.error("Error retrieving facilities ", error);
    res.status(500).json({
      error: "Internal Server Error",
    });
  }
}
